import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { setImmediate as settle } from 'node:timers/promises';

const src = (name) => readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8');
const model = (tail, globals = {}) =>
  runInNewContext(
    'const real=true; const writeHTML=(el,value)=>el.innerHTML=value;\n' +
      ['icons', 'live', 'view', 'diff'].map(src).join('\n') +
      '\n' +
      tail,
    { window: { innerWidth: 1440 }, innerWidth: 1440, innerHeight: 900, ...globals },
  );

test('packed lines preserve text, anchors and asymmetric hunk pairing in both modes', () => {
  const api = model('({readPatch,patchPlan,rowItem,rowAnchor,sliceRows})');
  const parts = ['diff --git a/data b/data', '--- a/data', '+++ b/data', '@@ -1,2800 +1,2800 @@ start'];
  const rows = [];
  let a = 1,
    b = 1;
  function append(op, text) {
    parts.push(op + text);
    rows.push({
      op,
      text,
      marker: false,
      index: rows.length,
      a: op === '+' ? null : a++,
      b: op === '-' ? null : b++,
    });
  }
  function marker(text) {
    parts.push(text);
    rows.push({ text, marker: true, op: ' ', index: rows.length, a: null, b: null });
  }
  for (const op of ['-', '+'])
    for (let j = 0; j < 2800; j++) append(op, 'const 段落 = \t"🐳 / ' + j + ' / col / ' + op + '";');
  marker('@@ -80000,4 +100000,5 @@ block 📝');
  a = 80000;
  b = 100000;
  append(' ', '中文\t🙂');
  append('-', '');
  append('-', 'a'.repeat(600));
  append('+', 'a'.repeat(601));
  append(' ', 'after');
  marker('\\ No newline at end of file');
  append('+', 'trailing');
  append('+', 'very last');
  const data = api.readPatch(parts.join('\n'));
  assert.ok(data.shared);
  assert.equal(data.range, '@@ -1,2800 +1,2800 @@');
  assert.equal(data.plus, 2803);
  assert.equal(data.length, rows.length);
  for (const split of [true, false]) {
    const plan = api.patchPlan(data, split);
    const other = api.patchPlan(rows, split);
    assert.deepEqual([...plan.starts], [...other.starts]);
    assert.deepEqual([...plan.widths], [...other.widths].slice(0, split ? 2 : 1));
    assert.equal(plan.rows.length, other.rows.length);
    for (let i = 0; i < plan.rows.length; i++) {
      assert.equal(api.rowAnchor(plan.rows, i), api.rowAnchor(other.rows, i));
      for (let side = 0; side < 1 + Number(split); side++) {
        const item = api.rowItem(plan.rows, i, side);
        assert.deepEqual(item && { ...item }, other.rows[i][side]);
        if (item) assert.equal(split ? plan.byLine[item.index] : item.index, i);
      }
    }
    const end = plan.rows.length;
    assert.match(api.sliceRows({ ...plan, start: end - 4, end, split, wrapped: true }, 0), /very last/);
  }
});

test('non-repeating patches, empty context, line number overflow and untracked files', () => {
  const { readPatch, parsePatch, rowItem, packedPlan } = model('({readPatch,parsePatch,rowItem,packedPlan})');
  const file = { untracked: true };
  parsePatch(file, '--- /dev/null\n+++ b/test\n@@ -0,0 +1,3 @@\n+\n+line\n+end');
  assert.equal(file.plus, 3);
  const lines = Array.from({ length: 800 }, (_, i) => String.fromCharCode(300 + i).repeat(120));
  const data = readPatch('@@ -65535 +70000 @@\n \n' + lines.map((l) => '+' + l).join('\n') + '\n');
  assert.equal(data.shared, undefined);
  const { rows } = packedPlan(data, true);
  assert.equal(rowItem(rows, 0, 0).a, 65535);
  assert.equal(rowItem(rows, 1, 0), undefined);
  assert.equal(rowItem(rows, 800, 1).b, 70800);
  assert.equal(rowItem(rows, 800, 1).text, lines.at(-1));
});

