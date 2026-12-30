const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const h=s=>typeof s==='string'&&!/[&<>"']/.test(s)?s:escapeHTML(s);
const short=id=>id?.slice(0,8)||'';
const fileKey=f=>real?f.key:f.path;
const icon=(name,size=16)=>`<svg aria-hidden="true" class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const btn=(act,body,cls='',label='',extra='')=>`<button type="button" class="${cls}" data-do="${h(act)}" ${label?`aria-label="${h(label)}" data-tip="${h(label)}"`:''} ${extra}>${body}</button>`;
const ib=(act,name,label,cls='')=>btn(act,icon(name),`ico ${cls}`,label);
const tiny=n=>`<span class="count">${n}</span>`;
const mark=`<svg aria-hidden="true" viewBox="0 0 32 32" width="31" height="31" class="logo"><rect width="32" height="32" rx="9" fill="#3469f6"/><g stroke="white" stroke-width="2.1" fill="none"><path d="M10.5 10v12m0-2c0-6 11-3.5 11-9"/><circle cx="10.5" cy="8.5" r="2.5"/><circle cx="10.5" cy="23.5" r="2.5"/><circle cx="21.5" cy="9" r="2.5"/></g></svg>`;
const names={graph:'提交图谱',work:'工作区',stash:'储藏'};
const ui={page:'graph',live:false,selection:current().id,base:null,path:queryFile,query:'',ref:'',author:'',shown:true,
  stash:0,expanded:false,side:false,drawer:false,split:false,tree:false,smallDetail:false,focusCode:false,
  closed:new Set(),last:'刚刚',draft:'',rowHeight:38};
const compact=()=>window.innerWidth<=760;
function tagColor(id){return colors[findCommit(id)?.lane%colors.length]||'blue'}
function header(){
 return `<header>
    <div class="brand"><h1>${btn('sidebar',mark+'<span>Git Graph</span>','brandHome','Git Graph · 显示或隐藏导航')}</h1>${ib('sidebar','PanelLeft','切换侧栏')}</div>
    <div class="toolbar">
      <div class="travel">${ib('previous','ArrowLeft','返回上一处')}${ib('next','ArrowRight','前进')}</div>
      ${btn('repo',icon('FolderGit2',18)+'<span class="truncate">'+h(repoName)+'</span>'+icon('ChevronDown',14),'repo')}
      <span class="vline"></span>
      ${btn('switch',icon('GitBranch')+`<span class="truncate">${h(branch)}</span>`+icon('ChevronDown',14),'branchPicker')}
      ${remote[branch]?`<span class="tracking">${icon('ArrowUp',13)}${ahead()} ${icon('ArrowDown',13)}${real?snapshot.behind:0}</span>`:''}
      <span class="spacer"></span>
      <div class="sync">
        ${btn('fetch',icon('CloudDownload',17)+'获取')}${btn('pull',icon('ArrowDown',17)+'拉取')}${btn('push',icon('ArrowUp',17)+'推送')}
      </div>
      ${btn('flow',icon('Workflow',17)+'Git Flow'+icon('ChevronDown',14),'primary flow')}
      <span class="vline end"></span>
      ${ib('refresh','RefreshCw','刷新视图','refresh')}${ib('more','Ellipsis','更多操作','more')}
    </div>
  </header>`;
}
const navItem=(key,name,n)=>btn('page:'+key,icon(name,17)+names[key]+(key==='stash'?'<span class="en">Stash</span>':'')+'<span class="spacer"></span>'+(n!=null?tiny(n):''),'navItem '+(ui.page===key?'active':''),'',ui.page===key?'aria-current="page"':'');
function group(key,title,content,more=''){
 const open=!ui.closed.has(key);
 return `<section class="group"><div class="groupTop"><h2>${btn('fold:'+key,icon(open?'ChevronDown':'ChevronRight',14)+title,'','',`aria-expanded="${open}"`)}</h2>${more}</div>${open?content:''}</section>`;
}
function slimNav(){
 if(innerWidth>1020)return '';
 return `<nav class="slimNav" aria-label="快速切换">
  ${[['graph','GitGraph','图谱'],['work','FileDiff','工作区',work.length],['stash','Archive','Stash',stashes.length]].map(([page,glyph,label,count])=>
    btn('page:'+page,icon(glyph,15)+label+(count!=null?tiny(count):''),ui.page===page?'active':'','',ui.page===page?'aria-current="page"':'')).join('')}
 </nav>`;
}
function sideNav(){
 if(innerWidth<=1020?!ui.drawer:ui.side)return '';
 const refs=(list,prefix='',ico='GitBranch')=>Object.entries(list).map(([key,id])=>{
   const full=prefix+key,head=key===branch&&!prefix;
   return `<div class="ref ${head?'head':''} ${ui.ref===full?'chosen':''}">
    ${btn('filter:'+full,`<span class="tint ${prefix==='tag/'?'amber':tagColor(id)}">${icon(ico,15)}</span><span class="truncate">${h(prefix==='origin/'?full:key)}</span>${head?icon('Check',15):''}`,'refName','',`aria-pressed="${ui.ref===full}"`)}
    ${ib('refMenu:'+full,'Ellipsis',key+' 的操作','refmore')}
    </div>`}).join('');
 return `<aside class="sidebar" aria-label="仓库导航">
  <div class="leftScroll"><nav aria-label="主要功能">${navItem('graph','GitGraph')}${navItem('work','FileDiff',work.length)}${navItem('stash','Archive',stashes.length)}</nav>
  ${group('local','本地分支',ui.closed.has('local')?'':refs(branches),ib('new','Plus','新建分支'))}
  ${group('remote','远程分支',ui.closed.has('remote')?'':refs(remote,'origin/','Cloud'))}
  ${group('tags','标签',ui.closed.has('tags')?'':refs(tags,'tag/','Tag'),ib('tag','Plus','新建标签'))}</div>
  <div class="sidebarBottom">${btn('settings',icon('Settings',17)+'偏好设置')}${ib('theme',document.documentElement.dataset.theme==='dark'?'Sun':'Moon','切换明暗主题')}</div>
 </aside>`;
}
function tools(){
 const refName=ui.ref.replace(/^tag\//,'');
 return `<search>
   ${btn('refs',icon('GitBranch')+`<span class="truncate">${h(refName||'全部分支')}</span>`+icon('ChevronDown',14),'outline refs '+(ui.ref?'on':''))}
   ${btn('authors',icon('UserRound')+(ui.author===''?'全部作者':h(people[ui.author]?.[0]))+icon('ChevronDown',14),'outline authors '+(ui.author!==''?'on':''))}
   ${ib('home','LocateFixed','定位 HEAD','locate')}
   <span class="spacer"></span>
   <label class="searchbox">${icon('Search',16)}<input id="query" type="search" placeholder="搜索提交、作者或哈希" aria-label="搜索提交、作者或哈希" value="${h(ui.query)}"></label>
   ${ib('compare','GitPullRequest','比较两次提交','outline compare')}
 </search>`;
}
function refId(ref){return ref.startsWith('tag/')?tags[ref.slice(4)]:ref.startsWith('origin/')?remote[ref.slice(7)]:branches[ref]}
function labels(c){
 if(real)return refLabels.get(c.id)||[];
 const tagsHere=Object.keys(tags).filter(n=>tags[n]===c.id);
 const locals=Object.keys(branches).filter(n=>branches[n]===c.id).sort(a=>a===branch?-1:1);
 const remotes=Object.keys(remote).filter(n=>remote[n]===c.id&&!locals.includes(n)).map(n=>'origin/'+n);
 return [...locals,...remotes,...tagsHere].map(n=>({label:n,icon:tagsHere.includes(n)?'Tag':n.startsWith('origin/')?'Cloud':'GitBranch',cls:tagsHere.includes(n)?'amber':tagColor(c.id)}));
}
// An immutable snapshot owns the search index. The demo has mutable labels.
let indexedHistory,searchTerms;
const filters=new Map();
function resetIndex(){
 indexedHistory=searchTerms=null;
 filters.clear();
}
function visibleHistory(){
 const q=ui.query.toLowerCase().trim();
 if(!ui.ref&&!ui.author&&!q){if(indexedHistory)resetIndex();return commits}
 const {ref,author}=ui;
 if(real&&indexedHistory!==commits){resetIndex();indexedHistory=commits}
 const key=JSON.stringify([ref,author,q]);
 if(real&&filters.has(key))return filters.get(key);
 const ids=ref?ancestry(refId(ref)):null;
 if(q&&(!real||!searchTerms)){
   const authors=people.map(p=>p[0].toLowerCase());
   searchTerms=commits.map(c=>{
     let text=c.msg+' '+c.when+' '+authors[c.who];
     for(const label of labels(c))text+=' '+label.label;
     return text.toLowerCase();
   });
 }
 // A phrase spanning the hash and subject must end the hash exactly at
 // its first space. Avoid concatenating every hash and search string per key.
 const space=q.indexOf(' '),suffix=space>0?q.slice(0,space):'',subject=space>0?q.slice(space+1):'';
 const hash=space<0&&!!q;
 const results=[];
 for(let i=0;i<commits.length;i++){
   const c=commits[i];
   if(ids&&!ids.has(c.id)||author&&c.who!=author)continue;
   if(!q||searchTerms[i].includes(q)||(hash?c.id.includes(q):c.id.endsWith(suffix)&&searchTerms[i].startsWith(subject)))results.push(c);
 }
 if(real){
   const chosen=results.length===commits.length?commits:results;
   filters.set(key,chosen);
   let total=0;
   for(const list of filters.values())if(list!==commits)total+=list.length;
   while(filters.size>1&&(filters.size>12||total>2*commits.length)){
     const [oldest,list]=filters.entries().next().value;
     if(list!==commits)total-=list.length;
     filters.delete(oldest);
   }
   return chosen;
 }
 return results;
}
function avatar(who){
 const person=people[who];
 if(person.html)return person.html;
 const [name,abbr,color]=person;
 return person.html=`<span class="author"><span aria-hidden="true" class="avatar ${color}">${h(abbr)}</span>${h(name)}</span>`;
}
// Store long edges separately. A merge can start and end outside the visible window.
let graphWindow;
const graphPlans=new WeakMap();
function planGraph(list,showWork){
 const step=ui.rowHeight;
 const cached=real&&graphPlans.get(list);
 if(cached)return {...cached,step,showWork};
 const laneSet=new Set();
 // A filtered history shares the snapshot's ID map. Only ordinals change.
 const ranks=real&&list!==commits?new Uint16Array(commits.length):null;
 const positions=real?{
   get(id){const ordinal=findCommit(id)?.ordinal;return ranks?(ranks[ordinal]?ranks[ordinal]-1:undefined):ordinal},
   has(id){return this.get(id)!==undefined}
 }:new Map();
 for(let i=0;i<list.length;i++){
   const c=list[i];
   if(ranks)ranks[c.ordinal]=i+1;
   else if(!real)positions.set(c.id,i);
   laneSet.add(c.lane);
 }
 const lanes=[...laneSet].sort((a,b)=>a-b);
 const dx=real?Math.min(18,74/Math.max(1,lanes.length-1)):18;
 const xs=new Map(lanes.map((lane,i)=>[lane,24+i*dx]));
 const bridges=[];
 list.forEach((c,i)=>{
   c.parents.forEach((id,k)=>{
     const j=positions.get(id);
     if(j!==undefined&&(j<i-1||j>i+1))bridges.push({i,j,k});
   });
 });
 const geometry={list,positions,xs,bridges};
 if(real)graphPlans.set(list,geometry);
 return {...geometry,step,showWork};
}
function graphSvg({list,step,positions,xs,bridges,showWork},start,end){
 const x=c=>xs.get(c.lane),y=i=>step*(i+.5);
 let lines='',nodes='',stroke='',segments='';
 if(real&&showWork&&positions.has(current().id)){
   const tip=y(positions.get(current().id))-10;
   lines+=`<path d="M24 0V${tip}" stroke="var(--soft)" stroke-dasharray="4 3" stroke-width="1.8"/>`;
 }
 // Consecutive edges of one colour can share a path. Flush on a colour
 // change to preserve the paint order at merges and crossing branches.
 function flush(){
   if(segments)lines+=`<path d="${segments}" class="${stroke}" stroke="var(--line)" fill="none" stroke-width="2.25"/>`;
   segments='';
 }
 function edge(i,j,k){
   const c=list[i],parent=list[j],a=x(c),b=y(i),d=x(parent),e=y(j);
   const near=k||real?b+step:e;
   const p=a===d?`M${a} ${b}V${e}`:`M${a} ${b}V${near-step} C${a} ${near-step*.42} ${d} ${near-step*.58} ${d} ${near}V${e}`;
   const color=tagColor(k?parent.id:c.id);
   if(color!==stroke){flush();stroke=color}
   segments+=p;
 }
 for(const {i,j,k} of bridges)if(Math.min(i,j)<end&&Math.max(i,j)>=start)edge(i,j,k);
 for(let i=Math.max(0,start-1);i<Math.min(list.length,end+1);i++){
   const c=list[i];
   c.parents.forEach((id,k)=>{
     const j=positions.get(id);
     if(Math.abs(j-i)===1)edge(i,j,k);
   });
   if(i<start||i>=end)continue;
   const a=x(c),b=y(i),head=c.id===current().id,merge=c.parents.length>1;
   const point=`<circle class="${tagColor(c.id)}" cx="${a}" cy="${b}"`;
   if(head)nodes+=point+' r="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1.8"/>';
   nodes+=point+` r="${merge?4.3:5.5}" stroke="${merge?'var(--line)':'var(--paper)'}" stroke-width="${merge?2.5:1.5}" fill="${merge?'var(--paper)':'var(--line)'}"/>`;
 }
 flush();
 const height=(end-start)*step;
 return `<svg class="dag" width="112" height="${height}" viewBox="0 ${start*step} 112 ${height}" aria-hidden="true">${lines+nodes}</svg>`;
}
// Share static controls and per-author labels, never a second copy of the visible HTML.
const moreGlyph=icon('Ellipsis');
function graphRows(g,start,end){
 const {list,step}=g;
 g.start=start;g.end=end;
 return `<div class="graphSlice" style="top:${start*step}px"><ol start="${start+1}">${list.slice(start,end).map(c=>{
   const selected=ui.shown&&!ui.live&&ui.selection===c.id;
   const refs=labels(c),message=h(c.msg),when=h(c.when),hash=h(short(c.id));
   const badges=refs.map(r=>`<span class="badge ${r.cls}" ${real?`data-ref="${h(r.ref)}" data-tip="${h(r.ref)} · 分支或标签操作"`:''}>${icon(r.icon,12)}${h(r.label)}</span>`).join('');
   return `<li class="entry ${selected?'selected':''} ${ui.base===c.id?'base':''}">
    ${btn('select:'+c.id,`<span aria-hidden="true" class="rowText"><span class="msg">${badges}<span class="truncate">${message}</span></span>${avatar(c.who)}<span class="when">${when}</span><span class="sha">${hash}</span></span>`,'row','',`aria-pressed="${selected}" aria-label="${current().id===c.id?'当前 HEAD，':''}父提交 ${h(c.parents.join('、')||'无')} ${refs.length?h(refs.map(r=>r.label).join(' '))+' ':''}${message} ${h(people[c.who][0])} ${when} ${hash}"`)}
    ${btn('context:'+c.id,moreGlyph,'ico rowmore','提交 '+c.id+' 的操作')}
   </li>`;
 }).join('')}</ol>${graphSvg(g,start,end)}</div>`;
}
function bindHistory(){
 const log=$('#log'),box=log?.querySelector('.historyList'),g=graphWindow;
 if(!box||!g||(!g.start&&g.list.length===g.end))return;
 const {step,list}=g;
 const offset=log.querySelector('.pending')?step:0;
 const draw=()=>{
   const first=Math.max(0,Math.floor((log.scrollTop-offset)/step));
   const last=Math.min(list.length,Math.ceil((log.scrollTop+log.clientHeight-offset)/step));
   if((!g.start||g.start+3<=first)&&(g.end===list.length||last+2<=g.end))return;
   writeHTML(box,graphRows(g,Math.max(0,first-9),Math.min(list.length,last+9)));
 };
 log.onscroll=draw;
 log.reframe=()=>{draw();log.updateRail?.()};
 draw();
}
// Reattach only the live graph slice while changing details. The previous
// snapshot, geometry or filter must never donate rows to a different list.
function markSelection(box){
 for(const row of box.querySelectorAll('.entry.selected,.entry.base')){
   row.classList.remove('selected','base');
   row.querySelector('.row').setAttribute('aria-pressed','false');
 }
 const button=id=>box.querySelector('[data-do="select:'+CSS.escape(id)+'"]');
 if(ui.base)button(ui.base)?.parentElement.classList.add('base');
 if(ui.shown&&!ui.live&&ui.selection){
   const selected=button(ui.selection);
   selected?.parentElement.classList.add('selected');
   selected?.setAttribute('aria-pressed','true');
 }
}
function reuseGraph(box){
 markSelection(box);
 $('.historyList').replaceWith(box);
}
function historyBody(previous){
 graphWindow=null;
 const list=visibleHistory();
 if(real&&!commits.length)return empty('GitGraph','还没有提交，先在工作区暂存文件并提交。',btn('page:work','打开工作区','outline'));
 if(!list.length)return empty('Search','没有符合条件的提交',btn('home','清除筛选','outline')+(real?loadOlder():''));
 const showWork=work.length&&(real?!ui.ref||ui.ref===branch:list[0].id===current().id)&&!ui.query&&!ui.author;
 const pending=showWork?btn('working',`<span class="wipLine">${icon('CircleDotDashed',16)}</span><span class="msg">未提交的更改 ${tiny(work.length)}${stats(work)}<small class="truncate">已暂存 ${work.filter(f=>f.staged).length} 个文件</small></span><span class="wipOpen">查看更改 ${icon('ChevronRight',13)}</span>`,'row pending '+(ui.live?'live':'')):'';
 if(previous?.model?.list===list&&previous.model.step===ui.rowHeight&&previous.model.showWork===showWork){
   previous.box=$('.historyList');
   if(previous.box){
     graphWindow=previous.model;
     return pending+'<div class="historyList"></div>'+loadOlder();
   }
 }
 graphWindow=planGraph(list,showWork);
 // Start near the true row count. bindHistory corrects custom splitter positions.
 const panel=ui.shown&&!compact()?Math.min(520,Math.max(265,innerHeight*.35)):0;
 // Initial viewport excludes the header, filters, columns and footer.
 // Count the worktree as one full row. Scrolling expands the buffer.
 const visible=Math.ceil((innerHeight-180-panel)/ui.rowHeight)-(showWork?1:0);
 const end=Math.min(list.length,Math.max(6,visible+2));
 return pending+`<div class="historyList" style="height:${list.length*ui.rowHeight}px">${graphRows(graphWindow,0,end)}</div>`+(real?loadOlder():'');
}
function history(previous){
 if(ui.focusCode||ui.expanded||(compact()&&ui.shown&&ui.smallDetail)){graphWindow=null;return ''}
 return `<section class="history" aria-label="提交图谱">${tools()}<div class="columns"><span>图谱</span><span>提交信息</span><span>作者</span><span>提交时间</span><span>哈希</span></div>
  <div class="scroller" id="log">${historyBody(previous)}</div></section>`;
}
const empty=(glyph,msg,action='')=>`<div class="empty">${icon(glyph,28)}<p>${h(msg)}</p>${action}</div>`;
const stats=files=>{if(real&&files.some(f=>f.untracked&&f.plus==null))return '';const [p,m]=counts(files);return `<span class="stat"><b>+${p}</b><i>−${m}</i></span>`};
function fileIcon(path){
 const ext=path.split('.').pop();
 if(ext==='ts')return '<span class="ts" aria-hidden="true">TS</span>';
 if(ext==='vue')return '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path fill="#39b682" d="M0 2h3l5 8 5-8h3L8 16z"/><path fill="#31495b" d="M3 2h3l2 3 2-3h3l-5 9z"/></svg>';
 return `<span class="tint ${ext==='css'?'purple':'amber'}">${icon(ext==='css'?'Hash':'FileCode2',16)}</span>`;
}
const baseName=path=>path.split('/').pop(), fileFolder=path=>path.includes('/')?path.slice(0,path.lastIndexOf('/')):'';
// Each group shares the file pane's existing native scroller. Directory headings occupy one row.
let fileWindows=[],fileObserver;
function fileRow(f,edit){
 if(typeof f==='string')return `<div class="dir">${icon('FolderOpen',15)}${h(f)}</div>`;
 const dir=fileFolder(f.path),status=real?(f.conflict?'!':f.status):f.untracked&&!f.staged?'U':f.before==null?'A':f.after==null?'D':'M';
 const key=fileKey(f),picked=ui.path===key;
 return `<div class="file ${picked?'picked':''} ${ui.tree?'nested':''}">
    ${btn('file:'+key,fileIcon(f.path)+`<span class="filename">${h(baseName(f.path))}</span>`+(!ui.tree?`<small class="truncate">${h(dir)}</small>`:'')+`<span class="letter ${status}">${status}</span>`,'fileBtn','',`aria-pressed="${picked}"`)}
    ${edit?ib('stage:'+(real?f.workIndex:work.indexOf(f)),f.staged?'Minus':'Plus',(f.conflict?'标记已解决 ':f.staged?'取消暂存 ':'暂存 ')+baseName(f.path)):''}
  </div>`;
}
function fileSlice(model,start,end){
 const {items,edit}=model;
 model.start=start;model.end=end;
 let html='';
 for(let i=start;i<end;i++)html+=fileRow(items[i],edit);
 return html;
}
function fileList(files,edit=false){
 if(ui.focusCode)return '';
 let items=files;
 if(ui.tree){
   items=[];
   let last='';
   for(const file of [...files].sort((a,b)=>a.path.localeCompare(b.path))){
     const dir=fileFolder(file.path);
     if(dir!==last&&dir)items.push(dir);
     items.push(file);
     last=dir;
   }
 }
 const model={items,edit};
 if(items.length<=64)return fileSlice(model,0,items.length);
 const index=fileWindows.push(model)-1;
 // Materialize the actual scroll range on bind. No throwaway first screen when restoring a deep selection.
 return '<div class="fileWindow" data-window="'+index+'" style="--items:'+items.length+'"><div></div></div>';
}
function bindFiles(){
 fileObserver?.disconnect();
 fileObserver=null;
 const pane=$('.fileScroll');
 if(!fileWindows.length||!pane)return;
 const boxes=[...pane.querySelectorAll('.fileWindow')].map(box=>[box,fileWindows[+box.dataset.window]]);
 const draw=()=>{
   const top=pane.scrollTop,height=pane.clientHeight;
   if(!height)return;
   for(const [box,model] of boxes){
     const count=model.items.length;
     const step=box.offsetHeight/count;
     if(!step)continue;
     const from=top-box.offsetTop;
     const first=Math.max(0,Math.min(count,Math.floor(from/step)));
     const last=Math.min(count,Math.max(0,Math.ceil((from+height)/step)));
     const outside=first===count||last===0;
     if(outside&&model.end===0)continue;
     if(!outside&&model.end>0&&(!model.start||first>=model.start+3)&&(model.end===count||last<=model.end-3))continue;
     const start=outside?0:Math.max(first-10,0);
     const end=outside?0:Math.min(last+10,count);
     const slice=box.firstElementChild;
     slice.style.top=start*step+'px';
     writeHTML(slice,fileSlice(model,start,end));
   }
 };
 pane.onscroll=draw;
 fileObserver=new ResizeObserver(draw);fileObserver.observe(pane);
 draw();
}
const syntaxTokens=/(\/\/[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:import|from|type|return|const|let|export|function|new|if|true|false)\b|\b(?:string|number|SearchItem)\b|\b\w+(?=\()|\b\d+\b)/g;
const tokenClass=t=>/^\/\//.test(t)?'comment':/^['"]/.test(t)?'str':/^(string|number|SearchItem|\d+)$/.test(t)?'type':/^(import|from|type|return|const|let|export|function|new|if|true|false)$/.test(t)?'kw':'fn';
const nativeSyntax=typeof graphConnection!=='undefined' && typeof Highlight==='function' &&
 typeof StaticRange==='function' && typeof CSS!=='undefined' && !!CSS.highlights;
function syntax(text){
 if(text.length>2000||nativeSyntax)return h(text);
 return text.split(syntaxTokens).map((t,i)=>i%2?`<span class="${tokenClass(t)}">${h(t)}</span>`:h(t)).join('');
}
// Keep a single selectable text node per run. The highlight registry is
// shared by panels in one document. Remove only this viewport's ranges.
function colorViewport(box){
 if(!nativeSyntax)return;
 const ranges=[];
 for(const code of box.querySelectorAll('code')){
   const node=code.firstChild;
   if(!node||node.nodeType!==3||(node.length>2000&&!node.data.includes('\n')))continue;
   syntaxTokens.lastIndex=0;
   let match;
   while((match=syntaxTokens.exec(node.data))){
     const name='dshgg-'+tokenClass(match[0]);
     let group=CSS.highlights.get(name);
     if(!group){group=new Highlight();CSS.highlights.set(name,group)}
     const range=new StaticRange({startContainer:node,endContainer:node,startOffset:match.index,endOffset:syntaxTokens.lastIndex});
     group.add(range);
     ranges.push([name,group,range]);
   }
 }
 return ()=>{
   for(const [name,group,range] of ranges){
     group.delete(range);
     if(!group.size&&CSS.highlights.get(name)===group)CSS.highlights.delete(name);
   }
 };
}
const editing=()=>ui.live||ui.page==='work';
let displayedFile;
function diffPanel(f){
 if(compact()&&!ui.focusCode)return '';
 displayedFile=f;
 if(real&&f?.lines)keepPatch(f);
 if(!f)return empty('FileDiff','选择一个文件查看差异');
 const c=findCommit(ui.selection);
 const range=editing()?(f.staged?'HEAD → 暂存区':f.untracked?'新文件 → 工作区':'暂存区 → 工作区'):ui.page==='stash'?'stash@{'+ui.stash+'}':(short(ui.base||c?.parents[0])||'空树')+' → '+short(c?.id);
 const extra=editing()?btn('stage:'+work.indexOf(f),icon(f.staged?'Minus':'Plus',14)+(f.conflict?'标记已解决':f.staged?'取消暂存':'暂存文件'),'outline mini'):'';
 return `<section class="diff"><div class="diffTitle">${btn('backfiles',icon('ChevronLeft',15)+'文件','backfiles')}
   ${fileIcon(f.path)}<span class="truncate path">${h(f.path)}</span>${stats([f])}<span class="spacer"></span><span class="range">${h(range)}</span>${extra}
   <span class="toggle">${ib('unified','Rows2','统一视图',!ui.split?'pressed':'')}${ib('split','Columns2','并排视图',ui.split?'pressed':'')}</span>
   ${ib('zoom',ui.focusCode?'Minimize2':'Maximize2',ui.focusCode?'还原布局':'放大差异','zoom')}</div><div class="patchBody">${codeView(f)}</div></section>`;
}
function filePane(files){
 return `<div class="filePane"><div class="fileHeader"><h3>变更文件</h3>${tiny(files.length)}${stats(files)}<span class="spacer"></span>${ib('tree',ui.tree?'List':'ListTree',ui.tree?'列表视图':'树形视图')}</div>
 <div class="fileScroll"${files.pending?' data-pending':''}>${fileList(files)}</div></div>`;
}
function workingDetail(){
 const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;
 const count=work.filter(f=>f.staged).length;
 return `<section class="inspector working"><div class="handle" data-handle></div>
  <div class="detailTitle">${ib('close','ArrowLeft','返回图谱','back')}<strong class="truncate">未提交的更改</strong><span class="liveBranch">${icon('GitBranch',14)}${h(branch)}</span><span class="spacer"></span>
    ${btn('save',icon('Archive',14)+'储藏','outline mini','',!work.length?'disabled':'')}
    ${btn('quickCommit','提交 ('+count+')','primary mini','',!count?'disabled':'')}
    ${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}
  </div>
  ${f?`<div class="detailBody"><div class="filePane edit"><div class="fileScroll">${workBlocks()}</div></div>${diffPanel(f)}</div>`:empty('CircleCheck','工作区干净')}
 </section>`;
}
function detail(){
 if(ui.live)return workingDetail();
 const c=findCommit(ui.selection),base=ui.base||c.parents[0],files=changedFiles(base,c.id);
 const f=files.find(f=>fileKey(f)===ui.path)||files[0];
 if(!files.pending)ui.path=f?fileKey(f):null;
 return `<section class="inspector"><div class="handle" data-handle></div>
  <div class="detailTitle">${ib('close','ArrowLeft','返回提交图谱','back')}
    ${ui.base?`<strong>比较提交</strong>${btn('swap',short(base)+icon('ArrowLeftRight',14)+short(c.id),'outline sha','交换比较方向')}${btn('single','退出比较','plain')}`:
    `<span class="commitIcon">${icon('GitCommitHorizontal',19)}</span><strong class="truncate">${h(c.msg)}</strong>${btn('copy:'+c.id,short(c.id)+icon('Copy',13),'sha copy','复制哈希')}`}
    <span class="spacer"></span>
    ${btn('compare',icon('GitPullRequest',15)+'比较','plain compareDetail')}${ib('context:'+c.id,'Ellipsis','提交操作')}
    <span class="vline"></span>${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}
  </div>
  <div class="compactInfo">${avatar(c.who)}<span>${h(c.when)}</span><span class="spacer"></span><span class="sha">${h(short(c.id))}</span></div>
  ${files.length?`<div class="detailBody">${filePane(files)}${diffPanel(f)}</div>`:empty('FileDiff',files.reason||'两个版本的文件内容一致')}
 </section>`;
}
function workBlocks(){
 const staged=work.filter(f=>f.staged),other=work.filter(f=>!f.staged&&!f.untracked&&!f.conflict),untracked=work.filter(f=>!f.staged&&f.untracked);
 const block=(key,name,files)=>!files.length?'':group(key,name+tiny(files.length),ui.closed.has(key)?'':fileList(files,true),btn('all:'+key,key==='staged'?'全部取消暂存':'全部暂存','link'));
 const conflicts=work.filter(f=>f.conflict);
 return (conflicts.length?group('conflict','冲突'+tiny(conflicts.length),ui.closed.has('conflict')?'':fileList(conflicts,true)):'')+block('staged','已暂存',staged)+block('other','未暂存',other)+block('untracked','未跟踪',untracked);
}
function workView(){
 const staged=work.filter(f=>f.staged);
 const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;
 return `<section class="pageBody"><div class="pageBar"><h2>工作区</h2>${tiny(work.length)}${stats(work)}<span class="spacer"></span>
  ${btn('save',icon('Archive',15)+'储藏更改','outline','',''+(!work.length?'disabled':''))}</div>
  <div class="detailBody"><div class="filePane edit"><div class="fileScroll">
    ${workBlocks()}
    ${work.length?'':empty('CircleCheck','工作区干净')}</div>
    <div class="commitForm"><label for="message">提交信息</label><textarea id="message" placeholder="概括本次改动…">${h(ui.draft)}</textarea>
    <div class="commitLine">${btn('commit',icon('Check',16)+'提交已暂存 ('+staged.length+')','primary','',!staged.length||!ui.draft.trim()?'disabled':'')}${btn('draft',icon('Sparkles',15)+(real?'按文件填写':'填写示例'),'outline','',!staged.length?'disabled':'')}</div></div>
  </div>${diffPanel(f)}</div></section>`;
}
function stashView(){
 const item=stashes[ui.stash],files=real&&item?stashFiles(item):item?.files||[],f=files.find(f=>fileKey(f)===ui.path)||files[0];if(!files.pending)ui.path=f?fileKey(f):null;
 return `<section class="pageBody stashPage"><div class="pageBar"><h2>储藏 Stash</h2>${tiny(stashes.length)}<span class="spacer"></span>${btn('save',icon('Plus')+'新建储藏','primary','',!work.length?'disabled':'')}</div>
 ${!item?empty('Archive','还没有储藏',btn('page:work','查看工作区','outline')):`<div class="stashList">${stashes.map((s,i)=>btn('stash:'+i,`<span class="sha">stash@{${i}}</span><b class="truncate">${h(s.msg)}</b><span class="spacer"></span><span class="sub">${icon('GitBranch',14)}${h(s.base)}</span><small>${h(s.when)}</small>`,'stashRow '+(ui.stash===i?'selected':''))).join('')}</div>
  <div class="stashTools">${btn('apply','应用 Apply','outline')}${btn('pop','弹出 Pop','outline')}${btn('drop','删除 Drop','dangerText')}<span class="spacer"></span></div>
  <div class="detailBody">${filePane(files)}${files.reason?empty('FileDiff',files.reason):diffPanel(f)}</div>`}
  </section>`;
}
let inspectorTimer;
function render(){
 clearTimeout(inspectorTimer);
 if(real){if(!snapshot)return;repairView()}
 displayedFile=null;
 const previous=real&&graphWindow?{model:graphWindow}:null;
 graphWindow=null;fileWindows=[];
 const sidebar=$('.leftScroll')?.scrollTop||0;
 rememberScroll();
 if(ui.page!=='graph'||!work.length)ui.live=false;
 const active=document.activeElement?.dataset?.do;
 const previousPage=root.dataset.page;root.dataset.page=ui.page;
 const cls=[ui.side?'hideSide':'',ui.drawer?'drawer':'',ui.shown?'showDetail':'',ui.expanded?'expanded':'',
    ui.smallDetail?'smallDetail':'',ui.focusCode?'focusCode':'',ui.page].join(' ');

 root.className=cls;
 root.style.setProperty('--rh',ui.rowHeight+'px');
 writeHTML(root,header()+sideNav()+(ui.drawer?'<div class="curtain" data-do="sidebar"></div>':'')+`<main>${slimNav()}${ui.page==='graph'?history(previous)+(ui.shown&&(!compact()||ui.smallDetail)?detail():''):ui.page==='work'?workView():stashView()}</main>`+footer());
 if(previous?.box)reuseGraph(previous.box);
 if($('.leftScroll'))$('.leftScroll').scrollTop=sidebar;
 setHeight();bindPatch();restoreScroll();bindHistory();bindFiles();
 if(typeof graphConnection!=='undefined')graphConnection.bindList?.($('#log'));
 if(typeof graphConnection==='undefined')document.title=names[ui.page]+' · Git Graph for DeepSeek Harness';
 if(active&&ui.page===previousPage&&!active.startsWith('select:')&&!active.startsWith('file:'))root.querySelector('[data-do="'+CSS.escape(active)+'"]')?.focus({preventScroll:true});
}


// The Git reply changes only the inspector. Keep the mounted graph, sidebar,
// search selection, and their scroll handlers alive while filling in the files.
// On a row click, avoid replacing a working inspector twice for a fast
// read. Disable the old controls immediately. Only the still-current read
// may replace them. getFiles notifies redrawDetails on success or failure.
function selectDetails(){
 clearTimeout(inspectorTimer);
 const panel=$('.inspector'), c=findCommit(ui.selection);
 if(!panel||!c||typeof graphConnection==='undefined')return redrawDetails();
 const from=ui.base||c.parents[0];
 const files=changedFiles(from,c.id);
 if(!files.ready)return redrawDetails();
 displayedFile=null;
 panel.inert=true;
 panel.setAttribute('aria-busy','true');
 syncArrows();
 inspectorTimer=setTimeout(()=>{
   if(!panel.isConnected||!files.pending||ui.page!=='graph'||ui.live||ui.selection!==c.id||
      (ui.base||c.parents[0])!==from)return;
   redrawDetails();
 },65);
}
function redrawDetails(){
 clearTimeout(inspectorTimer);
 const panel=$('.inspector');
 if(!panel||!ui.shown||ui.live||ui.page!=='graph')return;
 rememberScroll();
 displayedFile=null;
 fileWindows=[];
 replaceHTML(panel,detail());
 bindPatch();restoreScroll();bindFiles();
}

// Swapping a patch must not tear down the graph, the commit form or the file list.
// Changing layout preserves the header, focus and file actions.
function changePatchLayout(){
 const box=$('.patchBody');
 if(!box||!displayedFile)return;
 rememberScroll(box);
 for(const b of $$('.diffTitle .toggle button')){
   b.classList.toggle('pressed',ui.split===(b.dataset.do==='split'));
 }
 writeHTML(box,codeView(displayedFile,box.querySelector('.codearea')));
 bindPatch();restoreScroll(box);
}
function redrawPatch(f){
 if(!f||displayedFile!==f||!$('.diff'))return;
 rememberScroll();
 replaceHTML($('.diff'),diffPanel(f));
 bindPatch();restoreScroll();
}
function switchFile(key){
 const files=editing()?work:ui.page==='stash'?(real?stashFiles(stashes[ui.stash]):stashes[ui.stash].files):changedFiles(ui.base||findCommit(ui.selection)?.parents[0],ui.selection);
 const f=files.find(file=>fileKey(file)===key);
 if(!f||compact()||!$('.diff'))return false;
 const previous=$('.file.picked'),next=root.querySelector('[data-do="file:'+CSS.escape(key)+'"]');
 if(!next)return false;
 previous?.classList.remove('picked');
 previous?.querySelector('.fileBtn').setAttribute('aria-pressed','false');
 next.parentElement.classList.add('picked');
 next.setAttribute('aria-pressed','true');
 displayedFile=f;
 redrawPatch(f);
 return true;
}
