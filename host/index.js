import { realpath } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { catalog, openFolder, scanPage } from './discovery.js';

export const name = 'dsh-git-graph-flow';
const busy = new Set();
// Pending reads only. A slow first preview may outlive the opening response.
// The follow-up request can join that read without caching repository contents.
const previews = new Map();
function preview(repo, root, from, to) {
  const key = JSON.stringify([root, from, to]);
  if (!previews.has(key)) {
    const pending = repo
      .read({ action: 'files', from, to, withPreview: true })
      .finally(() => previews.delete(key));
    previews.set(key, pending);
  }
  return previews.get(key);
}
async function openPanel(workspace, folder, withPreview, options = {}) {
  const { root: path, repo } = await openFolder(await realpath(workspace.path), folder);
  const snapshot = await repo.read({
    action: 'snapshot',
    limit: options.limit || 200,
    extraTip: options.extraTip,
  });
  const response = { id: workspace.id, folder, snapshot };
  if (!withPreview || !snapshot.commits.length) return response;
  const tip = snapshot.commits.find((c) => c.id === snapshot.head) || snapshot.commits[0];
  const files = preview(repo, path, tip.parents[0], tip.id);
  let timer;
  try {
    const result = await Promise.race([
      files,
      new Promise((resolve) => {
        timer = setTimeout(resolve, 50);
      }),
    ]);
    if (result) response.firstFiles = result;
  } catch {
    // The normal per-file read will report the error without blocking history.
  } finally {
    clearTimeout(timer);
  }
  return response;
}
const reads = new Set(['snapshot', 'files', 'patch', 'check']);
const headChanges = new Set([
  'checkout',
  'track',
  'commit',
  'start',
  'finish',
  'merge',
  'pick',
  'revert',
  'continue',
  'abort',
  'pull',
]);
export async function dispatch(registry, request, revisit) {
  const { action, workspace, session } = request;
  const list = registry.list();
  if (action === 'catalog') return catalog(list, session);
  if (action === 'open') {
    // Resolve from the owning tab. A caller-supplied workspace cannot override
    // the active session or turn this read into a mutation.
    const active = session && list.find((w) => w.sessionIds.includes(session));
    if (active) {
      const preferred = request.preferred?.find?.((r) => r?.id === active.id)?.folder;
      if (preferred) {
        try {
          return await openPanel(active, preferred, request.withPreview === true);
        } catch {
          /* The previous child may have moved. Retry the registered root. */
        }
      }
      try {
        return await openPanel(active, '', request.withPreview === true);
      } catch (e) {
        if (e.code !== 'NO_ROOT') throw e;
        return { id: active.id, discover: true, items: await catalog(list, session) };
      }
    }
  }
  if (action === 'list' || action === 'open')
    return list.map((w) => ({
      id: w.id,
      path: w.path,
      title: w.title,
      active: !!session && w.sessionIds.includes(session),
    }));
  const item = list.find((w) => w.id === workspace);
  if (!item) throw Error('请先在 DSH 打开对应的 Git 工作区。');
  if (action === 'scan' || action === 'cancelScan') return scanPage(item, request);
  const folder = request.folder === undefined ? '' : request.folder;
  if (action === 'selectRepo') return openPanel(item, folder, request.withPreview === true, request);
  const { root: path, repo } = await openFolder(await realpath(item.path), folder);
  if (action === 'summary') return repo.read({ action });
  if (action === 'files' && request.withPreview && !request.stash)
    return preview(repo, path, request.from, request.to);
  if (reads.has(action)) return repo.read(request);
  if (busy.has(repo.common)) throw Error('同一仓库有操作进行中，请稍后刷新。');
  busy.add(repo.common);
  try {
    const result = await repo.write(request);
    // Only the originating session can be revisited. A missing or failing optional
    // Forge integration must not turn an already successful Git write into an error.
    if (
      revisit &&
      session &&
      !folder &&
      item.sessionIds.includes(session) &&
      (headChanges.has(action) || (action === 'new' && request.checkout))
    ) {
      void Promise.resolve()
        .then(() => revisit(session))
        .catch(() => {});
    }
    return result;
  } finally {
    busy.delete(repo.common);
  }
}

// Negotiate at the fetch boundary, not in the Git API. DSH transports this
// message across processes. Only compress large patch replies that benefit.
function encodePreview(request, data) {
  if (request.patchEncoding !== 'gzip') return data;
  if ((request.action === 'open' || request.action === 'selectRepo') && data?.firstFiles) {
    data.firstFiles = encodePreview({ action: 'files', patchEncoding: 'gzip' }, data.firstFiles);
    return data;
  }
  if (!['files', 'patch'].includes(request.action)) return data;
  const patch = request.action === 'files' ? data?.preview : data;
  if (typeof patch?.raw !== 'string' || patch.raw.length < 65536) return data;
  const gzip = gzipSync(patch.raw, { level: 1 });
  if (gzip.length * 2 >= patch.raw.length) return data;
  const result = { gzip: gzip.toString('base64') };
  return request.action === 'files' ? { ...data, preview: result } : result;
}

// DSH's exact Fetch routes are authenticated by Connection and restricted to the owner.
export function apply(ctx) {
  ctx.inject(['connection', 'workspaceRegistry'], (host) => {
    host.effect(
      () =>
        host.connection.fetch.register({
          path: '/api/git-graph-flow',
          methods: ['POST'],
          requestBody: 'buffered',
          async fetch(request) {
            const reply = (body, status = 200) =>
              Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
            if (request.headers.get('content-type')?.split(';')[0] !== 'application/json')
              return reply({ error: '需要 JSON' }, 415);
            try {
              const body = await request.text();
              if (body.length > 65536) throw Error('请求过大');
              const query = JSON.parse(body);
              const data = await dispatch(host.workspaceRegistry, query, (session) =>
                host.get('forgePanel')?.revisit(session, AbortSignal.timeout(12000)),
              );
              return reply({ data: encodePreview(query, data) });
            } catch (err) {
              const message = String(err.message).replace(/(https?:\/\/)[^/\s@]+@/gi, '$1***@');
              return reply({ error: message.slice(0, 2600) }, 400);
            }
          },
        }),
      'Git Graph · authenticated Git actions',
    );
  });
}
