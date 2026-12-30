function saveWork(msg,include,keep=false){
 const files=work.filter(f=>(include||!f.untracked)&&(!keep||!f.staged));
 if(!files.length)return false;
 stashes.unshift({msg,base:branch,when:'刚刚',files:files.map(f=>({...f}))});
 work=work.filter(f=>!files.includes(f));ui.stash=0;return true;
}
function saveDialog(){
 modal('储藏工作区更改','Archive',field('stashName','储藏说明','', '可选，默认使用当前分支名')+
   check('include','包含未跟踪文件',true)+check('keep','仅储藏未暂存的更改')+note('保存的更改将从工作区移除，可以在 Stash 中预览和恢复。'),'创建储藏',()=>{
   if(!saveWork($('#stashName').value.trim()||'WIP on '+branch,$('#include').checked,$('#keep').checked))return '当前选项下没有可储藏的文件';
   checkpoint();openPage('stash');notify('已创建 stash@{0}');
 });
}
function stashAction(act){
 const s=stashes[ui.stash],drop=act==='drop';
 const title={apply:'应用储藏',pop:'弹出储藏',drop:'删除储藏'}[act];
 const desc={apply:'恢复到 '+branch+'，保留原储藏记录。',pop:'恢复到 '+branch+'，仅在恢复成功后移除记录。',drop:'移除这条记录后，无法从储藏列表恢复其中的更改。'}[act];
 modal(title,drop?'Trash2':'ArchiveRestore',pair('stash@{'+ui.stash+'}',s.msg)+pair('文件数',s.files.length)+note(desc)+(!drop?check('restore','恢复原暂存状态'):''),title,()=>{
   if(!drop){
    const collision=s.files.find(f=>work.some(w=>w.path===f.path));
    if(collision)return baseName(collision.path)+' 已有本地更改。请先提交或储藏，原记录已保留。';
    work.push(...s.files.map(f=>({...f,staged:!!f.staged&&$('#restore').checked})));
   }
   if(act!=='apply')stashes.splice(ui.stash,1);
   checkpoint();ui.stash=0;openPage(drop?'stash':'work');notify(title+'成功');
 },drop);
}
const protect=()=>work.length?note('工作区有 '+work.length+' 个更改。可以先储藏，完成后手动恢复。')+check('shelve','先储藏全部更改，包含未跟踪文件'):'';
const guarded=()=>work.length&&!$('#shelve')?.checked?'请先选择储藏更改，或返回工作区提交。':'';
function shelve(){if(work.length)saveWork('切换前 · '+branch,true)}
function isValid(name){
 return name&&name.length<=80&&!/(^[-/]|\/\.|\.\.|\/\/|@\{|[.\/]$|\.lock(\/|$)|[\\\s~^:?*\[])/.test(name)&&!name.startsWith('.')&&name!=='@'&&name!=='HEAD';
}
function createRef(kind,id=current().id){
 const tag=kind==='tag',label=tag?'标签':'分支',list=tag?tags:branches;
 modal('新建'+label,tag?'Tag':'GitBranch',pair('基于提交',id)+field('name',label+'名称','',tag?'v2.5.0':'feature/new-page')+(!tag?check('checkout','创建后切换到新分支')+'<div id="branchGuard"></div>':''),'创建'+label,()=>{
   const name=$('#name').value.trim(),checkout=!tag&&$('#checkout').checked;
   if(!isValid(name)||name in list||name==='tag'||name.startsWith('tag/')||name.startsWith('origin/'))return '名称无效或已存在，请换一个名称。';
   if(checkout&&guarded())return guarded();
   if(checkout){shelve();branch=name}
   list[name]=id;home();notify('已创建'+label+' '+name);
 });
 if(!tag)$('#checkout').onchange=()=>$('#branchGuard').innerHTML=$('#checkout').checked?protect():'';
}
function checkout(name){
 if(name===branch){home();return}
 modal('切换分支','GitBranch',pair('当前分支',branch)+pair('切换至',name)+protect(),'切换分支',()=>{
   if(guarded())return guarded();shelve();branch=name;home();notify('已切换到 '+branch);
 });
}
function newCommit(target,msg,files,parents=[branches[target]],lane){
 const old=findCommit(parents[0]);
 const c={id:freshId(),who:0,when:'刚刚',msg,lane:lane??old.lane,parents,files};
 commits.unshift(c);branches[target]=c.id;
 return c.id;
}
function applyFiles(files,edits){
 const next={...files};
 for(const f of edits){if(f.after==null)delete next[f.path];else next[f.path]=f.after}
 return next;
}
function commit(){
 const staged=work.filter(f=>f.staged);
 if(!ui.draft.trim()||!staged.length)return;
 const text=ui.draft.trim();
 modal('提交已暂存更改','GitCommitHorizontal',pair('提交到',branch)+pair('提交信息',text)+plan(staged.map(f=>f.path))+note('其余 '+(work.length-staged.length)+' 个更改保留在工作区。'),'确认提交',()=>{
   commitEdits(text,staged);
 });
}
function commitEdits(text,staged){
   checkpoint();
   const lane=Object.keys(branches).some(n=>n!==branch&&branches[n]===current().id)?(current().lane+1)%colors.length:current().lane;
   newCommit(branch,text,applyFiles(current().files,staged),undefined,lane);
   work=work.filter(f=>!f.staged);ui.draft='';home();notify('已提交 '+staged.length+' 个文件');
}
function transplant(act,id){
 const source=findCommit(id),pick=act==='pick';
 const files=pick?changedFiles(source.parents[0],id):changedFiles(id,source.parents[0]);
 const title=pick?'拣选提交':'还原提交';
 modal(title,pick?'GitFork':'Undo2',pair('来源',id)+pair('目标分支',branch)+plan(files.map(f=>f.path))+note(pick?'将在目标分支创建一条新提交。':'以一条新提交撤销这次改动，原提交会保留。')+protect(),title,()=>{
   if(guarded())return guarded();
   if(files.some(f=>current().files[f.path]!==f.before))return '目标版本与补丁基线不同。演示已停止，文件未改动。';
   shelve();newCommit(branch,pick?source.msg:'Revert "'+source.msg+'"',applyFiles(current().files,files));home();notify(title+'成功');
 });
}
function mergedTree(a,b){
 const parents=ancestry(b),common=[...ancestry(a)].find(p=>parents.has(p));
 const files=findCommit(a).files,edits=changedFiles(common,b);
 if(edits.some(f=>files[f.path]!==f.before&&files[f.path]!==f.after))return null;
 return applyFiles(files,edits);
}
function merge(from,to){
 const a=branches[to],b=branches[from];
 if(ancestry(a).has(b))return true;
 const next=mergedTree(a,b);
 if(!next)return false;
 newCommit(to,"Merge branch '"+from+"' into "+to,next,[a,b]);return true;
}
function mergeDialog(name){
 modal('合并分支','GitMerge',pair('来源',name)+pair('合入',branch)+note('如果有新提交，将创建合并提交，保留两个分支。')+protect(),'确认合并',()=>{
  if(guarded())return guarded();
  if(!mergedTree(current().id,branches[name]))return '存在重叠修改。演示已停止，分支和工作区保持原样。';
  shelve();merge(name,branch);home();notify('已合并到 '+branch);
 });
}
const flows={
 feature:{label:'功能开发',glyph:'GitBranch',base:dev,example:'quick-filter',target:[dev]},
 release:{label:'版本发布',glyph:'Rocket',base:dev,example:'2.5.0',target:[production,dev]},
 hotfix:{label:'紧急修复',glyph:'Bug',base:production,example:'2.4.1',target:[production,dev]}
};
function flowMenu(at){
 const type=branch.split('/')[0],finish=Object.hasOwn(flows,type)&&branch.includes('/');
 popup(at,'Git Flow',[
    finish&&['finish:'+type,'完成 '+branch,'GitMerge'],finish&&'-',
    ...Object.entries(flows).map(([key,f])=>['start:'+key,f.label+' · '+key,f.glyph]),
    '-',['flowRules','查看分支规则','Settings2']]);
}
function flowRules(){
 modal('Git Flow 分支规则','Workflow',pair('生产分支',production)+pair('开发分支',dev)+
  plan(['feature 从 develop 创建，完成后合入 develop。','release 从 develop 创建，完成后合入 main、打标签，再将发布分支合回 develop。','hotfix 从 main 创建，完成后合入 main、打标签，再将修复分支合回 develop。'])+
  note('本演示保留完成后的来源分支，推送需单独确认。'));
}
function flowStart(type){
 const f=flows[type];
 modal('开始'+f.label,f.glyph,field('suffix',type==='feature'?'功能名称':type==='release'?'版本号':'修复名称',f.example)+
  '<div id="steps"></div>'+protect(),'创建并切换',()=>{
    const suffix=$('#suffix').value.trim(),name=type+'/'+suffix;
    if(!suffix||!isValid(name)||name in branches)return '请输入有效且未使用的分支名称。';
    if(guarded())return guarded();
    checkpoint();shelve();branches[name]=branches[f.base];branch=name;home();notify('已切换到 '+name);
 });
 const preview=()=>$('#steps').innerHTML=plan(['从 '+f.base+' · '+branches[f.base]+' 创建分支','切换到 '+type+'/'+($('#suffix').value.trim()||'…')])+
    '<p class="hint">完成后合入 '+f.target.join(' 和 ')+(type!=='feature'?'，并在 main 打标签。':'。')+'</p>';
 $('#suffix').oninput=preview;preview();
}
function finish(type){
 const f=flows[type],versioned=type!=='feature',name=branch.split('/').slice(1).join('/');
 const tag=/^v?\d+\.\d+\.\d+/.test(name)?'v'+name.replace(/^v/,''):type==='hotfix'?'v2.4.1':'v2.5.0';
 modal('完成'+f.label,'GitMerge',pair('来源分支',branch)+(versioned?field('version','发布标签',tag):'')+
  '<div id="steps"></div>'+protect()+note('仅更新本地分支。保留来源分支，不自动推送。'),'确认完成',()=>{
   const v=$('#version')?.value.trim();
   if(versioned&&(!isValid(v)||v in tags))return '标签无效或已存在。';
   if(guarded())return guarded();
   if(f.target.some(to=>!mergedTree(branches[to],current().id)))return '检测到文件冲突。演示已在合并前停止，未更新分支或标签。';
   checkpoint();shelve();
   for(const to of f.target){merge(branch,to);if(to===production&&versioned)tags[v]=branches[to]}
   branch=dev;home();notify('流程完成 · 已切换到 develop');
 });
 const preview=()=>$('#steps').innerHTML=plan([...(versioned?['合入 main','在 main 创建标签 '+($('#version').value.trim()||'…')]:[]),'合入 develop','切换到 develop']);
 if(versioned)$('#version').oninput=preview;preview();
}
function remoteAction(act){
 const name='origin/'+branch;
 if(act==='pull'&&!remote[branch]){notify('尚未设置上游，请先推送当前分支。');return}
 if(act==='push'&&remote[branch]&&!ancestry(current().id).has(remote[branch])){notify('分支已分叉，无法快进推送。');return}
 const known=!!remote[branch];
 if(act==='push'&&known&&!ahead()){notify('当前分支已与上游同步');return}
 modal(act==='push'?'推送分支':'拉取分支',act==='push'?'ArrowUp':'ArrowDown',
  pair('本地分支',branch)+pair('跟踪分支',name)+
  note(act==='pull'?'只允许快进。示例远程没有新提交。':known?'将推送 '+ahead()+' 条本地提交。':'创建同名远程分支并设为上游。'),
  act==='push'?'确认推送':'检查更新',()=>{
   if(act==='push'){remote[branch]=current().id;render();notify('已更新示例远程 '+name)}
   else notify('当前分支无需拉取更新');
  });
}

function commandAction(a,key){
 switch(a){
 case 'reset':modal('重置演示','RotateCcw','<p>清除本次操作，恢复初始示例仓库和界面偏好。</p>','重置演示',()=>location.reload(),true);return true;
 case 'repo':modal('示例仓库','FolderGit2',pair('仓库','orbit-web')+pair('当前分支',branch)+pair('上游',remote[branch]?'origin/'+branch:'未设置')+
   pair('未提交更改',work.length)+note('这是离线交互原型。所有操作仅修改内存中的示例数据，刷新即可还原。'));return true;
 case 'fetch':case 'refresh':ui.last='刚刚';notify(a==='fetch'?'已检查 origin，示例远程没有新提交':'已刷新示例仓库');break;
 case 'stage':work[+key].staged=!work[+key].staged;ui.closed.delete(work[+key].staged?'staged':work[+key].untracked?'untracked':'other');break;
 case 'all':for(const f of work)if(key==='staged'||(key==='untracked')===!!f.untracked)f.staged=key!=='staged';
    for(const k of ['staged','other','untracked'])ui.closed.delete(k);break;
 default:return false;
 }
 render();return true;
}
