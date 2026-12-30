import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { realpath, lstat } from 'node:fs/promises';
import { join, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { mutate } from './mutate.js';

const run = promisify(execFile);
const nul = (s) => s.split('\0').filter(Boolean);
const rows = (s) => s.split('\n').filter(Boolean);
const clean = (s) => s.replace(/\r?\n$/, '');
const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: '0',
  GIT_PAGER: 'cat',
  GIT_EDITOR: 'true',
  GIT_MERGE_AUTOEDIT: 'no',
  GIT_OPTIONAL_LOCKS: '0',
  LC_ALL: 'C',
};
for (const key of [
  'GIT_DIR',
  'GIT_WORK_TREE',
  'GIT_INDEX_FILE',
  'GIT_COMMON_DIR',
  'GIT_OBJECT_DIRECTORY',
  'GIT_PREFIX',
])
  delete env[key];
function command(cwd) {
  return async (args, allowed = [], maxBuffer = 12 * 1024 * 1024) => {
    try {
      const task = run('git', ['--no-pager', '-c', 'color.ui=false', '-c', 'core.quotepath=false', ...args], {
        cwd,
        env,
        timeout: 90000,
        maxBuffer,
        windowsHide: true,
        encoding: 'utf8',
      });
      task.child.stdin?.end();
      return (await task).stdout;
    } catch (e) {
      if (allowed.includes(e.code)) return e.stdout;
      if (e.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER')
        throw Error('输出超过预览上限，请用本地编辑器查看。');
      if (e.killed) throw Error('Git 操作超时，请刷新确认仓库状态。');
      if (e.code === 'ENOENT') throw Error('未找到 Git，请检查 DSH 的运行环境。');
      throw Error((e.stderr || e.stdout || 'Git 执行失败').trim().slice(0, 2000));
    }
  };
}
function oid(id) {
  if (typeof id !== 'string' || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(id)) throw Error('无效的提交 ID');
  return id;
}
function safePath(path) {
  if (
    !path ||
    typeof path !== 'string' ||
    path.includes('\0') ||
    path.includes('\ufffd') ||
    path.split('/').some((p) => !p || p === '.' || p === '..' || p.toLowerCase() === '.git')
  )
    throw Error('不支持该文件路径。');
  return path;
}
const diffFlags = [
  '--no-ext-diff',
  '--no-textconv',
  '--no-color',
  '--no-renames',
  '--ignore-submodules=dirty',
];
const rangeArgs = (from, to) =>
  from
    ? ['diff', ...diffFlags, oid(from), oid(to)]
    : ['diff-tree', '--root', '--no-commit-id', '-r', ...diffFlags, oid(to)];
// --no-renames keeps each path literal. A rename appears as deletion + addition.
async function files(git, args, capture) {
  const raw = await git([...args, '--raw', '--numstat', ...(capture ? ['--no-abbrev'] : []), '-z', '--']);
  if (capture) capture.index = raw;
  const data = nul(raw);
  const paths = new Map();
  for (let i = 0; i < data.length; i++) {
    const token = data[i];
    if (token.startsWith(':')) {
      const path = data[++i],
        status = token.slice(-1);
      if (!paths.has(path) || status === 'U') paths.set(path, { path, status, conflict: status === 'U' });
    } else {
      const [p, m, ...rest] = token.split('\t');
      const path = rest.join('\t'),
        entry = paths.get(path);
      if (entry) Object.assign(entry, { plus: Number(p) || 0, minus: Number(m) || 0, binary: p === '-' });
    }
  }
  return [...paths.values()];
}
async function statKey(path) {
  try {
    const s = await lstat(path, { bigint: true });
    return [String(s.mtimeNs), String(s.size), String(s.mode)];
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
async function working(git, root) {
  const capture = {};
  const [tracked, index, others] = await Promise.all([
    files(git, ['diff', ...diffFlags]),
    files(git, ['diff', '--cached', ...diffFlags], capture),
    git(['ls-files', '--others', '--exclude-standard', '-z']),
  ]);
  const work = [
    ...tracked.filter((f) => f.conflict),
    ...index.filter((f) => !f.conflict).map((f) => ({ ...f, staged: true })),
    ...tracked.filter((f) => !f.conflict),
    ...nul(others)
      .filter((path) => !path.endsWith('/'))
      .map((path) => ({ path, status: 'U', untracked: true })),
  ];
  const stamps = [];
  const paths = [...new Set(work.map((f) => f.path))];
  for (let i = 0; i < paths.length; i += 64) {
    stamps.push(...(await Promise.all(paths.slice(i, i + 64).map((file) => statKey(join(root, file))))));
  }
  return { work, stamps, index: capture.index };
}
const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
const stamp = (n) => dateFormat.format(Number(n) * 1000);
async function state(git, root, dir) {
  const [refs, stashText, { work, stamps, index }, operations] = await Promise.all([
    git([
      'for-each-ref',
      '--format=%(refname)%00%(objectname)%00%(*objectname)%00%(objecttype)%00%(*objecttype)%00%(HEAD)',
      'refs/heads',
      'refs/remotes/origin',
      'refs/tags',
    ]),
    git(['stash', 'list', '--format=%H%x00%P%x00%ct%x00%gs']),
    working(git, root),
    Promise.all(
      ['rebase-merge', 'rebase-apply', 'MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD'].map((p) =>
        statKey(join(dir, p)),
      ),
    ),
  ]);
  const operation =
    ['rebase', 'rebase', 'merge', 'cherry-pick', 'revert'][operations.findIndex(Boolean)] || '';
  // Resolve branch and tip together from the same ref listing. Detached HEAD
  // and repositories without a first commit have no marked local branch.
  let head, branch;
  const branches = Object.create(null),
    remote = Object.create(null),
    tags = Object.create(null);
  for (const row of rows(refs)) {
    const [ref, id, peeled, type, inner, current] = row.split('\0');
    if ((inner || type) !== 'commit') continue;
    if (ref.startsWith('refs/heads/')) {
      branches[ref.slice(11)] = id;
      if (current === '*') {
        head = id;
        branch = ref.slice(11);
      }
    } else if (ref.startsWith('refs/tags/')) tags[ref.slice(10)] = peeled || id;
    else if (ref !== 'refs/remotes/origin/HEAD') remote[ref.slice(20)] = id;
  }
  if (!head) {
    const [tip, symbolic] = await Promise.all([
      git(['rev-parse', '--verify', '--quiet', 'HEAD'], [1]),
      git(['symbolic-ref', '--quiet', 'HEAD'], [1]),
    ]);
    head = clean(tip);
    branch = clean(symbolic).replace(/^refs\/heads\//, '');
  }
  const stashes = rows(stashText).map((row) => {
    const [id, parents, time, subject] = row.split('\0');
    const [from, , extra] = parents.split(' ');
    const match = subject.match(/^(?:WIP on|On) (.*?): (.*)$/);
    return { id, from, extra, msg: match?.[2] || subject, base: match?.[1] || '', when: stamp(time) };
  });
  const token = createHash('sha256')
    .update(JSON.stringify([root, head, branch, refs, stashText, index, work, stamps, operations]))
    .digest('hex');
  return { head, branch, branches, remote, tags, stashes, work, operation, token };
}
async function history(git, s, limit, extra) {
  const args = [
    'log',
    '--date-order',
    '--format=%H%x00%P%x00%an%x00%ct%x00%s',
    '-n',
    String(limit + 1),
    '--branches',
    '--remotes=origin',
    '--tags',
  ];
  if (s.head) args.push('HEAD');
  // Imports and rebases often have many commits in the same second.
  // Restrict reuse to the current read, including any extra history page.
  const dates = new Map();
  function format(time) {
    if (!dates.has(time)) dates.set(time, stamp(time));
    return dates.get(time);
  }
  const parse = (text) =>
    rows(text).map((row) => {
      const [id, parents, author, time, msg] = row.split('\0');
      return { id, parents: parents ? parents.split(' ') : [], author, when: format(time), msg };
    });
  const commits = parse(await git([...args, '--']));
  let more = commits.length > limit;
  if (more) commits.pop();
  // Old release tips, tags and HEAD can be outside the initial all-refs window.
  for (const ref of new Set([s.head, extra])) {
    if (!ref || commits.some((c) => c.id === ref)) continue;
    const page = parse(await git([...args.slice(0, 5), oid(ref), '--']));
    if (page.length > limit) {
      more = true;
      page.pop();
    }
    const seen = new Set(commits.map((c) => c.id));
    commits.push(...page.filter((c) => !seen.has(c.id)));
  }
  return { commits, more };
}
function stashAt(s, id) {
  const stash = s.stashes.find((item) => item.id === oid(id));
  if (!stash) throw Error('储藏已变化，请刷新列表。');
  return stash;
}
async function readFiles(git, s, q) {
  if (q.stash) {
    const item = stashAt(s, q.stash);
    const tracked = await files(git, rangeArgs(item.from, item.id));
    if (item.extra)
      tracked.push(...(await files(git, rangeArgs(null, item.extra))).map((f) => ({ ...f, extra: true })));
    return tracked;
  }
  return files(git, rangeArgs(q.from, q.to));
}
async function patch(git, s, q, root) {
  const path = safePath(q.path);
  let args,
    allowed = [],
    paths = ['--', ':(literal)' + path];
  if (q.work) {
    const f = s.work.find((f) => f.path === path && !!f.staged === !!q.staged);
    if (!f) throw Error('文件状态已变化，请刷新。');
    if (f.conflict) return { reason: '该文件存在冲突。请在编辑器中解决冲突并保存，再将文件标记为已解决。' };
    if (f.untracked) {
      const item = await lstat(join(root, path));
      if (!item.isFile() && !item.isSymbolicLink()) return { reason: '不支持预览该文件类型。' };
      if (!item.isSymbolicLink() && (await realpath(join(root, path))) !== join(root, path))
        throw Error('无法预览符号链接目录下的文件。');
      args = ['diff', '--no-index', ...diffFlags];
      paths = ['--', process.platform === 'win32' ? 'NUL' : '/dev/null', path];
      allowed = [1];
    } else args = ['diff', ...diffFlags, ...(f.staged ? ['--cached'] : [])];
  } else if (q.stash) {
    const item = stashAt(s, q.stash);
    args = q.extra ? rangeArgs(null, item.extra) : rangeArgs(item.from, item.id);
  } else args = rangeArgs(q.from, q.to);
  const raw = await git([...args, '-p', '--unified=5', ...paths], allowed, 1024 * 1024);
  if (!raw.includes('\n@@ '))
    return {
      reason: raw.includes('Binary files')
        ? '二进制文件，无法显示文本差异。'
        : '没有可显示的文本差异，可能是空文件或权限变动。',
    };
  let count = 0;
  for (let i = raw.indexOf('\n'); i >= 0; i = raw.indexOf('\n', i + 1)) {
    if (++count >= 6000) return { reason: '差异超过 6000 行，请在编辑器中查看。' };
  }
  return { raw };
}

export async function repository(path) {
  const git = command(path);
  let paths;
  try {
    paths = clean(
      await git([
        'rev-parse',
        '--path-format=absolute',
        '--show-toplevel',
        '--git-common-dir',
        '--absolute-git-dir',
      ]),
    ).split('\n');
  } catch (e) {
    if (e.message.includes('not a git repository') || e.message.includes('work tree'))
      throw Object.assign(Error('该工作区没有 Git 工作树，请选择下级仓库。'),{code:'NO_ROOT'});
    throw e;
  }
  if (paths.length !== 3) throw Error('不支持包含换行的仓库路径。');
  const [top, shared, dir] = paths;
  const root = await realpath(top);
  if (root !== path) throw Object.assign(Error('当前文件夹不是仓库根目录。'),{code:'NO_ROOT'});
  const common = await realpath(shared);
  return {
    common,
    dir: dir===shared?common:await realpath(dir),
    kind: dir!==shared?'worktree':dir.includes('/.git/modules/')?'submodule':'repo',
    async read(q) {
      if (q.action === 'summary') {
        const records = nul(await git(['status','--porcelain=v1','-z','--branch','--untracked-files=normal','--no-renames']));
        const header=records.shift()?.slice(3) || '';
        return {branch:header.startsWith('HEAD ')?'分离 HEAD':header.replace(/^(No commits yet on |Initial commit on )/,'').split('...')[0], changes:records.length};
      }
      if (q.action === 'files' && !q.stash) {
        const entries=await readFiles(git,null,q);
        if(!q.withPreview)return entries;
        // Only an immutable commit pair can use this shortcut. Read the path
        // from the Git result, never from an untrusted preview request.
        const first=entries[0];
        if(!first||first.binary||first.plus+first.minus>6000)return {entries};
        try{
          const preview=await patch(git,null,{from:q.from,to:q.to,path:first.path},root);
          return {entries,preview};
        }catch{
          // Preserve the normal, independently handled patch error path.
          return {entries};
        }
      }
      if (q.action === 'patch' && !q.work && !q.stash) return patch(git, null, q, root);
      const s = await state(git, root, dir);
      if (q.action === 'check') return s.token;
      if (q.action === 'files') return readFiles(git, s, q);
      if (q.action === 'patch') {
        if (q.work && q.token && q.token !== s.token) throw Error('工作区已变化，请刷新后查看。');
        return patch(git, s, q, root);
      }
      const limit = Math.min(3000, Math.max(100, Number(q.limit) || 200));
      const log = await history(git, s, limit, q.extraTip);
      const [ahead, behind] =
        s.head && s.remote[s.branch]
          ? (await git(['rev-list', '--left-right', '--count', s.head + '...' + s.remote[s.branch]]))
              .trim()
              .split(/\s+/)
              .map(Number)
          : [0, 0];
      return { ...s, ...log, name: basename(root), ahead, behind };
    },
    async write(q) {
      const s = await state(git, root, dir);
      if (q.token !== s.token) throw Error('仓库已在其他位置发生变化。请刷新后重新确认操作。');
      return mutate(git, s, q, oid, safePath);
    },
  };
}