test('late file and patch responses cannot displace the visible file or defeat cache limits', async () => {
  const requests = [];
  const api = model(
    `
 snapshot={token:'test'};redraw=redrawPatch=()=>{};
 call=(action,query)=>new Promise(resolve=>requests.push({action,query,resolve}));
 ({getFiles,cache,loadedPatches,parsePatch,patchBody,select:f=>{displayedFile=f;ui.path=f.key}})
 `,
    { requests },
  );
  const old = api.getFiles({ to: 'old' }),
    fresh = api.getFiles({ to: 'new' });
  const files = (n) => Array.from({ length: n }, (_, i) => ({ path: 'f' + i }));
  requests[1].resolve(files(700));
  await settle();
  requests[0].resolve(files(800));
  await settle();
  assert.equal(fresh.length, 700);
  assert.equal(old.length, 0);
  assert.equal(api.cache.size, 1);
  assert.equal(api.getFiles({ to: 'new' }), fresh);
  api.select(fresh[0]);
  api.patchBody(fresh[0]);
  api.select(fresh[1]);
  api.patchBody(fresh[1]);
  const raw = '@@ -1 +1 @@\n-one\n+two\n';
  requests[3].resolve({ raw });
  requests[2].resolve({ raw });
  await settle();
  assert.ok(fresh[1].lines);
  assert.equal(fresh[0].lines, undefined);
  for (const f of fresh.slice(2, 20)) api.parsePatch(f, raw);
  assert.equal(api.loadedPatches.size, 6);
  api.parsePatch(fresh[20], raw + '+' + 'a'.repeat(110000));
  assert.equal(api.loadedPatches.size, 1);
  assert.ok(fresh[20].lines);
  api.getFiles({ to: 'more' });
  assert.equal(api.loadedPatches.size, 0);
  assert.equal(fresh[20].lines, undefined);
});

test('file windows mount the first and last entries without creating all 1500 rows', () => {
  const html = { style: {} };
  const box = { dataset: { window: '0' }, offsetTop: 6, offsetHeight: 1500 * 33, firstElementChild: html };
  const pane = { clientHeight: 330, scrollTop: 0, querySelectorAll: () => [box] };
  const api = model(
    `
 const files=Array.from({length:1500},(_,i)=>({key:'id'+i,path:'dir/view-'+i+'.ts',status:'M'}));
 ui.path='id1499';
 const placeholder=fileList(files);
 bindFiles();
 ({placeholder,showTree:()=>{ui.tree=true;fileWindows=[];fileList(files);return fileWindows[0].items.length}})
 `,
    {
      document: { querySelector: () => pane },
      ResizeObserver: class {
        observe() {}
      },
    },
  );
  assert.doesNotMatch(api.placeholder, /view-0/);
  assert.match(html.innerHTML, /view-0.ts/);
  assert.doesNotMatch(html.innerHTML, /view-1499/);
  pane.scrollTop = box.offsetHeight - 324;
  pane.onscroll();
  assert.match(html.innerHTML, /aria-pressed="true".*view-1499.ts/);
  assert.ok(html.innerHTML.match(/class="fileBtn"/g).length <= 21);
  assert.equal(api.showTree(), 1501);
});

