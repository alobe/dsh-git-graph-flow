// Deterministic component benchmark. No browser, workspace, git subprocess or network required.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
const root = resolve(process.argv[2] || '.');
// Select the desktop markup path without pretending to measure browser layout,
// accessibility, highlighting or compositor work. Measure those in DSH.
const native = process.env.DSH_BENCH_NATIVE === '1';
const src = (name) => readFileSync(resolve(root, 'src', name + '.js'), 'utf8');
const api = vm.runInNewContext(
  'const real=true;\n' +
    ['icons', 'live', 'view', 'diff'].map(src).join('\n') +
    `
const sample=Array.from({length:3000},(_,i)=>({id:String(i).padStart(40,'a'),parents:i===2999?[]:[String(i+1).padStart(40,'a')],author:'Bench',when:'12/29',msg:'refine viewport '+i}));
updateGraph({name:'bench',branch:'main',branches:{main:sample[0].id},tags:{},remote:{},head:sample[0].id,work:[],stashes:[],commits:sample});
ui.selection=sample[0].id;ui.split=true;
const large=Array.from({length:5600},(_,i)=>({op:i<2800?'-':'+',a:i<2800?i+1:null,b:i<2800?null:i-2799,text:'export const value'+i+' = compute('+i+', "scroll", true);'}));
const file={lines:large,range:'@@ -1,2800 +1,2800 @@'};
const packed = desktopMarkup && readPatch(file.range+'\\n'+large.map(l=>l.op+l.text+'\\n').join(''));
const plan = desktopMarkup && patchPlan(packed,true);
({
  diff:()=>codeView(file),
  coldDiff:()=>codeView({...file,lines:large.slice()}),
  ...(desktopMarkup ? {
    splitMarkup:()=>codeView({lines:packed,range:file.range}),
    scrollMarkup:i=>{
      const start = 444 + (i*71)%2200;
      const window = {...plan,split:true,wrapped:false,virtual:true,start,end:start+12};
      return sliceRows(window,0)+sliceRows(window,1);
    },
  } : {}),
  graph:()=>historyBody(),
  coldGraph:()=>{commits=sample.map(c=>({...c}));return historyBody()},
  search:(i)=>{ui.query='viewport '+i%10;return historyBody()},
  uniqueSearch:(i)=>{ui.query='viewport '+(100+i);return historyBody()},
})
`,
  {
    window: { innerWidth: 1440 }, innerWidth: 1440, innerHeight: 900, console,
    desktopMarkup: native,
    ...(native ? {graphConnection:{}, Highlight:class {}, StaticRange:class {}, CSS:{highlights:new Map()}} : {}),
  },
);
const meter = process.argv[3];
const energy = () => BigInt(execFileSync(resolve(meter), { encoding: 'utf8' }).trim());
function measure(fn) {
  const sample = fn(0);
  for (let i = 0; i < 3; i++) fn(i);
  const times = [],
    cpu = [],
    iterations = meter ? 40 : 15;
  const before = meter ? energy() : 0n;
  for (let i = 0; i < iterations; i++) {
    const start = performance.now(),
      u = process.cpuUsage();
    const html = fn(i);
    if (!html) throw Error('empty');
    const usage = process.cpuUsage(u);
    cpu.push((usage.user + usage.system) / 1000);
    times.push(performance.now() - start);
  }
  const used = meter ? Number(energy() - before) : 0;
  if (meter && used <= 0) throw Error('No process energy counter available');
  const median = (a) => +a.sort((a, b) => a - b)[Math.floor(a.length / 2)].toFixed(3);
  return {
    ...(meter ? { mJperAction: +(used / iterations / 1e6).toFixed(4) } : {}),
    wallMs: median(times),
    cpuMs: median(cpu),
    bytes: Buffer.byteLength(sample),
    [native ? 'blocks' : 'rows']: (sample.match(/data-row=|<li class="entry/g) || []).length,
  };
}
console.log(
  JSON.stringify(Object.fromEntries(Object.entries(api).map(([k, v]) => [k, measure(v)])), null, 2),
);
