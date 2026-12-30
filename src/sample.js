// Sample commits store file snapshots, so changing the comparison range changes the actual diff.
const people = [
  ['林一帆', 'LY', 'blue'], ['陈思远', 'CY', 'purple'],
  ['周小北', 'ZB', 'green'], ['Alex Wu', 'AW', 'amber']
];
const feature = 'feature/search', production = 'main', dev = 'develop';
const queryFile = 'src/utils/search.ts', panelFile = 'src/components/SearchBar.vue';
const oldSearch = `import type { SearchItem } from '@/types/search'

export function filterItems(items: SearchItem[], query: string) {
  const keyword = query.toLowerCase()
  return items.filter(item => item.title.toLowerCase().includes(keyword))
}`;
const searchCode = `import type { SearchItem } from '@/types/search'

export function filterItems(items: SearchItem[], query: string) {
  const keywords = query.trim().toLowerCase().split(/\\s+/)
  return items.filter(item => {
    const title = item.title.toLowerCase()
    return keywords.every(word => title.includes(word))
  })
}`;
const panel = `<template>
  <section class="search-bar">
    <input v-model="query" placeholder="搜索项目" />
    <ResultList :items="results" />
  </section>
</template>`;
const withHighlight = panel.replace(':items="results"', ':items="results" :highlight="query"');
const testCode = `import { filterItems } from '@/utils/search'

it('matches keywords in any order', () => {
  const items = [{ title: 'DeepSeek Harness' }]
  expect(filterItems(items, 'harness deep')).toEqual(items)
  expect(filterItems(items, 'deep git')).toEqual([])
})`;
const authFile = 'src/api/session.ts', tableFile = 'src/components/DataTable.vue';
const exportFile = 'src/utils/export.ts', styleFile = 'src/styles/search.css';
const initial = {
  [authFile]: 'export const isActive = (expires: number) => expires > Date.now()',
  [tableFile]: '<Table :rows="rows" />',
  'package.json': '{\n  "name": "orbit-web",\n  "version": "2.3.0"\n}',
  'src/router/index.ts': "export const routes = ['/', '/projects']"
};
function makeHistory(){
  // Sorted child before parent. Last fields are the graph lane, parents by row, then new file versions.
  const seed = [
    ['a8f3c21','feat(search): 支持多关键词匹配与高亮显示',0,'12 分钟前',0,[1],{
      [queryFile]:searchCode, [panelFile]:withHighlight, 'tests/search.test.ts':testCode}],
    ['e7b2d90','perf(search): 添加防抖，减少重复请求',0,'38 分钟前',0,[6],{
      'src/hooks/useSearch.ts':"import { debounce } from '@/utils/timing'\n\nexport const search = debounce(fetchResults, 250)"}],
    ['7c4e9b2',"Merge branch 'feature/export' into develop",1,'1 小时前',1,[4,3],{}],
    ['b5d8a61','feat(export): 支持导出 CSV 文件',2,'2 小时前',2,[5],{
      [exportFile]:"export function toCSV(rows: string[][]) {\n  return rows.map(row => row.join(',')).join('\\n')\n}"}],
    ['3f1a8e7','fix(table): 修复分页切换时的滚动位置',1,'3 小时前',1,[7],{
      [tableFile]:'<Table :rows="rows" @page-change="scrollToTop" />'}],
    ['92c6bf3','refactor: 提取通用文件下载方法',2,'4 小时前',2,[7],{
      [exportFile]:"export function toCSV(rows: string[][]) {\n  return rows.join('\\n')\n}"}],
    ['d44bc76','feat(search): 新增全局搜索组件',0,'昨天 18:42',0,[7],{
      [queryFile]:oldSearch,[panelFile]:panel,'src/hooks/useSearch.ts':"export const search = fetchResults",
      [styleFile]:'.search-bar {\n  padding: 8px 12px;\n  border-radius: 6px;\n}'}],
    ['4be97f2',"Merge branch 'main' into develop",1,'昨天 17:20',1,[9,8],{}],
    ['cf802ab','release: 发布 v2.4.0',3,'昨天 16:05',3,[11,10],{
      'package.json':initial['package.json'].replace('2.3.0','2.4.0')}],
    ['ab61df5','chore: 更新项目依赖与构建配置',1,'昨天 14:21',1,[12],{
      'vite.config.ts':"export default { build: { sourcemap: true } }"}],
    ['60de723','fix(auth): 修复登录状态过期判断',3,'昨天 11:33',4,[11],{
      [authFile]:"export const isActive = (expires: number) => expires * 1000 > Date.now()"}],
    ['bea54c7','docs: 补充部署说明',3,'12 月 27 日',3,[13],{'README.md':'# Orbit Web\n\n运行 npm run build 构建发布目录。'}],
    ['5389a1d','feat(router): 添加项目设置入口',2,'12 月 27 日',1,[13],{'src/router/index.ts':"export const routes = ['/', '/projects', '/settings']"}],
    ['ab9176c','release: 发布 v2.3.0',1,'12 月 26 日',3,[14],{'package.json':initial['package.json']}],
    ['ce3fb87','fix(ui): 修复深色主题下的边框颜色',0,'12 月 25 日',3,[16,15],{'src/styles/tokens.css':':root {\n  --border: #e4e8ee;\n}'}],
    ['8e28a5c','feat(ui): 新增深色主题变量',0,'12 月 25 日',2,[16],{'src/styles/tokens.css':':root {\n  --border: #dae2f1;\n}'}],
    ['d9d73ea','chore: 初始化项目',1,'12 月 20 日',3,[],{...initial,'package.json':initial['package.json'].replace('2.3.0','2.2.0')}]
  ];
  const commits=[];
  for(let i=seed.length-1;i>=0;i--){
    const [id,msg,who,when,lane,parents,patch]=seed[i];
    const files={...commits[parents[0]]?.files};
    if(parents[1]!=null){
      const other=commits[parents[1]];
      const base=[...commits[parents[0]].history].find(n=>other.history.has(n));
      Object.assign(files, differencePatch(commits[base]?.files || {},other.files));
    }
    commits[i]={id,msg,who,when,lane,parents:parents.map(n=>seed[n][0]),history:new Set([i,...parents.flatMap(n=>[...commits[n].history])]),files:{...files,...patch}};

  }
  return commits;
}
function differencePatch(a,b){
  return Object.fromEntries(Object.entries(b).filter(([path,value])=>a[path]!==value));
}
let serial=0;
const freshId=()=> (0xf05021a+serial++).toString(16);
const changes=[
  {path:'src/hooks/useSearch.ts',after:"import { debounce } from '@/utils/timing'\n\nexport const search = debounce(fetchResults, 180)",staged:true},
  {path:'tests/search.empty.test.ts',after:`import { filterItems } from '@/utils/search'

it('shows all items for an empty query', () => {
  const items = [{ title: 'Orbit' }]
  expect(filterItems(items, '')).toEqual(items)
})`,staged:true},
  {path:queryFile,after:searchCode.replace("  const keywords", "  if (!query.trim()) return items\n\n  const keywords").replace('title = item.title','title = item.title.trim()')},
  {path:panelFile,after:withHighlight.replace('搜索项目','搜索项目或文件').replace('<ResultList','<RecentSearches v-if="!query" />\n    <ResultList v-else')},
  {path:styleFile,after:'.search-bar {\n  padding: 10px 16px;\n  border-radius: 8px;\n}\n\n.search-bar mark {\n  color: var(--primary);\n}'},
  {path:'src/components/RecentSearches.vue',untracked:true,after:'<template>\n  <aside v-if="history.length">\n    <h3>最近搜索</h3>\n    <button v-for="term in history" :key="term">{{ term }}</button>\n  </aside>\n</template>'}
];
const findCommit=id=>commits.find(c=>c.id===id);
const current=()=>findCommit(branches[branch]);
let commits=makeHistory(), branch=feature;
let branches={[feature]:commits[0].id,develop:commits[2].id,main:commits[8].id,
  'feature/export':commits[3].id,'hotfix/auth':commits[10].id};
