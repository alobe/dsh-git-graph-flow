import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mkdtempSync,
  realpathSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  symlinkSync,
  renameSync,
} from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dispatch } from '../host/index.js';
const git = (cwd, ...args) =>
  execFileSync(
    'git',
    ['-c', 'user.email=qa@example.invalid', '-c', 'user.name=QA', '-c', 'commit.gpgsign=false', ...args],
    { cwd, encoding: 'utf8', stdio: 'pipe' },
  ).trim();
function projects(t) {
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'gg-folders-')));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const dir = (name) => {
    const path = join(base, name);
    mkdirSync(path, { recursive: true });
    return path;
  };
  const parent = dir('parent');
  const entries = [{ id: 'A', path: parent, title: 'Team', sessionIds: ['s'] }];
  const call = (action, params = {}, revisit) =>
    dispatch({ list: () => entries }, { action, workspace: 'A', session: 's', ...params }, revisit);
  const add = (name, branch = 'main') => {
    const path = dir('parent/' + name);
    git(path, 'init', '-qb', branch);
    writeFileSync(join(path, 'README'), name);
    git(path, 'add', 'README');
    git(path, 'commit', '-qm', name);
    return path;
  };
  async function scan(depth = 3) {
    let page;
    const items = [];
    do {
      page = await call('scan', { depth, cursor: page?.cursor });
      items.push(...page.items);
    } while (page.cursor);
    return items;
  }
  return { dir, add, scan, call, entries, parent };
}
test('multi-root discovery respects depth, exclusions, nested repos, worktrees and preferred children', async (t) => {
  const { add, scan, call, entries, parent } = projects(t);
  const a = add('front/api', 'trunk'),
    b = add('back/api');
  add('back/api/sdk');
  add('layer/b/c/deep');
  add('node_modules/no');
  add('build/no');
  git(a, 'worktree', 'add', '-qb', 'review', join(parent, 'tree'));
  symlinkSync(b, join(parent, 'alias'));
  entries.push({ id: 'B', path: b, sessionIds: [] });
  const start = await call('open');
  assert.ok(start.discover);
  assert.equal(start.items.length, 2);
  assert.equal(start.items[1].root, true);
  const items = await scan();
  assert.deepEqual(items.map((v) => v.folder).sort(), ['back/api', 'back/api/sdk', 'front/api', 'tree']);
  assert.equal(items.find((v) => v.folder === 'tree').kind, 'worktree');
  assert.equal((await scan(1)).length, 1);
  assert.ok((await scan(4)).some((v) => v.folder === 'layer/b/c/deep'));
  const preferred = await call('open', {
    preferred: [
      { id: 'B', folder: 'back/api' },
      { id: 'A', folder: 'front/api' },
    ],
  });
  assert.equal(preferred.snapshot.branch, 'trunk');
  assert.equal((await call('open', { preferred: [{ id: 'A', folder: 'gone' }] })).discover, true);
  assert.equal((await call('selectRepo', { folder: 'tree' })).snapshot.branch, 'review');
  assert.equal((await call('selectRepo', { workspace: 'B' })).snapshot.head, git(b, 'rev-parse', 'HEAD'));
  assert.deepEqual(await call('summary', { folder: 'front/api' }), { branch: 'trunk', changes: 0 });
});
test('root fast open, registered path containment, retargeted folders and foreign metadata', async (t) => {
  const { add, dir, call, parent, scan } = projects(t);
  add('app');
  add('root');
  git(parent, 'init', '-qb', 'main');
  assert.ok((await call('open')).snapshot);
  assert.deepEqual((await scan()).map((r) => r.folder).sort(), ['', 'app', 'root']);
  const other = dir('other');
  git(other, 'init', '-qb', 'private');
  for (const folder of [
    '../other',
    other,
    '.git',
    'app/../other',
    '/',
    'a\\b',
    'app/.git',
    'app//foo',
    null,
    1,
  ])
    await assert.rejects(call('snapshot', { folder }));
  renameSync(join(parent, 'app'), join(parent, 'moved'));
  symlinkSync(other, join(parent, 'app'));
  await assert.rejects(call('snapshot', { folder: 'app' }));
  const fake = dir('parent/fake');
  writeFileSync(join(fake, '.git'), 'gitdir: ' + join(other, '.git') + '\n');
  await assert.rejects(call('snapshot', { folder: 'fake' }));
  assert.ok(!(await scan()).some((r) => ['app', 'fake'].includes(r.folder)));
  await assert.rejects(call('scan', { workspace: 'missing' }));
  await assert.rejects(call('scan', { depth: 99 }));
});
test('two identical checkouts cannot share write tokens, edits or a session branch refresh', async (t) => {
  const { add, call, parent } = projects(t);
  const left = add('one');
  git(parent, 'clone', '--quiet', '--no-local', left, 'two');
  for (const name of ['one', 'two']) writeFileSync(join(parent, name, 'README'), 'changes');
  const one = await call('check', { folder: 'one' });
  await assert.rejects(call('stage', { folder: 'two', path: 'README', token: one }), /变化/);
  await call('stage', { folder: 'one', path: 'README', token: one });
  assert.equal(git(left, 'diff', '--cached', '--name-only'), 'README');
  assert.equal(git(join(parent, 'two'), 'diff', '--cached', '--name-only'), '');
  assert.ok(!(await call('snapshot', { folder: 'two' })).work[0].staged);
  git(left, 'branch', 'feature');
  const events = [];
  await call(
    'checkout',
    { folder: 'one', name: 'feature', shelve: true, token: await call('check', { folder: 'one' }) },
    (id) => events.push(id),
  );
  assert.deepEqual(events, []);
  assert.equal(git(join(parent, 'two'), 'branch', '--show-current'), 'main');
});
test('submodules and valid external worktree metadata have separate work directories', async (t) => {
  const { add, call, parent, scan, dir } = projects(t);
  const source = add('upstream'),
    host = add('project');
  git(host, '-c', 'protocol.file.allow=always', 'submodule', 'add', '-q', source, 'deps/component');
  const external = dir('main');
  git(external, 'init', '-qb', 'main');
  git(external, 'commit', '--allow-empty', '-qm', 'init');
  git(external, 'worktree', 'add', '-qb', 'topic', join(parent, 'topic'));
  const rows = await scan();
  assert.equal(rows.find((r) => r.folder === 'project/deps/component').kind, 'submodule');
  assert.equal((await call('snapshot', { folder: 'topic' })).branch, 'topic');
});
test('bounded scanning supports independent cursors, ownership, cancellation and rescan', async (t) => {
  const { dir, call, scan, add } = projects(t);
  for (let i = 0; i < 280; i++) dir('parent/d' + i);
  add('d200/a');
  const a = await call('scan'),
    b = await call('scan');
  assert.ok(a.cursor && a.visited <= 131);
  assert.notEqual(a.cursor, b.cursor);
  await assert.rejects(call('scan', { cursor: a.cursor, session: 'another' }));
  await call('cancelScan', { cursor: a.cursor });
  await assert.rejects(call('scan', { cursor: a.cursor }));
  assert.ok((await call('scan', { cursor: b.cursor })).visited > a.visited);
  await call('cancelScan', { cursor: b.cursor });
  assert.deepEqual(
    (await scan()).map((x) => x.folder),
    ['d200/a'],
  );
});

test('a moved child has an actionable error without exposing the absolute host path', async (t) => {
  const { call, add, parent } = projects(t);
  add('project');
  renameSync(join(parent, 'project'), join(parent, 'moved'));
  await assert.rejects(
    call('selectRepo', { folder: 'project' }),
    (e) => e.message.includes('请重新扫描') && !e.message.includes(parent),
  );
  assert.equal((await call('selectRepo', { folder: 'moved' })).snapshot.branch, 'main');
});
