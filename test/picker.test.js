import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const src = (name) => readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8');
function model(tail, scope = {}) {
  return runInNewContext(
    [
      'const real=true;',
      src('icons'),
      src('live'),
      src('repos'),
      src('view'),
      src('actions').match(/const trail=\[\][\s\S]*?(?=function syncArrows)/)[0],
      'workspace="A";',
      tail,
    ].join('\n'),
    { performance: { now: () => 100 }, window: { innerWidth: 900 }, ...scope },
  );
}
test('overlapping workspaces prefer current root and keep namesakes and linked worktrees', () => {
  const rows = model(`
 const items=[{id:'B',path:'/p/web/api',title:'api',root:true},{id:'A',path:'/p',title:'projects'}];
 discovered.set('A',{path:'/p',rows:[{folder:'web/api'},{folder:'lib/api'},{folder:'review',kind:'worktree'}]});
 repoGroups({items});
 `);
  assert.equal(rows.get('B').length, 0);
  assert.equal(rows.get('A').length, 3);
  assert.equal(rows.get('A').filter((r) => r.name === 'api').length, 2);
  assert.equal(rows.get('A').find((r) => r.folder === 'review').kind, 'worktree');
});

test('reopening before snapshot does not duplicate recent repositories or persist draft data', () => {
  const writes = [];
  const value = model(
    `
 call=async (_,data)=>save(JSON.stringify(data.value));
 folder='web';ui.draft='internal';rememberRepository(true);
 for(let i=0;i<5;i++)rememberRepository(false);
 folder='api';rememberRepository(true);
 folder='web';rememberRepository(false);
 repoSettings;`,
    { save: (d) => writes.push(d) },
  );
  assert.equal(writes.length, 3);
  assert.equal(value.recent.length, 2);
  assert.equal(value.last.length, 1);
  assert.equal(value.recent[0].folder, 'web');
  assert.ok(writes.every((d) => !d.includes('internal')));
});

function scanHarness(request) {
  return model(
    `
 const items=[{id:'A',title:'One',path:'/p'},{id:'B',title:'Two',path:'/p/trunk'}];
 const p=picker={items,folded:new Set()};
 let paints=0, opened=null;
 call=request;paintRepos=()=>paints++;
 switchRepository=async r=>{opened=r};
 ({p,run:(many=false)=>scanRepositories(p,many?items:items.slice(0,1),!many),stop:()=>stopScan(p),
   results:()=>({paints,opened,discovered,message:p.message})})
 `,
    { request },
  );
}
test('single unambiguous child opens automatically, partial or interacted results wait for selection', async () => {
  for (const flag of ['ok', 'limited', 'skipped', 'interacted']) {
    const harness = scanHarness(async () => ({
      items: [{ folder: 'trunk' }],
      visited: 2,
      limited: flag === 'limited',
      skipped: Number(flag === 'skipped'),
    }));
    harness.p.interacted = flag === 'interacted';
    await harness.run();
    const { opened, paints } = harness.results();
    assert.equal(opened?.folder, flag === 'ok' ? 'trunk' : undefined);
    assert.equal(paints, flag === 'ok' ? 1 : 2);
  }
});
test('scan all pages in workspace order, count unique roots, coalesce short scan paints', async () => {
  const pages = [];
  const scan = scanHarness(async (action, { workspace, cursor }) => {
    pages.push([workspace, cursor]);
    if (workspace === 'B') return { items: [{ folder: '' }], visited: 1, skipped: 0 };
    return cursor
      ? { items: [{ folder: 'other' }], visited: 4, skipped: 0 }
      : { items: [{ folder: 'trunk' }], visited: 3, cursor: 'next' };
  });
  await scan.run(true);
  assert.deepEqual(pages, [
    ['A', undefined],
    ['A', 'next'],
    ['B', undefined],
  ]);
  assert.match(scan.results().message, /2 个仓库 · 5 个目录/);
  assert.equal(scan.results().opened, null);
  assert.equal(scan.results().paints, 2);
});
test('late scan page is cancelled without replacing results or selecting a repository', async () => {
  let resolve;
  const cancelled = [];
  const scan = scanHarness(async (action, p) =>
    action === 'scan' ? new Promise((r) => (resolve = r)) : cancelled.push(p.cursor),
  );
  const pending = scan.run();
  scan.stop();
  resolve({ items: [{ folder: 'old' }], visited: 1, cursor: 'late' });
  await pending;
  assert.deepEqual(cancelled, ['late']);
  assert.equal(scan.results().discovered.size, 0);
  assert.equal(scan.results().opened, null);
});
test('saved review positions survive an empty loading list and only ten lightweight views stay in memory', () => {
  const result = model(
    `
 const root={dataset:{}};
 for(let i=0;i<12;i++){
   folder='repo'+i;snapshot={head:'a'};ui.selection='test';ui.draft='draft '+i;
   scrolls.clear();
   storePosition({scrollTop:720,scrollLeft:0,hasAttribute:()=>false},'.fileScroll','file');
   storePosition({scrollTop:0,scrollLeft:0,hasAttribute:()=>true},'.fileScroll','file');
   saveRepositoryView();
 }
 ({repositoryViews,drafts,latest:repositoryViews.get(repoKey())})
 `,
    { document: { querySelector: () => null } },
  );
  assert.equal(result.repositoryViews.size, 10);
  assert.equal(result.drafts.size, 12);
  assert.equal(result.latest.scrolls[0][1][1], 720);
  assert.ok(!('draft' in result.latest.state));
  assert.ok(!('snapshot' in result.latest));
});