test('hibernation excludes repository contents and defers until writes and dialogs finish', () => {
  const messages = [],
    dialog = { open: true };
  const api = model(
    `
 snapshot={token:'not part of saved state',commits:[{id:'a'}]};
 workspace='qa';busy=true;visible=false;parkRequest=4;ui.draft='draft';
 const trail=[],forward=[],lastView={},scrolls=new Map([['loc',[32,99]]]);
 const view=()=>({authorName:'tester'}),rememberScroll=()=>{};
 port={postMessage:m=>messages.push(structuredClone(m))};
 ({sendRestorableView,setBusy})
 `,
    {
      messages,
      dialog,
      structuredClone,
      root: { dataset: {} },
      document: {
        body: { toggleAttribute() {} },
        documentElement: { dataset: {} },
        querySelector: () => null,
      },
    },
  );
  api.sendRestorableView();
  dialog.open = false;
  api.sendRestorableView();
  assert.equal(messages.length, 0);
  dialog.open = true;
  api.setBusy(false);
  assert.equal(messages.length, 0);
  dialog.open = false;
  api.sendRestorableView();
  api.sendRestorableView();
  assert.equal(messages.length, 1);
  const { parkedAt, view } = messages[0];
  assert.equal(parkedAt, 4);
  assert.equal(view.ui.draft, 'draft');
  assert.equal(view.workspace, 'qa');
  assert.equal(view.scrolls.get('loc')[1], 99);
  assert.doesNotMatch(JSON.stringify(view), /not part of saved state|commits|lines|cache/);
});

test('a late preview cannot evict the active preview, nor reload the graph on arrival', async () => {
  const requests = [];
  const api = model(
    `
 let paints=0;redrawDetails=()=>paints++;redraw=()=>{throw Error('unexpected full repaint')};
 call=(action,query)=>new Promise(resolve=>requests.push({query,resolve}));
 ({visit(id){ui.selection=id;ui.path=null;return getFiles({to:id})},paints:()=>paints,loadedPatches})
 `,
    { requests },
  );
  const older = api.visit('old');
  const active = api.visit('new');
  for (const i of [1, 0]) {
    assert.equal(requests[i].query.withPreview, true);
    requests[i].resolve({
      entries: [{ path: 'sample.txt' }],
      preview: { raw: '@@ -1 +1 @@\n-before\n+after\n' },
    });
    await settle();
  }
  assert.equal(api.paints(), 1);
  assert.equal(api.loadedPatches.size, 1);
  assert.ok(active[0].lines);
  assert.equal(older[0].lines, undefined);
});

test('a graph at its last slice can scroll back after selection reuses the list', () => {
  const box = { innerHTML: '' };
  const log = {
    querySelector: (q) => (q === '.historyList' ? box : null),
    clientHeight: 300,
    scrollTop: 7200,
  };
  const api = model(
    `
 const items=Array.from({length:200},(_,i)=>({id:'t'+i,parents:[],author:'R',when:'now',msg:'line '+i}));
 updateGraph({name:'qa',head:'t0',branches:{},tags:{},remote:{},branch:'main',stashes:[],work:[],commits:items});
 historyBody();graphRows(graphWindow,175,200);bindHistory();
 ({getStart:()=>graphWindow.start})
 `,
    {
      document: { querySelector: (q) => (q === '#log' ? log : null) },
      writeHTML: (el, val) => (el.innerHTML = val),
    },
  );
  log.scrollTop = 0;
  log.onscroll();
  assert.equal(api.getStart(), 0);
  assert.match(box.innerHTML, /line 0</);
});

test('first preview reuses the in-flight list through fast and delayed opening', async () => {
  const requests = [];
  const api = model(`
    call = (action,q) => new Promise(resolve=>requests.push({action,q,resolve}));
    let draws = 0;
    redrawDetails=()=>draws++;
    const open = to => {ui.selection=null;ui.path=null;return getFiles({to},true)};
    const mount = to => {ui.selection=to;return getFiles({to})};
    ({open,mount,draws:()=>draws})
  `, {requests});
  const reply = {entries:[{path:'sample.txt'}],preview:{raw:'@@ -1 +1 @@\n-a\n+b\n'}};
  const fast = api.open('one');
  requests[0].resolve(structuredClone(reply));
  await fast.ready;
  assert.equal(api.mount('one'),fast);
  assert.ok(fast[0].lines);
  assert.equal(fast.ready,undefined);
  assert.equal(api.draws(),0);
  const slow=api.open('two');
  assert.equal(api.mount('two'),slow);
  assert.equal(slow.pending,true);
  requests[1].resolve(structuredClone(reply));
  await slow.ready;
  assert.ok(slow[0].lines);
  assert.equal(api.draws(),1);
  assert.equal(requests.length,2);
  assert.ok(requests.every(r=>r.q.withPreview));
});

