const dialog=$('#dialog'),menu=$('#menu'),root=$('#app');
const inPane=typeof graphConnection!=='undefined';
const isNativeMenu=!inPane&&'popover' in HTMLElement.prototype;
if(inPane)menu.removeAttribute('popover');
function panelRect(el){
 const rect=el.getBoundingClientRect();
 if(!inPane)return rect;
 const origin=document.body.getBoundingClientRect();
 return {left:rect.left-origin.left,top:rect.top-origin.top,bottom:rect.bottom-origin.top,width:rect.width};
}
function menuPoint(e){
 const origin=inPane?document.body.getBoundingClientRect():{left:0,top:0};
 return {x:e.clientX-origin.left,y:e.clientY-origin.top};
}
if(!isNativeMenu)menu.hidden=true;
let timeout,tipTimer,anchor,menuOpen=false;
const hintBox=document.createElement('div');
hintBox.id='tooltip';hintBox.hidden=true;document.body.append(hintBox);
function hideTip(){clearTimeout(tipTimer);hintBox.hidden=true}
function tip(e){
 const el=e.target.closest('[data-tip]');
 hideTip();
 if(!el||dialog.open||menuOpen)return;
 tipTimer=setTimeout(()=>{
   if(!el.isConnected)return;
   const rect=panelRect(el);
   hintBox.textContent=el.dataset.tip;hintBox.hidden=false;
   hintBox.style.left=Math.max(5,Math.min(innerWidth-hintBox.offsetWidth-5,rect.left+(rect.width-hintBox.offsetWidth)/2))+'px';
   hintBox.style.top=(rect.bottom+36>innerHeight?rect.top-hintBox.offsetHeight-5:rect.bottom+5)+'px';
 },500);
}
document.addEventListener('pointerover',tip);
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))tip(e)});
for(const e of ['pointerout','focusout','pointerdown','scroll'])document.addEventListener(e,hideTip,true);
function notify(message){
 clearTimeout(timeout);$('#toast').textContent=message;
 timeout=setTimeout(()=>$('#toast').textContent='',2500);
}
function closeMenu(){
 if(!menuOpen)return;
 if(isNativeMenu)menu.hidePopover();else menu.hidden=true;
 menuOpen=false;anchor=null;menu.replaceChildren();
}
menu.addEventListener('toggle',e=>{menuOpen=e.newState==='open'});
function popup(at,title,items,point){
 closeMenu();anchor=at;
 writeHTML(menu,(title?`<div class="menuLabel">${h(title)}</div>`:'')+items.filter(Boolean).map(item=>{
   if(item==='-')return '<hr>';
   const [a,s,glyph,checked,cls]=item;
   return btn(a,(glyph?icon(glyph,15):'')+`<span class="truncate">${h(s)}</span>`+(checked?'<span class="spacer"></span>'+icon('Check',14):''),cls||'');
 }).join(''));
 if(isNativeMenu)menu.showPopover();else menu.hidden=false;
 menuOpen=true;
 const r=panelRect(at),w=menu.offsetWidth,t=menu.offsetHeight;
 let x=point?.x??r.left,y=point?.y??(r.bottom+5);
 if(y+t>innerHeight-6)y=(point?.y??r.top)-5-t;
 menu.style.left=Math.max(6,Math.min(x,innerWidth-6-w))+'px';menu.style.top=Math.max(6,y)+'px';
 menu.querySelector('button')?.focus();
}
// A closed comparison dialog can otherwise keep two lists of 3000 options and their closures.
dialog.addEventListener('close',()=>{if(!dialog.open){dialog.replaceChildren();if(inPane)root.inert=false}});
function modal(title,glyph,body,ok='',submit=null,destructive=false){
 closeMenu();hideTip();
 writeHTML(dialog,`<div class="modalContent">
   <div class="modalHead">${icon(glyph,20)}<h1 id="modal-title">${h(title)}</h1><span class="spacer"></span>${ib('dismiss','X','关闭窗口')}</div>
   <div class="modalBody">${body}<div id="error" role="alert"></div></div>
   <div class="modalFoot"><small>${h(dialogCaption())}</small>
    <button type="button" class="outline" data-do="dismiss" value="cancel" ${destructive&&!real?'autofocus':''}>${ok?'取消':'关闭'}</button>
    ${ok?`<button type="button" class="${destructive?'destructive':'primary'}" value="ok" id="ok">${h(ok)}</button>`:''}
   </div></div>`);
 if(ok&&submit)$('#ok').addEventListener('click',async()=>{
   if(real&&busy)return;
   const result=submit();
   const message=result instanceof Promise?await result:result;
   if(message){$('#error').className='error';$('#error').textContent=message;return}
   dialog.close();
 });
 if(!dialog.open){
   if(inPane){root.inert=true;dialog.show()}
   else dialog.showModal();
 }
}
const field=(name,label,value='',placeholder='')=>`<div class="field"><label for="${name}">${h(label)}</label><input id="${name}" value="${h(value)}" placeholder="${h(placeholder)}" maxlength="90" ${real?'':'autofocus'}></div>`;
const check=(id,label,on=false)=>`<label class="checkRow" for="${id}"><input id="${id}" type="checkbox" ${on?'checked':''}>${h(label)}</label>`;
const selectBox=(id,label,items,value)=>`<div class="field"><label for="${id}">${h(label)}</label><select id="${id}">${items.map(([key,name])=>`<option value="${h(key)}" ${value===key?'selected':''}>${h(name)}</option>`).join('')}</select></div>`;
const note=s=>`<div class="note">${h(s)}</div>`;
const plan=steps=>`<div class="plan">${steps.map((s,i)=>`<div class="step"><i>${i+1}</i><span>${h(s)}</span></div>`).join('')}</div>`;
const pair=(a,b)=>`<div class="pair"><span>${h(a)}</span><strong>${h(b)}</strong></div>`;
// Keep navigation, file and code scroll positions independent of transient dialogs.
const trail=[],forward=[],lastView={},scrolls=new Map();
const viewFields=['page','selection','base','ref','author','query','live','path','shown','expanded','smallDetail','focusCode','stash'];
let displayed=null;
const view=()=>({...Object.fromEntries(viewFields.map(k=>[k,ui[k]])),...(real?{stashId:stashes[ui.stash]?.id,authorName:people[ui.author]?.[0]}:{})});
function scrollAreas(v){
 const scope=v.page==='graph'?(v.live?'work':'commit/'+v.selection+'/'+v.base):v.page==='stash'?'stash/'+(v.stashId||v.stash):'work';
 const fileKey=scope+'/'+v.path;
 return [['#log','log/'+v.ref+'/'+v.author+'/'+v.query],['.fileScroll','files/'+scope],['.codearea','code/'+fileKey],['.split .half:first-child','left/'+fileKey],['.split .half:last-child','right/'+fileKey],['.codearea:not(.split) .half','unified/'+fileKey],['.stashList','stashList']];
}
// CSS can hide a pane before resize fires. Keep the last stable viewport across breakpoints.
function storePosition(el,sel,key){
 if(sel==='.fileScroll'&&el.hasAttribute('data-pending'))return;
 const code=sel==='.codearea';
 scrolls.set(key,[el.scrollLeft,el.scrollTop,code?el.anchor:null,code?el.lineOffset||0:0]);
 if(scrolls.size>600)scrolls.delete(scrolls.keys().next().value);
}
function rememberScroll(scope=document){
 if(!displayed)return;
 for(const [sel,key] of scrollAreas(displayed)){
   const el=scope.querySelector(sel);if(!el?.clientHeight)continue;
   storePosition(el,sel,key);
 }
}
function restoreScroll(scope=document){
 displayed=view();
 for(const [sel,key] of scrollAreas(displayed)){
   const el=scope.querySelector(sel);if(!el||!el.clientHeight)continue;
   const [x,y,anchor,offset]=scrolls.get(key)||[0,0];
   if(el.restoreLine){
     if(anchor!=null||y||el.scrollTop)el.restoreLine(anchor,y,offset);
   }else if(el.scrollTop!==y)el.scrollTop=y;
   if(el.scrollLeft!==x)el.scrollLeft=x;
   el.onscrollend=()=>{if(el.isConnected&&el.clientHeight)storePosition(el,sel,key)};
 }
 if(scope===document)syncArrows();
}
function syncArrows(){
 for(const [a,items] of [['previous',trail],['next',forward]]){const b=$('[data-do="'+a+'"]');if(b)b.disabled=!items.length}
}
function checkpoint(){
 const v=view();lastView[v.page]=v;
 if(JSON.stringify(trail.at(-1))!==JSON.stringify(v))trail.push(v);
 if(trail.length>80)trail.shift();
 forward.length=0;
}
function restoreView(v){
 Object.assign(ui,v,{drawer:false});
 if(real&&v.stashId)ui.stash=Math.max(0,stashes.findIndex(s=>s.id===v.stashId));
 if(real&&v.authorName)ui.author=String(people.findIndex(p=>p[0]===v.authorName));
 if(!stashes[ui.stash])ui.stash=0;
 if(!work.length&&ui.live){ui.live=false;ui.focusCode=false;ui.expanded=false}
 if(!compact())ui.smallDetail=false;
 if(real)repairView();
 if(ui.focusCode&&compact())ui.smallDetail=true;
 if(ui.page!=='graph'&&!(ui.page==='work'?work.length:stashes.length)){ui.focusCode=false;ui.smallDetail=false}
 render();
}
function moveThroughHistory(back){
 const stack=back?trail:forward;
 if(!stack.length)return;
 const from=view();lastView[from.page]=from;(back?forward:trail).push(from);restoreView(stack.pop());
}
function changePage(page){
 if(page===ui.page&&!ui.focusCode&&!ui.smallDetail){ui.drawer=false;render();return}
 checkpoint();
 if(lastView[page])restoreView(lastView[page]);else openPage(page);
}
function clearFilter(){ui.ref='';ui.author='';ui.query=''}
function openPage(page){
 Object.assign(ui,{page,live:false,drawer:false,expanded:false,smallDetail:false,focusCode:false,path:null});
 if(page==='graph'){clearFilter();ui.shown=true;ui.base=null;ui.selection=current().id}
 render();if($('#log'))$('#log').scrollTop=0;
}
function focusRow(){
 const log=$('#log'),i=graphWindow?.positions.get(ui.selection);
 if(!log?.clientHeight||i==null)return;
 const y=(i+(log.querySelector('.pending')?1:0))*ui.rowHeight;
 if(y<log.scrollTop)log.scrollTop=y;
 else if(y+ui.rowHeight>log.scrollTop+log.clientHeight)log.scrollTop=y+ui.rowHeight-log.clientHeight;
 log.reframe?.();
}
function choose(id,base=null,fromRow=false){
 // An ordinary row click changes selection and inspector only. Keep the
 // existing scroller, graph geometry, focused row and sidebar mounted.
 const box=fromRow&&real&&ui.shown&&!ui.live&&!ui.focusCode&&!compact()&&
   !root.classList.contains('drawer')&&$('.inspector')&&$('.historyList');
 const same=id===ui.selection&&ui.base===base&&!ui.live;
 const remembered=trail.slice().reverse().find(v=>v.page==='graph'&&!v.live&&v.selection===id&&v.base===base);
 Object.assign(ui,{selection:id,live:false,base:base===id?null:base,path:same?ui.path:remembered?.path,shown:true,smallDetail:compact(),focusCode:false,drawer:false});
 if(box){
   markSelection(box);
   selectDetails();
 }else render();
 focusRow();
}
function home(){
 openPage('graph');
 if(compact())return;
 focusRow();
}
function filter(ref){
 const chosen=ui.ref===ref?'':ref;
 clearFilter();Object.assign(ui,{page:'graph',live:false,ref:chosen,drawer:false,smallDetail:false,expanded:false,focusCode:false,base:null,shown:true,selection:refId(chosen)||current().id,path:null});
 render();$('#log').scrollTop=0;
}
function updateSearch(){
 ui.live=false;
 const list=visibleHistory();
 if(!list.some(c=>c.id===ui.selection)){
  if(list.length){ui.selection=list[0].id;ui.path=null;ui.shown=true}
  else ui.shown=false;
  ui.base=null;
 }
 ui.smallDetail=false;ui.expanded=false;ui.focusCode=false;
 render();$('#log').scrollTop=0;
}
function comparison(id=ui.selection){
 const options=commits.map(c=>[c.id,short(c.id)+'  ·  '+c.msg]);
 const fallback=findCommit(id)?.parents?.[0]||commits.find(c=>c.id!==id)?.id||commits[0].id;
 modal('比较两次提交','GitPullRequest',selectBox('from','基准提交',options,ui.base||fallback)+selectBox('to','目标提交',options,id)+note('查看从基准提交到目标提交的差异，可在结果中交换方向。'),'查看差异',()=>{
  const a=$('#from').value,b=$('#to').value;
  if(a===b)return '请选择两次不同的提交';
  checkpoint();clearFilter();ui.page='graph';choose(b,a);
 });
}
function contextMenu(at,id,point){
 const c=findCommit(id);
 popup(at,short(id)+' · '+people[c.who][0]+' · '+c.when,[
  ['single:'+id,'查看提交详情','GitCommitHorizontal'],['compare:'+id,'比较提交…','GitPullRequest'],
  ['copy:'+id,'复制哈希','Copy'],['copyMsg:'+id,'复制提交信息','Clipboard'],'-',
  ['new:'+id,'从这里新建分支…','GitBranch'],['tag:'+id,'添加标签…','Tag'],
  c.parents.length===1&&['pick:'+id,'拣选 Cherry-pick…','GitFork'],
  c.parents.length===1&&['revert:'+id,'还原 Revert…','Undo2']
 ],point);
}
function refMenu(at,name,point){
 const local=Object.hasOwn(branches,name),id=refId(name);
 popup(at,name,[
   ['filter:'+name,ui.ref===name?'清除筛选':'查看历史','GitGraph'],
   local&&branch!==name&&['checkout:'+name,'切换到此分支…','GitBranch'],
   real&&name.startsWith('origin/')&&!Object.hasOwn(branches,name.slice(7))&&['track:'+name.slice(7),'创建跟踪分支并切换…','Cloud'],
   local&&branch!==name&&['merge:'+name,'合入当前分支…','GitMerge'],
   id!==current().id&&['vs:'+id,'与当前分支比较','GitPullRequest'],
   ['new:'+id,'从这里新建分支…','Plus'],['copy:'+name.replace(/^tag\//,''),'复制名称','Copy']
 ],point);
}
function setHeight(){
 const history=$('.history');
 if(!history||!ui.shown||compact()||ui.expanded||ui.focusCode||root.dataset.resized)return;
 const available=$('main').clientHeight-($('.slimNav')?.offsetHeight||0)-$('search').offsetHeight-$('.columns').offsetHeight;
 const rows=Math.max(2,Math.round((available-Math.max(265,innerHeight*.35))/ui.rowHeight));
 root.style.setProperty('--detail',(available-rows*ui.rowHeight)+'px');
}
function setDensity(){
 ui.rowHeight=innerWidth<=425?48:ui.dense?32:38;
}
function toggleTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 document.documentElement.dataset.theme=dark?'light':'dark';render();
}
function settings(){
 modal('偏好设置','Settings',selectBox('theme','外观',[['light','浅色'],['dark','深色']],document.documentElement.dataset.theme||'light')+
  selectBox('density','图谱行距',[['normal','标准'],['tight','紧凑']],ui.dense?'tight':'normal')+check('two','默认并排比较',ui.split)+note('偏好设置在当前标签页生效。窄栏优先显示统一差异。'),'保存',()=>{
    document.documentElement.dataset.theme=$('#theme').value;
    ui.dense=$('#density').value==='tight';setDensity();ui.split=$('#two').checked;render();notify('偏好已更新');
 });
}
function refsMenu(at){
 popup(at,'筛选历史 · 不切换分支',[['filter:','全部分支','GitGraph',!ui.ref],'-',
 ...Object.keys(branches).map(n=>['filter:'+n,n,'GitBranch',ui.ref===n]),
 ...Object.keys(remote).map(n=>['filter:origin/'+n,'origin/'+n,'Cloud',ui.ref==='origin/'+n]),
 ...Object.keys(tags).map(n=>['filter:tag/'+n,n,'Tag',ui.ref==='tag/'+n])
 ]);
}
async function copyValue(value){
 try{if(real)await call('copyText',{value});else await navigator.clipboard.writeText(value);notify('已复制到剪贴板')}
 catch{modal('复制内容','Copy',field('content','可手动复制',value));$('#content').select()}
}
function perform(el){
 if(real&&busy)return;
 const [a,...rest]=el.dataset.do.split(':'),key=rest.join(':');
 const at=menu.contains(el)?anchor:el;
 if(menuOpen)closeMenu();
 if(commandAction(a,key,at))return;
 if(ui.drawer&&a!=='sidebar'&&a!=='fold'&&a!=='refMenu')ui.drawer=false;
 switch(a){
 case 'dismiss':dialog.close();return;
 case 'sidebar':if(innerWidth<=1020)ui.drawer=!ui.drawer;else ui.side=!ui.side;break;
 case 'previous':case 'next':moveThroughHistory(a==='previous');return;
 case 'page':changePage(key);return;
 case 'working':checkpoint();Object.assign(ui,{live:true,shown:true,base:null,smallDetail:compact(),focusCode:false,path:lastView.work?.path});break;
 case 'quickCommit':{
  const staged=work.filter(f=>f.staged);
  modal('提交已暂存更改','GitCommitHorizontal',pair('提交到',branch)+plan(staged.map(f=>f.path))+field('quick','提交信息',ui.draft,'概括本次改动…')+note('其余 '+(work.length-staged.length)+' 个更改保留在工作区。'),'确认提交',()=>{
    const text=$('#quick').value.trim();if(!text)return '请填写提交信息。';
    return commitEdits(text,staged);
  });$('#quick').addEventListener('input',e=>ui.draft=e.target.value);return;
 }
 case 'fold':if(ui.closed.has(key))ui.closed.delete(key);else ui.closed.add(key);break;
 case 'theme':toggleTheme();return;
 case 'settings':settings();return;
 case 'switch':popup(at,'切换分支',[...Object.keys(branches).map(n=>['checkout:'+n,n,'GitBranch',n===branch]),
  ...(real?Object.keys(remote).filter(n=>!Object.hasOwn(branches,n)).map(n=>['track:'+n,'origin/'+n,'Cloud']):[]),
  '-',['new','新建分支…','Plus']]);return;
 case 'more':popup(at,'仓库操作',[['page:graph','提交图谱','GitGraph'],['page:work','工作区 · '+work.length,'FileDiff'],['page:stash','储藏 · '+stashes.length,'Archive'],'-',
 ['fetch','获取 Fetch','CloudDownload'],['pull','拉取 Pull','ArrowDown'],['push','推送 Push','ArrowUp'],['refresh','刷新','RefreshCw'],'-',
 ['settings','偏好设置','Settings']]);return;
 case 'push':case 'pull':remoteAction(a);return;
 case 'flow':flowMenu(at);return;
 case 'flowRules':flowRules();return;
 case 'start':flowStart(key);return;
 case 'finish':finish(key);return;
 case 'filter':checkpoint();filter(key);return;
 case 'refMenu':refMenu(at,key);return;
 case 'refs':refsMenu(at);return;
 case 'authors':popup(at,'筛选作者',[['author:','全部作者','Users',ui.author===''],...people.map((p,i)=>['author:'+i,p[0],'UserRound',ui.author===String(i)])]);return;
 case 'author':checkpoint();ui.author=key;updateSearch();return;
 case 'home':checkpoint();home();return;
 case 'select':checkpoint();choose(key,null,true);return;
 case 'single':checkpoint();choose(key||ui.selection);return;
 case 'swap':checkpoint();choose(ui.base,ui.selection);return;
 case 'context':contextMenu(at,key);return;
 case 'compare':comparison(key||ui.selection);return;
 case 'vs':checkpoint();clearFilter();ui.page='graph';choose(key,current().id);return;
 case 'copy':case 'copyMsg':copyValue(a==='copy'?key:findCommit(key).msg);return;
 case 'new':case 'tag':createRef(a,key||current().id);return;
 case 'checkout':checkout(key);return;
 case 'merge':mergeDialog(key);return;
 case 'pick':case 'revert':transplant(a,key);return;
 case 'file':
   if(ui.path===key&&!compact())return;
   checkpoint();ui.path=key;
   if(compact()){ui.focusCode=true;ui.smallDetail=true}
   else if(switchFile(key))return;
   break;
 case 'backfiles':ui.focusCode=false;if(ui.page!=='graph')ui.smallDetail=false;break;
 case 'upChunk':case 'downChunk':jumpChunk(el);return;
 case 'wrap':ui.wrap=!ui.wrap;changePatchLayout();return;
 case 'unified':case 'split':
   if(ui.split!==(a==='split')){ui.split=a==='split';changePatchLayout()}
   return;
 case 'tree':ui.tree=!ui.tree;break;
 case 'zoom':if(!ui.focusCode)checkpoint();ui.focusCode=!ui.focusCode;break;
 case 'expand':ui.expanded=!ui.expanded;break;
 case 'close':if(ui.live&&trail.length){while(trail.length&&trail.at(-1).live)trail.pop();if(trail.length){moveThroughHistory(true);return}}ui.live=false;ui.shown=false;ui.expanded=false;ui.smallDetail=false;ui.focusCode=false;ui.base=null;break;
 case 'draft':ui.draft='更新 '+work.filter(f=>f.staged).map(f=>baseName(f.path)).join('、');break;
 case 'commit':commit();return;
 case 'save':saveDialog();return;
 case 'stash':ui.stash=+key;ui.path=null;break;
 case 'apply':case 'pop':case 'drop':stashAction(a);return;
 default:return;
 }
 render();
}
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))closeMenu();
 const badge=e.target.closest('[data-ref]');
 if(badge){refMenu(badge,badge.dataset.ref);return}
 const el=e.target.closest('[data-do]');if(el)perform(el);
});
document.addEventListener('contextmenu',e=>{
 const badge=e.target.closest('[data-ref]');
 if(badge){e.preventDefault();refMenu(badge,badge.dataset.ref,menuPoint(e));return}
 const row=e.target.closest('.row'),ref=e.target.closest('.ref');
 if(row||ref){
   e.preventDefault();const pos=menuPoint(e);
   if(row)contextMenu(row,row.dataset.do.slice(7),pos);
   else refMenu(ref,ref.querySelector('button').dataset.do.slice(7),pos);
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='query'){
   ui.query=e.target.value;
   if(e.isComposing)return;
   if(real)deferSearchDetails();
   const pos=e.target.selectionStart;updateSearch();
   $('#query').focus();$('#query').setSelectionRange(pos,pos);
 }
 if(e.target.id==='message'){
   ui.draft=e.target.value;$('[data-do="commit"]').disabled=!ui.draft.trim()||!work.some(f=>f.staged);
 }
});
document.addEventListener('compositionend',e=>{if(e.target.id==='query')e.target.dispatchEvent(new Event('input',{bubbles:true}))});
document.addEventListener('pointerdown',e=>{
 if(!e.target.hasAttribute('data-handle'))return;
 const handle=e.target;handle.setPointerCapture(e.pointerId);e.preventDefault();
 handle.onpointermove=ev=>{
   const r=$('main').getBoundingClientRect();
   root.dataset.resized='yes';root.style.setProperty('--detail',Math.max(155,Math.min(r.height-152,r.bottom-ev.clientY))+'px');
 };
 handle.onlostpointercapture=()=>{handle.onpointermove=null;$('#log')?.reframe?.()};
});
// Dragging the pane usually requires CSS layout only. Rebuild at structural breakpoints.
const layoutMode=()=>innerWidth<=425?0:compact()?1:innerWidth<=1020?2:3;
let mode=layoutMode(),resizeFrame;
window.addEventListener('resize',(width,height)=>{
 if(inPane){if(width===innerWidth&&height===innerHeight)return;innerWidth=width;innerHeight=height}
 if(resizeFrame)return;
 resizeFrame=requestAnimationFrame(()=>{
   resizeFrame=0;
   if(!innerWidth||!innerHeight)return;
   const next=layoutMode();
   closeMenu();hideTip();
   if(next===mode&&!ui.drawer){setHeight();$('#log')?.reframe?.();return}
   mode=next;
   ui.drawer=false;
   if(compact()){ui.expanded=false;if(ui.focusCode)ui.smallDetail=true}
   else ui.smallDetail=false;
   setDensity();render();
 });
});
setDensity();if(real)connectHost();else render();
document.addEventListener('pointerdown',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});
document.addEventListener('focusin',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});
