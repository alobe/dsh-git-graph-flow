import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const src = (name) => readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8');
test('history window keeps crossing edges, selection, filtering, and offscreen commits', () => {
  const api = runInNewContext(
    'const real=true;\n' +
      ['icons', 'live', 'view'].map(src).join('\n') +
      `
 const items=Array.from({length:3000},(_,i)=>({id:'t'+i,parents:i===2999?[]:['t'+(i+1)],author:'Tester',when:'12/30',msg:'row '+i}));
 items[1].parents.push('t2900');
 updateGraph({name:'qa',branch:'main',branches:{main:'t0'},tags:{},remote:{},head:'t0',work:[],stashes:[],commits:items});
 ui.selection='t1501';
 ({first:historyBody(),mid:graphRows(graphWindow,1500,1510),search:q=>{ui.query=q;return visibleHistory().length}})
 `,
    { window: { innerWidth: 1440 }, innerWidth: 1440, innerHeight: 900 },
  );
  const mounted = api.first.match(/<li /g).length;
  assert.ok(mounted >= 12 && mounted <= 26);
  assert.match(api.mid, /entry selected/);
  assert.match(api.mid, /row 1501/);
  assert.match(api.mid, /V110219/);
  assert.equal(api.search('ROW 2999'), 1);
  assert.equal(api.search('ROW 2999'), 1);
  assert.equal(api.search(''), 3000);
});
test('an external change shows a refresh prompt without overwriting the review', async () => {
  let bar = { outerHTML: '' };
  const check = runInNewContext(
    src('live') +
      `
 snapshot={token:'a'};call=async()=> 'b';footer=()=>'changed';
 (async()=>{await checkChanges(true);return stale})()
 `,
    {
      replaceHTML: (node, value) => (node.outerHTML = value),
      performance: { now: () => 5000 },
      document: { hidden: false },
      root: { clientWidth: 900 },
      $: () => bar,
    },
  );
  assert.equal(await check, true);
  assert.equal(bar.outerHTML, 'changed');
  assert.doesNotMatch(src('live'), /setInterval/);
});

test('hash and message search agrees with full-string matching across the space', () => {
  const { terms, search } = runInNewContext(
    'const real=true;\n' +
      ['icons', 'live', 'view'].map(src).join('\n') +
      `
 const items=['find foo', 'fix bar', '空间 & 视图'].map((msg,i)=>({id:'e0010'+i,parents:[],msg,when:'12/31',author:'Rui'}));
 updateGraph({name:'qa',branch:'main',branches:{main:'e00100'},tags:{},remote:{},head:'e00100',work:[],stashes:[],commits:items});
 ({terms:items.map(c=>c.id+' '+c.msg+' '+c.when+' rui'+(c.id==='e00100'?' main':'')),
 search:q=>{ui.query=q;return visibleHistory().map(c=>c.id)}})
 `,
    { window: { innerWidth: 1440 }, innerHeight: 900 },
  );
  for (const q of [
    '01 fi',
    'e00100 find',
    'find foo',
    '02 空间',
    'E00102',
    '11 fix',
    '12/31 rui',
    'rui main',
    '',
  ]) {
    assert.deepEqual(
      Array.from(search(q)),
      Array.from(terms)
        .filter((s) => s.includes(q.toLowerCase()))
        .map((s) => s.split(' ')[0]),
    );
  }
});

test('crossing the native panel boundary shares the click budget, focus still checks on return', async () => {
  const events = {};
  const on = (name,fn) => { events[name] = fn };
  let now = 0, reads = 0;
  runInNewContext(src('live') + '\n' + src('repos') +
    '\nsnapshot={token:"ok"}; lastCheck=0; connectHost();', {
    graphConnection: {
      initial: {visible:true, hasView:true}, port: {},
      request: async ({action}) => { assert.equal(action,'check'); reads++; return 'ok' },
    },
    performance: {now:()=>now}, matchMedia:()=>({matches:false}),
    document: {addEventListener:on,documentElement:{addEventListener:on}},
    window: {addEventListener:on}, dialog:{addEventListener(){}}, root:{clientWidth:900},
  });
  now = 3000;
  await events.pointerenter();
  assert.equal(reads,0);
  await events.focus();
  assert.equal(reads,1);
  now += 15000;
  await events.pointerenter();
  await events.pointerdown({target:{closest:()=>null}});
  assert.equal(reads,2);
});