test('desktop open paints the initial graph directly, defers slow feedback and cancels detached reads', async () => {
  const requests = [], painted = [], feedback = [];
  let timer;
  const api=model(`
    call=(action)=>new Promise(resolve=>requests.push({action,resolve}));
    reload=async(reset,s)=>painted.push([reset,workspace,s.head]);
    ({openSession})`,{
    root:{ set innerHTML(html){feedback.push(html)} },requests,painted,
    setTimeout:(fn,ms)=>{timer={fn,ms};return timer},
    clearTimeout:()=>{timer=null}
  });
  const opening=api.openSession({aborted:false});
  assert.equal(requests[0].action,'open');
  requests[0].resolve({id:'qa',snapshot:{head:'one'}});
  await opening;
  assert.deepEqual(Array.from(painted[0]),[true,'qa','one']);
  assert.equal(requests.length,1);
  assert.equal(feedback.length,0);
  assert.equal(timer,null);
  const signal={aborted:false};
  const slow=api.openSession(signal);
  assert.equal(timer.ms,180);
  timer.fn();
  assert.match(feedback[0],/正在读取/);
  signal.aborted=true;
  requests[1].resolve({id:'other',snapshot:{head:'two'}});
  await slow;
  assert.equal(painted.length,1);
  assert.equal(timer,null);
});

test('row selection paints a fast reply once, with a bounded fallback for slow previews', async () => {
  const panel = { isConnected:true, setAttribute(){} };
  let timer;
  const requests = [];
  const api = model(`
    let paints=0;
    call=(action,q)=>new Promise(resolve=>requests.push(resolve));
    redrawDetails=()=>{clearTimeout(inspectorTimer);paints++};
    const syncArrows=()=>{};
    function visit(id){
      commitMap.set(id,{id,parents:['base']});
      ui.selection=id;ui.path=null;selectDetails();
    }
    ({visit,paints:()=>paints})`, {
      graphConnection:{},requests,document:{querySelector:q=>q==='.inspector'?panel:null},
      setTimeout(fn,ms){assert.equal(ms,65);return timer=fn},
      clearTimeout(){timer=null}
    });
  api.visit('fast');
  assert.equal(panel.inert,true);
  assert.equal(api.paints(),0);
  requests[0]([]);
  await settle();
  assert.equal(timer,null);
  assert.equal(api.paints(),1);
  api.visit('obsolete');
  const late=timer;
  api.visit('slow');
  late();
  assert.equal(api.paints(),1);
  timer();
  assert.equal(api.paints(),2);
  requests[1]([]);
  requests[2]([]);
  await settle();
  assert.equal(api.paints(),3);
});

test('an inline opening preview populates the first file without a second request',async()=>{
  const reply={entries:[{path:'sample.txt'}],preview:{raw:'@@ -1 +1 @@\n-a\n+b\n'}};
  const list=model(`
    ui.selection=null;
    call=()=>{throw Error('duplicate file request')};
    getFiles({to:'one'},true,reply)
  `,{reply});
  await list.ready;
  assert.ok(list[0].lines);
  assert.equal(list.pending,false);
});

