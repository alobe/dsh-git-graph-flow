import { lstat, opendir, realpath, readFile } from 'node:fs/promises';
import { join, relative, resolve, sep, isAbsolute, basename, dirname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { repository } from './git.js';

const skip = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  'target',
  'vendor',
  '.next',
  '.nuxt',
  '.venv',
  '__pycache__',
  'pods',
  '.gradle',
  '.cache',
  '.pnpm-store',
  '.yarn',
  'coverage',
]);
const inside = (base, child) => {
  const rel = relative(base, child);
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep);
};
const refused = () => Error('仓库路径无效或已移出工作区，请重新扫描。');

// The caller supplies a registered workspace ID and a portable relative path,
// never a second working directory through the file-level "path" parameter.
async function resolveFolder(base, folder = '') {
  if (folder === '') return base;
  if (
    typeof folder !== 'string' ||
    folder.length > 4096 ||
    /[\\\0\r\n]/.test(folder) ||
    /^[a-z]:/i.test(folder) ||
    folder.split('/').some((s) => !s || s === '.' || s === '..' || s.toLowerCase() === '.git')
  )
    throw refused();
  const path = join(base, folder);
  if (!inside(base, path) || (await realpath(path)) !== path) throw refused();
  return path;
}

export async function openFolder(base, folder = '') {
  try {
    return await checkedFolder(base, folder);
  } catch (error) {
    if (['ENOENT', 'ENOTDIR', 'ELOOP'].includes(error.code)) throw refused();
    if (['EACCES', 'EPERM'].includes(error.code)) throw Error('没有权限读取此仓库，请检查目录权限。');
    throw error;
  }
}

async function checkedFolder(base, folder) {
  const root = await resolveFolder(base, folder);
  if (!folder) return { root, repo: await repository(root) };
  const marker = join(root, '.git');
  const meta = await lstat(marker);
  if (!meta.isDirectory() && !meta.isFile()) throw refused();
  const repo = await repository(root);
  // A linked worktree can point outside the workspace. Require the matching
  // Git-managed reverse link in that case. Ordinary submodules live in .git/modules.
  if (!inside(base, repo.dir) || !inside(base, repo.common)) {
    if (!meta.isFile() || dirname(repo.dir) !== join(repo.common, 'worktrees')) throw refused();
    const backlink = await readFile(join(repo.dir, 'gitdir'), 'utf8');
    if ((await realpath(resolve(repo.dir, backlink.trimEnd()))) !== marker) throw refused();
  }
  return { root, repo };
}

export async function catalog(list, session) {
  const result = [];
  for (const item of list) {
    let root = false;
    try {
      const marker = await lstat(join(item.path, '.git'));
      root = marker.isDirectory() || marker.isFile();
    } catch {}
    result.push({
      id: item.id,
      path: item.path,
      title: item.title || basename(item.path),
      root,
      active: !!session && item.sessionIds.includes(session),
    });
  }
  return result;
}

// Only a small queue of relative paths survives between pages. No Git
// snapshots or directory handles are retained. Closing a panel stops pulls.
const scans = new Map();
const MAX_DIRS = 10000,
  MAX_REPOS = 500,
  MAX_ENTRIES = 150000,
  MAX_PATH_CHARS = 512 * 1024;
function discard(job) {
  clearTimeout(job.timer);
  job.cancelled = true;
  scans.delete(job.id);
  job.queue.length = 0;
}
async function visit(job, rel, items) {
  try {
    const path = await resolveFolder(job.base, rel);
    const descend = !rel || rel.split('/').length < job.depth;
    let candidate = false;
    if (descend) {
      const dir = await opendir(path, { bufferSize: 64 });
      for await (const entry of dir) {
        if (job.cancelled || job.truncated) return;
        if (++job.entries > MAX_ENTRIES) {
          job.truncated = true;
          return;
        }
        if (entry.name === '.git') {
          candidate = entry.isFile() || entry.isDirectory();
          continue;
        }
        if (!entry.isDirectory() || skip.has(entry.name.toLowerCase()) || /[\\\r\n]/.test(entry.name))
          continue;
        const child = rel ? rel + '/' + entry.name : entry.name;
        if (job.queue.length + job.visited >= MAX_DIRS || job.chars + child.length > MAX_PATH_CHARS) {
          job.limited = true;
          continue;
        }
        job.queue.push(child);
        job.chars += child.length;
      }
    } else {
      try {
        const st = await lstat(join(path, '.git'));
        candidate = st.isFile() || st.isDirectory();
      } catch (e) {
        if (e.code !== 'ENOENT') throw e;
      }
    }
    if (candidate && !job.cancelled) {
      const { root, repo } = await openFolder(job.base, rel);
      if (job.cancelled || job.found >= MAX_REPOS) return;
      items.push({ folder: rel, name: basename(root), kind: repo.kind });
      if (++job.found >= MAX_REPOS) job.truncated = true;
    }
  } catch (e) {
    if (!rel) throw Error('工作区不可读取，请确认目录仍然存在。');
    job.skipped++;
  }
}
export async function scanPage(item, request) {
  const { session, cursor, action } = request;
  let job;
  if (cursor) {
    job = scans.get(cursor);
    if (!job || job.session !== session || job.workspace !== item.id || job.source !== item.path) {
      if (action === 'cancelScan') return;
      throw Error('扫描已过期，请重新扫描。');
    }
    if (action === 'cancelScan') {
      discard(job);
      return;
    }
    if (job.running) throw Error('正在扫描，请稍候。');
    clearTimeout(job.timer);
  } else {
    if (action === 'cancelScan') return;
    const depth = request.depth ?? 3;
    if (!Number.isInteger(depth) || depth < 1 || depth > 12) throw Error('扫描深度应为 1 至 12 层。');
    const base = await realpath(item.path);
    if (scans.size >= 8) throw Error('扫描任务过多，请稍后重试。');
    job = {
      id: randomUUID(),
      base,
      workspace: item.id,
      source: item.path,
      session,
      depth,
      queue: [''],
      chars: 0,
      visited: 0,
      entries: 0,
      skipped: 0,
      found: 0,
    };
    scans.set(job.id, job);
  }
  job.running = true;
  try {
    const items = [],
      start = performance.now(),
      before = job.visited;
    // Four concurrent directory reads, with a barrier between depth levels.
    while (job.queue.length && !job.cancelled && !job.truncated) {
      const batch = [job.queue.shift()];
      while (
        batch.length < 4 &&
        job.queue.length &&
        job.queue[0].split('/').length === batch[0].split('/').length
      )
        batch.push(job.queue.shift());
      for (const r of batch) job.chars -= r.length;
      job.visited += batch.length;
      await Promise.all(batch.map((rel) => visit(job, rel, items)));
      if (items.length >= 16 || job.visited - before >= 128 || performance.now() - start > 45) break;
    }
    if (job.cancelled || !job.queue.length || job.truncated) discard(job);
    else {
      job.timer = setTimeout(() => discard(job), 20000);
      job.timer.unref();
    }
    return {
      items,
      visited: job.visited,
      skipped: job.skipped,
      limited: !!(job.limited || job.truncated),
      cursor: job.cancelled ? undefined : job.id,
    };
  } catch (e) {
    discard(job);
    throw e;
  } finally {
    job.running = false;
  }
}
