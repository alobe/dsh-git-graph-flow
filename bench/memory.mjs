// Compare the retained live model after identical review sequences, including ArrayBuffer storage.
// Each run uses a fresh V8 process. No UI, repository, subprocesses inside the measurement, or network.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { setImmediate as turn } from 'node:timers/promises';

const scenarios = ['graph', 'filter', 'diff', 'files', 'review', 'varied'];
const [root = '.', which] = process.argv.slice(2);
if (!which) {
  const path = fileURLToPath(import.meta.url);
  const dirs = process.argv[2] ? [resolve(root), resolve('.')] : [resolve('.')];
  const trials = dirs.map(() => []);
  for (let round = 0; round < 5; round++) {
    for (const i of round % 2 ? dirs.map((_, i) => i).reverse() : dirs.map((_, i) => i)) {
      const trial = {};
      for (const name of scenarios) {
        trial[name] = JSON.parse(
          execFileSync(process.execPath, ['--expose-gc', '--no-lazy', path, dirs[i], name], {
            encoding: 'utf8',
          }),
        );
      }
      trials[i].push(trial);
    }
  }
  const summary = {};
  for (const name of scenarios) {
    const med = trials.map((runs) => runs.map((t) => t[name].retainedBytes).sort((a, b) => a - b)[2]);
    summary[name] = { bytes: med, ratio: med.length > 1 ? +(med[0] / med[1]).toFixed(2) : undefined };
  }
  const versions = dirs.map((dir) => JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8')).version);
  console.log(JSON.stringify({ node: process.version, versions, summary, trials }, null, 2));
} else {
  const src = (name) => readFileSync(resolve(root, 'src', name + '.js'), 'utf8');
  const program = new vm.Script(
    'const real=true;\n' +
      ['icons', 'live', 'view', 'diff'].map(src).join('\n') +
      `
  const id=i=>(i+100000).toString(16).padStart(40,'b');
  const roundTrip=x=>JSON.parse(JSON.stringify(x));
  function init(count) {
    const changes=Array.from({length:count},(_,i)=>({
      id:id(i),parents:i+1<count?[id(i+1)]:[],when:'12/29 11:'+String(i%60).padStart(2,'0'),author:'Contributor '+(i%12),
      msg:'refactor: focus editor for workspace '+i+' and preserve selection'
    }));
    updateGraph(roundTrip({name:'bench',branch:'main',branches:{main:id(0)},remote:{},tags:{},head:id(0),work:[],stashes:[],commits:changes}));
    ui.selection=id(0);ui.shown=true;
  }
  let fileCount=0;
  call=async(action,scope)=>{
    if(action!=='files')throw Error(action);
    return roundTrip(Array.from({length:fileCount},(_,j)=>({path:'packages/editor/src/components/section-'+scope.to.slice(-5)+'/entry-'+j+'.ts',status:'M',plus:22,minus:21})));
  };
  redraw=()=>{};if(typeof redrawDetails==="function")redrawDetails=redraw;
  async function visit(i,count){
    ui.selection=id(i);fileCount=count;
    const list=changedFiles(id(i+1),id(i));
    for(let k=0;k<8&&list.pending;k++)await Promise.resolve();
    if(list.length!==count)throw Error('Incomplete file index');
    return list;
  }
  function patch(file,i,varied){
    const text=['diff --git a/example.ts b/example.ts','--- a/example.ts','+++ b/example.ts','@@ -1,2800 +1,2800 @@'];
    for(const op of ['-','+'])for(let j=0;j<2800;j++){
      const row='export const value'+j+' = compute('+i+', "'+(op==='+'?'new':'old')+'", true);';
      const label=varied?(Math.imul(j+17*i,2654435761)>>>0).toString(36):'';
      text.push(op+(varied?label+'='+row.slice(13,43)+' // '+label:row));
    }
    displayedFile=file;
    parsePatch(file,text.join('\\n')+'\\n');
    ui.path=file.key;
    for(const split of [false,true]){
      ui.split=split;
      if(!codeView(file).includes('value0'))throw Error('Missing visible line');
    }
  }
  async function run(scenario){
    if(scenario==='graph'||scenario==='filter'||scenario==='review'){
      init(scenario==='review'?200:3000);
      historyBody();
      if(scenario==='graph')return;
      for(let i=0;i<commits.length;i+=48)graphRows(graphWindow,i,Math.min(i+56,commits.length));
      for(const q of ['f','fo','foc','focus','workspace','editor','preserve','selection','refactor','contr','contrib','contributor','']){
        ui.query=q;historyBody();
      }
      if(scenario==='filter')return;
    }
    if(scenario==='files'){
      for(let i=0;i<30;i++)await visit(i,700);
    } else if(scenario==='diff'||scenario==='review'||scenario==='varied'){
      for(let i=0;i<24;i++){
        const files=await visit(i,scenario==='review'?90:1);
        patch(files[0],i,scenario==='varied');
      }
    }
    if(scenario==='review'&&!displayedFile.lines)throw Error('lost active preview');
  }
  ({run, size:()=>({lists:cache.size,entries:[...cache.values()].reduce((n,a)=>n+a.length,0),previews:loadedPatches.size,commits:commits.length})})
  `,
  );
  const create = () =>
    program.runInNewContext({ window: { innerWidth: 1440 }, innerWidth: 1440, innerHeight: 900, console });
  const sample = async () => {
    await turn();
    for (let i = 0; i < 3; i++) global.gc();
    const { heapUsed, arrayBuffers } = process.memoryUsage();
    return heapUsed + arrayBuffers;
  };
  if (!scenarios.includes(which)) throw Error('Unknown scenario');
  const app = create();
  const start = await sample();
  await app.run(which);
  const end = await sample();
  console.log(JSON.stringify({ retainedBytes: end - start, ...app.size() }));
}