test('native syntax ranges belong only to the visible lines of their own panel',()=>{
  const highlights=new Map();
  const {colorViewport,syntax}=model('({colorViewport,syntax})',{
    graphConnection:{},CSS:{highlights},Highlight:class extends Set {},
    StaticRange:class {constructor(init){Object.assign(this,init)}},
  });
  const data='const foo() = "🐳"; // <note>';
  const box={querySelectorAll:()=>[{firstChild:{nodeType:3,data,length:data.length}}]};
  assert.doesNotMatch(syntax(data),/<span|<note>/);
  const clear=colorViewport(box), other=colorViewport(box);
  assert.equal(highlights.size,4);
  assert.equal(highlights.get('dshgg-kw').size,2);
  clear();
  for(const [key,token] of Object.entries({kw:'const',fn:'foo',str:'"🐳"',comment:'// <note>'})){
    const group=highlights.get('dshgg-'+key);
    assert.equal(group.size,1);
    const [range]=group;
    assert.equal(data.slice(range.startOffset,range.endOffset),token);
  }
  other();
  assert.equal(highlights.size,0);
});

const desktopDiff = () => model('({readPatch,patchPlan,sliceRows,codeView,ui,colorViewport,highlights:CSS.highlights})', {
  graphConnection: {}, CSS: {highlights: new Map()}, Highlight: class extends Set {},
  StaticRange: class {constructor(init){Object.assign(this,init)}},
});

test('native fixed rows group only like operations, including blank lines and uneven pairs', () => {
  const {readPatch,patchPlan,sliceRows} = desktopDiff();
  const lines = readPatch('@@ -9999,4 +201,2 @@\n-<x>\n-\n-a\n-b\n+z\n+y\n@@ -10050,2 +300,2 @@\n c\n d\n');
  const plan = patchPlan(lines,true);
  const slice = {...plan, virtual:true, start:0, end:plan.rows.length, split:true};
  const left = sliceRows(slice,0), right = sliceRows(slice,1);
  assert.match(left,/旧行 9999 至 10002 删除/);
  assert.match(left,/9999\n10000\n10001\n10002<\/div><code>&lt;x&gt;\n\na\nb<\/code>/);
  assert.match(left,/data-signs="−&#10;−&#10;−&#10;−"/);
  assert.match(right,/新行 201 至 202 新增/);
  assert.match(right,/line blank" data-row="2" style="height:44px"/);
  for (const pane of [left,right]) assert.match(pane,/class="hunk" data-row="4"/);
  const wrapped = sliceRows({...slice,wrapped:true},0);
  assert.equal(wrapped.match(/data-row=/g).length, 2*plan.rows.length);
  assert.doesNotMatch(wrapped,/data-signs=/);
});

test('deep layout changes mount the matching diff window on the first draw', () => {
  const {readPatch,codeView,ui} = desktopDiff();
  const block = (op) => Array.from({length:2800},(_,i)=>op+'value'+i+'\n').join('');
  const lines = readPatch('@@ -1,2800 +1,2800 @@\n'+block('-')+block('+'));
  for(const split of [true,false]){
    ui.split=split;
    const html=codeView({lines,range:lines.range},{anchor:2800+447});
    assert.match(html,/value447\nvalue448/);
    assert.doesNotMatch(html,/value0\n/);
    assert.ok(html.includes('padding-top:'+((split?442:3242)*22)+'px'));
    assert.equal(html.match(/<code>/g).length, split?2:1);
  }
});

test('multiline syntax keeps comments and unmatched quotes local to one line', () => {
  const {colorViewport,highlights} = desktopDiff();
  const data='// one\n"unfinished\nconst value = "🐳"\n// two\n'+('a'.repeat(120)+'\n').repeat(18);
  const clear=colorViewport({querySelectorAll:()=>[{firstChild:{nodeType:3,data,length:data.length}}]});
  for(const [name,expected] of Object.entries({comment:['// one','// two'],kw:['const'],str:['"🐳"']})){
    assert.deepEqual(Array.from(highlights.get('dshgg-'+name),r=>data.slice(r.startOffset,r.endOffset)),expected);
  }
  clear();
  assert.equal(highlights.size,0);
});
