import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, readFileSync, symlinkSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { apply, dispatch } from '../host/index.js';

function fixture(t, unborn = false) {
  const root = mkdtempSync(join(tmpdir(), 'graph-flow-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const path = join(root, 'app');
  mkdirSync(path);
  const git = (...args) => execFileSync('git', args, { cwd: path, encoding: 'utf8', stdio: 'pipe' }).trim();
  const write = (name, value) => writeFileSync(join(path, name), value);
  const registry = { list: () => [{ id: 'app', sessionIds: ['abc'], path, title: 'Demo' }] };
  const call = (action, opts = {}) => dispatch(registry, { workspace: 'app', action, ...opts });
  const snapshot = () => call('snapshot');
  const doGit = async (action, opts = {}) => call(action, { token: await call('check'), ...opts });
  const add = (name, value) => {
    write(name, value);
    git('add', '--', name);
    git('commit', '-qm', 'update ' + name);
  };
  git('init', '-q', '-b', 'main');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'user.name', '<测试 & review>');
  git('config', 'commit.gpgSign', 'false');
  git('config', 'tag.gpgSign', 'false');
  if (!unborn) {
    add('file', 'one\n');
    git('branch', 'develop');
  }
  return { root, path, git, write, call, snapshot, doGit, add };
}

test('unborn branch, literal filenames, root diff, staged vs unstaged, stale write guard', async (t) => {
  const { path, git, write, call, snapshot, doGit } = fixture(t, true);
  assert.equal((await snapshot()).commits.length, 0);
  const file = ':(glob)* 中文.txt';
  write(file, 'hello\n');
  write('other', 'untouched\n');
  await doGit('stage', { path: file });
  assert.equal((await snapshot()).work.filter((f) => f.staged).length, 1);
  await doGit('unstage', { path: file });
  assert.equal((await snapshot()).work.filter((f) => f.staged).length, 0);
  await doGit('stage', { path: file });
  await doGit('commit', { message: 'first' });
  const s = await snapshot();
  assert.equal((await call('files', { to: s.head }))[0].path, file);
  assert.match((await call('patch', { to: s.head, path: file })).raw, /\+hello/);
  write(file, 'two\n');
  await doGit('stage', { path: file });
  write(file, 'three\n');
  const both = await snapshot();
  assert.equal(both.work.filter((f) => f.path === file).length, 2);
  assert.match((await call('patch', { path: file, work: true, staged: true })).raw, /\+two/);
  assert.match((await call('patch', { path: file, work: true })).raw, /\+three/);
  write('other', 'changed externally\n');
  await assert.rejects(call('commit', { message: 'stale', token: both.token }), /仓库已/);
  await doGit('commit', { message: 'index only' });
  assert.equal(git('show', 'HEAD:' + file), 'two');
  assert.equal(readFileSync(join(path, file), 'utf8'), 'three\n');
  assert.equal(git('ls-files', '-z'), file + '\0');
});

test('stash, switch protection, untracked preview, restore index, pop and drop', async (t) => {
  const { git, write, call, snapshot, doGit } = fixture(t);
  write('file', 'two\n');
  git('add', 'file');
  write('new.txt', 'hello\n');
  await assert.rejects(doGit('checkout', { name: 'develop' }), /请先/);
  await doGit('checkout', { name: 'develop', shelve: true });
  const s = await snapshot();
  assert.equal(s.work.length, 0);
  assert.equal(s.branch, 'develop');
  const id = s.stashes[0].id;
  const files = await call('files', { stash: id });
  assert.equal(files.length, 2);
  assert.match((await call('patch', { stash: id, path: 'new.txt', extra: true })).raw, /\+hello/);
  await assert.rejects(doGit('drop', { id: s.head, index: 0 }), /储藏/);
  await doGit('apply', { id, index: 0, restore: true });
  assert.equal((await snapshot()).work.filter((f) => f.staged).length, 1);
  await doGit('drop', { id, index: 0 });
  await doGit('save', { message: 'second', include: true });
  const other = (await snapshot()).stashes[0].id;
  await doGit('pop', { id: other, index: 0 });
  assert.equal((await snapshot()).stashes.length, 0);
});

test('feature, release and hotfix integrate on the configured branches with tags', async (t) => {
  const { git, add, snapshot, doGit } = fixture(t);
  for (const type of ['feature', 'release', 'hotfix']) {
    const rules = { dev: 'develop', production: 'main', type };
    const name = type + '/one';
    await doGit('start', { ...rules, name });
    assert.equal(git('branch', '--show-current'), name);
    add(type, 'hello');
    await doGit('finish', { ...rules, version: 'v-' + type });
    const s = await snapshot();
    assert.equal(s.branch, 'develop');
    assert.ok(s.branches[name]);
    assert.equal(git('show', 'develop:' + type), 'hello');
    if (type !== 'feature') assert.equal(s.tags['v-' + type], s.branches.main);
  }
});

test('release conflict keeps completed steps, continue and abort are explicit', async (t) => {
  const { git, add, write, snapshot, doGit } = fixture(t);
  const rules = { dev: 'develop', production: 'main', type: 'release' };
  await doGit('start', { ...rules, name: 'release/one' });
  add('file', 'release\n');
  git('switch', 'develop');
  add('file', 'dev\n');
  git('switch', 'release/one');
  await assert.rejects(doGit('finish', { ...rules, version: 'v1' }), /已创建标签 v1/);
  const s = await snapshot();
  assert.equal(s.operation, 'merge');
  assert.ok(s.work[0].conflict);
  assert.equal(s.tags.v1, s.branches.main);
  await assert.rejects(doGit('continue'), /冲突/);
  await doGit('abort');
  assert.equal(git('show', 'HEAD:file'), 'dev');
  await assert.rejects(doGit('merge', { name: 'release/one' }));
  write('file', 'resolved\n');
  await doGit('resolve', { path: 'file' });
  await doGit('continue');
  assert.equal(git('show', 'HEAD:file'), 'resolved');
  assert.equal((await snapshot()).tags.v1, s.tags.v1);
});

test('create branch, tag, compare, cherry-pick, revert, detached HEAD', async (t) => {
  const { git, add, snapshot, doGit, call } = fixture(t);
  const original = (await snapshot()).head;
  await doGit('new', { name: 'topic', id: original, checkout: true });
  add('extra', 'new');
  const id = (await snapshot()).head;
  await doGit('tag', { name: 'v0', id });
  assert.equal((await call('files', { from: id, to: original }))[0].status, 'D');
  await doGit('checkout', { name: 'main' });
  await doGit('pick', { id });
  await doGit('revert', { id });
  assert.equal(git('diff', '--name-only', original, 'HEAD'), '');
  git('switch', '--detach', original);
  assert.equal((await snapshot()).branch, '');
  await assert.rejects(doGit('push'), /分离/);
});

test('origin uses a local bare remote, push and fast-forward pull', async (t) => {
  const { root, git, add, doGit, snapshot } = fixture(t);
  const bare = join(root, 'local.git');
  git('init', '--bare', bare);
  git('remote', 'add', 'origin', bare);
  await doGit('push');
  await doGit('fetch');
  assert.equal((await snapshot()).ahead, 0);
  git('switch', 'develop');
  add('extra', 'new');
  git('push', 'origin', 'develop:main');
  git('switch', 'main');
  assert.equal((await snapshot()).behind, 1);
  await doGit('pull');
  assert.equal(git('show', 'main:extra'), 'new');
});

test('rejects foreign workspace, invalid arguments and traversal. Binary and symlink previews are bounded', async (t) => {
  const { root, path, write, call, doGit, snapshot } = fixture(t);
  await assert.rejects(call('snapshot', { workspace: 'foreign' }), /DSH/);
  await assert.rejects(call('patch', { work: true, path: '../private' }), /路径/);
  await assert.rejects(call('files', { to: '--output=hack' }), /ID/);
  await assert.rejects(doGit('new', { name: '--bad', id: (await snapshot()).head }), /无效/);
  await assert.rejects(doGit('exec'), /不支持/);
  write('binary', Buffer.from([0, 1, 3, 2]));
  assert.match((await call('patch', { work: true, path: 'binary' })).reason, /二进制/);
  writeFileSync(join(root, 'private'), 'out-of-workspace-content');
  symlinkSync(join(root, 'private'), join(path, 'link'));
  assert.doesNotMatch((await call('patch', { work: true, path: 'link' })).raw, /out-of-workspace-content/);
});

test('an older tag and detached HEAD can be inspected beyond the first page', async (t) => {
  const { git, call } = fixture(t);
  const old = git('rev-parse', 'HEAD');
  git('tag', 'legacy');
  for (let i = 0; i < 101; i++) git('commit', '-qm', 'change ' + i, '--allow-empty');
  const first = await call('snapshot', { limit: 100 });
  assert.ok(first.more);
  assert.equal(first.commits.length, 100);
  assert.ok(!first.commits.some((c) => c.id === old));
  const extra = await call('snapshot', { limit: 100, extraTip: old });
  assert.ok(extra.commits.some((c) => c.id === old));
  git('switch', '--detach', old);
  const detached = await call('snapshot', { limit: 100 });
  assert.ok(detached.commits.some((c) => c.id === detached.head));
});

test('remote-only branch checkout protects the working tree and attaches the upstream', async (t) => {
  const { root, git, write, doGit, snapshot } = fixture(t);
  const bare = join(root, 'local.git');
  git('init', '--bare', '-q', bare);
  git('remote', 'add', 'origin', bare);
  git('push', '-q', 'origin', 'main:refs/heads/review/topic');
  const s = await snapshot(),
    name = 'review/topic',
    id = s.remote[name];
  await assert.rejects(doGit('track', { name, id: '1'.repeat(40) }), /变化/);
  write('local', 'keep');
  await assert.rejects(doGit('track', { name, id }), /请先/);
  await doGit('track', { name, id, shelve: true });
  assert.equal((await snapshot()).branch, name);
  assert.equal(git('rev-parse', '--abbrev-ref', '@{u}'), 'origin/' + name);
  assert.equal((await snapshot()).stashes.length, 1);
  await assert.rejects(doGit('track', { name, id }), /已存在/);
});

test('a new staged blob with identical numstat invalidates the write token', async (t) => {
  const { git, write, snapshot, call } = fixture(t);
  write('file', 'two\n');
  git('add', 'file');
  write('file', 'end\n');
  const s = await snapshot();
  const replacement = git('hash-object', '-w', 'file');
  git('update-index', '--cacheinfo', '100644', replacement, 'file');
  await assert.rejects(call('commit', { token: s.token, message: 'stale' }), /仓库已/);
});

test('only successful HEAD changes can refresh the owning DSH session', async (t) => {
  const { path, call, write } = fixture(t);
  const registry = { list: () => [{ id: 'app', sessionIds: ['s'], path }] };
  const events = [];
  const run = async (action, session, args = {}) =>
    dispatch(registry, { action, session, workspace: 'app', token: await call('check'), ...args }, (id) => {
      events.push(id);
      throw Error('optional host offline');
    });
  await run('checkout', 'other', { name: 'develop' });
  await run('snapshot', 's');
  write('x', 'x');
  await run('stage', 's', { path: 'x' });
  await assert.rejects(run('checkout', 's', { name: 'main' }), /请先/);
  assert.deepEqual(events, []);
  await run('checkout', 's', { name: 'main', shelve: true });
  assert.deepEqual(events, ['s']);
});

test('combined first preview matches lazy loading for committed files and ignores work flags', async (t) => {
  const { git, write, call, snapshot, add } = fixture(t);
  const s = await snapshot();
  const files = await call('files', { to: s.head });
  write('file', 'local edit\n');
  const combined = await call('files', { to: s.head, withPreview: true, work: true, path: 'untrusted.txt' });
  assert.deepEqual(combined.entries, files);
  assert.deepEqual(combined.preview, await call('patch', { to: s.head, path: files[0].path }));
  assert.doesNotMatch(combined.preview.raw, /local edit/);
  const empty = await call('files', { from: s.head, to: s.head, withPreview: true });
  assert.deepEqual(empty, { entries: [] });
  add('bin', Buffer.from([0, 1, 2, 0]));
  const binary = await call('files', { from: s.head, to: git('rev-parse', 'HEAD'), withPreview: true });
  assert.ok(binary.entries[0].binary);
  assert.equal(binary.preview, undefined);
});

test('open uses only the active session and never trusts another workspace or write parameters', async (t) => {
  const {call,git}=fixture(t);
  const before = git('rev-parse','HEAD');
  const graph=await call('open',{session:'abc',workspace:'different',name:'unexpected',path:'file'});
  assert.equal(graph.id,'app');
  assert.equal(graph.snapshot.head,before);
  assert.equal(graph.snapshot.commits[0].id,before);
  const menu=await call('open',{session:'different'});
  assert.equal(menu[0].active,false);
  assert.equal(menu.snapshot,undefined);
  assert.equal(git('status','--porcelain'),'');
});

test('current branch is ref-based even at a shared tip, detached or unborn', async (t) => {
  const { git, snapshot, call } = fixture(t);
  const main = await snapshot();
  assert.equal(main.branch, 'main');
  assert.equal(main.head, main.branches.develop);
  git('switch', 'develop');
  const dev = await snapshot();
  assert.equal(dev.head, main.head);
  assert.equal(dev.branch, 'develop');
  assert.notEqual(dev.token, main.token);
  await assert.rejects(call('stage', { path: 'file', token: main.token }), /其他位置/);
  git('switch', '--detach', 'main');
  const detached = await snapshot();
  assert.equal(detached.branch, '');
  assert.equal(detached.head, main.head);
  git('switch', '--orphan', 'next');
  const unborn = await snapshot();
  assert.equal(unborn.branch, 'next');
  assert.equal(unborn.head, '');
});

test('large committed previews round-trip through the negotiated DSH transport', async (t) => {
  const { path, git, add } = fixture(t);
  const from = git('rev-parse','HEAD');
  add('stress.ts', 'const label = "中国 🇨🇳";\n'.repeat(3400));
  const to = git('rev-parse','HEAD');
  let route;
  apply({inject(_, mount) {
    mount({
      workspaceRegistry: {list:()=>[{id:'qa',path}]},
      effect:fn=>fn(), connection:{fetch:{register(value){route=value}}},
    });
  }});
  const call = async (request) => {
    const res=await route.fetch(new Request('http://local'+route.path,{
      method:'POST', headers:{'content-type':'application/json'},
      body:JSON.stringify({workspace:'qa',from,to,...request})
    }));
    assert.equal(res.status,200);
    return (await res.json()).data;
  };
  const code=readFileSync(new URL('../src/client.js',import.meta.url),'utf8');
  const decode=runInNewContext('('+code.slice(code.indexOf('async function decodePreview'),code.indexOf('function GraphIcon'))+')',
    {Blob,DecompressionStream,Response,Uint8Array,atob});
  for(const req of [{action:'files', withPreview:true},{action:'patch',path:'stress.ts'}]){
    const original=await call(req);
    const packed=await call({...req, patchEncoding:'gzip'});
    assert.ok(JSON.stringify(packed).length < JSON.stringify(original).length/3);
    assert.deepEqual(JSON.parse(JSON.stringify(await decode(req, packed))), original);
  }
  const single = {action:'patch',path:'file',from:null,to:from};
  assert.deepEqual(await call({...single,patchEncoding:'gzip'}),await call(single));
});

test('opening preview follows HEAD, skips narrow and unborn sessions and allows slow fallback',async t=>{
  const {call,git,add}=fixture(t);
  const opts={session:'abc',withPreview:true};
  assert.equal((await call('open',{session:'abc'})).firstFiles,undefined);
  assert.equal((await fixture(t,true).call('open',opts)).firstFiles,undefined);
  add('review.txt','test\n');
  const {snapshot,firstFiles}=await call('open',opts);
  assert.equal(snapshot.head,git('rev-parse','HEAD'));
  const scope={to:snapshot.head,from:git('rev-parse','HEAD^')};
  const files=firstFiles || await call('files',{...scope,withPreview:true});
  assert.equal(files.entries[0].path,'review.txt');
  assert.equal(files.preview.raw,(await call('patch',{...scope,path:'review.txt'})).raw);
});