let remote={develop:commits[4].id,main:commits[8].id,[feature]:commits[6].id};
let tags={'v2.4.0':commits[8].id,'v2.3.0':commits[13].id};
let work=changes.map(f=>({...f,before:current().files[f.path]}));
let stashes=[
  {msg:'限制搜索结果数量',base:branch,when:'昨天 19:06',files:[
    {path:'src/utils/limitResults.ts',after:"export function limitResults(items: string[]) {\n  return items.slice(0, 20)\n}"},
    {path:'tests/limitResults.test.ts',after:"it('limits results to 20 items', () => {\n  expect(limitResults(items)).toHaveLength(20)\n})"}]},
  {msg:'调整侧边栏折叠动画',base:dev,when:'12 月 26 日',files:[
    {path:'src/styles/sidebar.css',before:'.sidebar {\n  width: 240px;\n}',after:'.sidebar {\n  width: 220px;\n  transition: width 160ms ease;\n}'}]}
];
const colors=['blue','green','purple','amber','pink'];
function ancestry(id,set=new Set()){
  const c=findCommit(id);
  if(c&&!set.has(id)){set.add(id); c.parents.forEach(p=>ancestry(p,set))}
  return set;
}
function ahead(name=branch){
  if(!remote[name])return 0;
  const upstream=ancestry(remote[name]);
  return [...ancestry(branches[name])].filter(id=>!upstream.has(id)).length;
}
// Tiny LCS for the demo text files only. Production diffs would come from Git.
function diffLines({before,after}){
  const a=before?.split('\n')||[], b=after?.split('\n')||[];
  const m=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let x=a.length-1;x>=0;x--)for(let y=b.length-1;y>=0;y--)
    m[x][y]=a[x]===b[y]?m[x+1][y+1]+1:Math.max(m[x+1][y],m[x][y+1]);
  const lines=[];
  let x=0,y=0;
  while(x<a.length||y<b.length){
    if(x<a.length&&a[x]===b[y])lines.push({a:x+1,b:++y,text:a[x++],op:' '});
    else if(x<a.length&&(y===b.length||m[x+1][y]>=m[x][y+1]))lines.push({a:x+1,text:a[x++],op:'-'});
    else lines.push({b:y+1,text:b[y++],op:'+'});
  }
  return lines;
}
function changedFiles(from,to){
  const a=findCommit(from)?.files||{},b=findCommit(to)?.files||{};
  return [...new Set([...Object.keys(a),...Object.keys(b)])].filter(path=>a[path]!==b[path]).map(path=>({path,before:a[path],after:b[path]}));
}
function counts(files){
  const lines=files.flatMap(diffLines);
  return [lines.filter(l=>l.op==='+').length,lines.filter(l=>l.op==='-').length];
}

const repoName='orbit-web',dialogCaption=()=>'仅演示 · 不执行 Git';
function footer(){
 return `<footer><span class="demo"><span class="led"></span>示例仓库</span><span class="vline"></span><span class="host">DeepSeek Harness</span>
 <span class="spacer"></span><span class="statusText">${ui.page==='graph'?visibleHistory().length+' 条提交':ui.page==='work'?work.length+' 个更改':stashes.length+' 条储藏'}</span><span class="vline"></span><span class="statusText">更新于${ui.last}</span>${btn('reset',icon('RotateCcw',13)+'重置演示','reset')}</footer>`;
}
