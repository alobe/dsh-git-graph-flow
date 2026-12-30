// Browser model. The sandbox receives a private port from its owning DSH tab.
const colors = ['blue', 'green', 'purple', 'amber', 'pink'],
  queryFile = null;
let snapshot,
  workspace,
  folder = '',
  repoName = '',
  work = [],
  stashes = [],
  people = [],
  commits = [],
  branch = '',
  branches = {},
  remote = {},
  tags = {};
let dev = 'develop',
  production = 'main',
  busy = false,
  port,
  visible = true,
  ticket = 0,
  limit = 200,
  stale = false;
let commitMap = new Map(),
  refLabels = new Map(),
  extraTip;
const pending = new Map(),
  cache = new Map(),
  prefs = new Map(),
  drafts = new Map();
const repositoryViews = new Map();
const repoKey = (id=workspace,sub=folder) => JSON.stringify([id,sub]);
const findCommit = (id) => commitMap.get(id);
const current = () => findCommit(snapshot?.head) || { id: snapshot?.head || '', parents: [] };
const ahead = () => snapshot.ahead;
const diffLines = (f) => f.lines;
function counts(files) {
  return files.reduce(([a, b], f) => [a + (f.plus || 0), b + (f.minus || 0)], [0, 0]);
}
function ancestry(id) {
  const set = new Set(),
    stack = [id];
  while (stack.length) {
    const c = findCommit(stack.pop());
    if (c && !set.has(c.id)) {
      set.add(c.id);
      stack.push(...c.parents);
    }
  }
  return set;
}
function call(action, params = {}) {
  if (typeof graphConnection !== 'undefined') return graphConnection.request({ workspace, folder, action, ...params });
  return new Promise((resolve, reject) => {
    const id = ++ticket;
    pending.set(id, { resolve, reject });
    port.postMessage({ ticket: id, body: { workspace, folder, action, ...params } });
  });
}
// Only navigation and drafts cross the private port during hibernation.
// Never park a live confirmation, or interrupt a Git write.
let parkRequest;
function sendRestorableView() {
  if (visible || parkRequest == null || busy || dialog.open) return;
  if (!snapshot) {
    port.postMessage({parkedAt:parkRequest,view:{discover:true}});
    parkRequest=null;
    return;
  }
  rememberScroll();
  const state = {
    workspace, folder, repositoryViews,
    limit,
    extraTip,
    ui: { ...ui, drawer: false },
    selection: view(),
    trail,
    forward,
    lastView,
    scrolls,
    prefs,
    drafts,
    sidebar: $('.leftScroll')?.scrollTop || 0,
    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',
    theme: document.documentElement.dataset.theme,
  };
  port.postMessage({ parkedAt: parkRequest, view: state });
  parkRequest = null;
}
async function resumePanel(state) {
  if (busy) return;
  if(state.discover){await openSession(panelSignal());return}
  workspace = state.workspace;
  folder = state.folder||'';
  for(const [key,value] of state.repositoryViews||[])repositoryViews.set(key,value);
  limit = state.limit;
  extraTip = state.extraTip;
  Object.assign(ui, state.ui);
  setDensity();
  if (!compact()) ui.smallDetail = false;
  else if (ui.focusCode) ui.smallDetail = true;
  trail.push(...state.trail);
  forward.push(...state.forward);
  Object.assign(lastView, state.lastView);
  for (const [target, source] of [
    [scrolls, state.scrolls],
    [prefs, state.prefs],
    [drafts, state.drafts],
  ])
    for (const [key, value] of source) target.set(key, value);
  if (state.height) {
    root.style.setProperty('--detail', state.height);
    root.dataset.resized = 'yes';
  }
  if (state.theme) document.documentElement.dataset.theme = state.theme;
  welcome('正在恢复上次查看的位置…');
  setBusy(true);
  try {
    const s = await call('snapshot', { limit, extraTip });
    lastCheck = performance.now();
    updateGraph(s);
    const { authorName, stashId } = state.selection;
    if (authorName != null) {
      const index = people.findIndex((p) => p[0] === authorName);
      ui.author = index < 0 ? '' : String(index);
    }
    if (stashId)
      ui.stash = Math.max(
        0,
        stashes.findIndex((item) => item.id === stashId),
      );
    render();
    const sidebar = $('.leftScroll');
    if (sidebar) sidebar.scrollTop = state.sidebar;
  } catch (e) {
    let items = [];
    try {
      items = await call('list');
    } catch {}
    welcome(e.message, items);
  } finally {
    setBusy(false);
  }
}
function connectHost() {
  if (typeof graphConnection === 'undefined') welcome('正在连接 DeepSeek Harness…');
  function attach(initial, channel) {
    if (initial.dark || matchMedia('(prefers-color-scheme: dark)').matches)
      document.documentElement.dataset.theme = 'dark';
    loadRepoSettings(initial.repositoryPrefs);
    visible = initial.visible;
    port = channel;
    port.onmessage = ({ data }) => {
      if (data.resume) {
        resumePanel(data.resume);
        return;
      }
      if (data.park !== undefined) {
        parkRequest = data.park;
        sendRestorableView();
        return;
      }
      if ('visible' in data) {
        visible = data.visible;
        if (!visible && picker) {
          if(snapshot)hideRepositories();else {stopScan(picker);paintRepos(picker)}
        }
        if (visible) parkRequest = null;
        if (visible) checkChanges(true);
        return;
      }
      const task = pending.get(data.ticket);
      if (!task) return;
      pending.delete(data.ticket);
      if (data.error) task.reject(new Error(data.error));
      else task.resolve(data.data);
    };
    if (!initial.hasView) {
      openSession(panelSignal());
    }
    dialog.addEventListener('close', sendRestorableView);
    // No timer or watcher per mounted panel. Use real return and interaction events.
    document.addEventListener('visibilitychange', () => checkChanges(true));
    window.addEventListener('focus', () => checkChanges(true));
    // In a native tab this is the panel boundary. Moving between DSH and
    // the diff is ordinary interaction, not a return to the application.
    document.documentElement.addEventListener('pointerenter', () => checkChanges(typeof graphConnection === 'undefined'));
    document.addEventListener(
      'pointerdown',
      (e) => {
        if(picker){
          if(picker.box.contains(e.target))return;
          repositoryOutside(e.target);
        }
        if(e.target.closest('[data-do="repo"]'))return;
        // Writes and explicit refreshes already perform a full state read.
        if (e.target.closest('#dialog,[data-do="refresh"],[data-do^="stage:"],[data-do^="all:"]')) return;
        checkChanges(false);
      },
      { passive: true },
    );
  }
  if (typeof graphConnection !== 'undefined') attach(graphConnection.initial, graphConnection.port);
  else
    addEventListener('message', function init(e) {
      if (e.source !== parent || e.data?.ready !== 'git-graph-flow' || !e.ports[0]) return;
      removeEventListener('message', init);
      attach(e.data, e.ports[0]);
    });
  dialog.addEventListener('cancel', (e) => {
    if (busy) e.preventDefault();
  });
}
function welcome(msg, items = []) {
  root.className = 'welcome';
  writeHTML(
    root,
    '<div class="selectRepo">' +
      mark +
      '<h2>Git Graph</h2><p>' +
      h(msg) +
      '</p>' +
      items
        .map((item) =>
          btn(
            'workspace:' + item.id,
            icon('FolderGit2') + '<span class="truncate">' + h(item.title || item.path) + '</span>',
            'outline',
            item.path,
          ),
        )
        .join('') +
      (port ? btn('repo', icon('RefreshCw') + '重新读取工作区', 'link') : '') +
      '</div>',
  );
}
// Avoid flashing two fullscreen loading views on fast opens. The history and
// first preview share the initial paint. Slower repositories get a status.
async function openSession(signal) {
  const timer = setTimeout(() => {
    if (!signal.aborted && !root.firstChild) {
      root.className='welcome';
      writeHTML(root,'<p role="status">正在读取提交和工作区…</p>');
    }
  }, 180);
  try {
    const withPreview = !compact();
    const preferred=typeof repoSettings==='undefined'?[]:repoSettings.last;
    const initial = await call('open', {withPreview,preferred});
    if (signal.aborted) return;
    if (initial.snapshot) {
      workspace = initial.id;
      folder=initial.folder||'';
      if(typeof rememberRepository==='function' && (folder||preferred.length))rememberRepository(false);
      await reload(true, initial.snapshot, initial.firstFiles, withPreview);
    } else {
      workspace=initial.id;
      folder='';
      await chooseWorkspace(null,initial.items,initial.discover);
    }
  } catch (e) {
    if (signal.aborted) return;
    let items = [];
    try { items = await call('list') } catch {}
    if (!signal.aborted) welcome(e.message,items);
  } finally {
    clearTimeout(timer);
    sendRestorableView();
  }
}
// Drop only the current view's heavy data. Other repositories keep small
// navigation records, never populated file lists, patches or commit graphs.
function releaseRepository() {
  clearTimeout(searchTimer);searchTimer=null;restoreFirstPath=null;
  clearTimeout(inspectorTimer);
  snapshot = null;
  limit = 200;
  extraTip = undefined;
  trail.length = forward.length = 0;
  scrolls.clear();
  loadedPatches.clear();
  stopPatchObserver();
  stopPatchObserver = () => {};
  fileObserver?.disconnect();
  fileObserver = null;
  fileWindows = [];
  displayedFile = null;
  graphWindow = null;
  nextPatch = null;
  resetIndex();
  commits = [];
  commitMap.clear();
  refLabels.clear();
  work = [];
  stashes = [];
  people = [];
  branches = {};
  tags = {};
  remote = {};
  cache.clear();
  for (const key of Object.keys(lastView)) delete lastView[key];
  displayed = null;
  const oldSide=$('.leftScroll');
  if(oldSide)oldSide.scrollTop=0;
  Object.assign(ui, {drawer:false,closed:new Set(),stash:0,page:'graph',ref:'',query:'',author:'',
    base:null,path:null,selection:null,live:false,shown:true,expanded:false,smallDetail:false,
    focusCode:false,split:false,wrap:false,tree:false,draft:''});
}
let checking = false,
  lastCheck = -Infinity;
async function checkChanges(returning = false) {
  if (performance.now() - lastCheck < (returning ? 2000 : 15000)) return;
  if (typeof picker!=='undefined' && picker) return;
  if (checking || busy || !visible || !snapshot || stale || document.hidden || !root.clientWidth) return;
  const current = snapshot;
  checking = true;
  lastCheck = performance.now();
  try {
    const token = await call('check');
    if (snapshot === current && token !== current.token && !busy) {
      stale = true;
      const bar = $('footer');
      if (bar) replaceHTML(bar, footer());
    }
  } catch {
  } finally {
    checking = false;
  }
}
function footer() {
  const op = snapshot.operation,
    conflict = work.some((f) => f.conflict);
  const attention = stale
    ? btn('refresh', icon('RefreshCw', 13) + '仓库有更新，点击刷新', 'link')
    : op || conflict
      ? btn('operation', icon('GitMerge', 14) + (conflict ? '解决冲突' : op + ' 进行中'), 'dangerText')
      : '';
  return (
    '<footer>' +
    btn(
      'repo',
      '<span class="led"></span><span class="truncate">' + h(repoName) + '</span>',
      'workspaceBtn',
    ) +
    '<span class="spacer"></span>' +
    attention +
    '<span class="statusText">' +
    (ui.page === 'graph'
      ? visibleHistory().length + ' 条提交'
      : ui.page === 'work'
        ? work.length + ' 个更改'
        : stashes.length + ' 条储藏') +
    '</span>' +
    ib('refresh', 'RefreshCw', '刷新仓库') +
    '</footer>'
  );
}
function loadOlder() {
  return !snapshot.more
    ? ''
    : limit < 3000
      ? btn('older', '加载更早的提交', 'link older')
      : '<p class="hint older">已加载最近 3000 条提交</p>';
}
function updateGraph(s) {
  resetIndex();
  snapshot = s;
  repoName = folder || s.name;
  stale = false;
  branch = s.branch || '分离 HEAD · ' + short(s.head);
  branches = Object.assign(Object.create(null), s.branches);
  remote = Object.assign(Object.create(null), s.remote);
  tags = Object.assign(Object.create(null), s.tags);
  ({ production, dev } = prefs.get(repoKey()) || {
    production: branches.main ? 'main' : branches.master ? 'master' : 'main',
    dev: 'develop',
  });
  const workingScope = { work: true, staged: false },
    stagedScope = { work: true, staged: true };
  work = s.work;
  for (let i = 0; i < work.length; i++) {
    const f = work[i];
    decorate(f, f.staged ? stagedScope : workingScope);
    f.workIndex = i;
  }
  stashes = s.stashes;
  commits = s.commits;
  commitMap = new Map();
  for (let i = 0; i < commits.length; i++) {
    const { id, parents, msg, when, author } = commits[i];
    const c = (commits[i] = { id, parents, msg, when, author, ordinal: i, lane: 0, who: 0 });
    commitMap.set(id, c);
  }
  const author = people[ui.author]?.[0],
    byAuthor = new Map(),
    lanes = [];
  refLabels = new Map();
  function addBadge(id, label, ref, icon) {
    if (!refLabels.has(id)) refLabels.set(id, []);
    const items = refLabels.get(id);
    const badge = { label, ref, icon, cls: icon === 'Tag' ? 'amber' : tagColor(id) };
    if (ref === branch) items.unshift(badge);
    else items.push(badge);
  }
  people = [];
  function reserve(id, preferred) {
    const i = lanes.indexOf(id);
    if (i >= 0) return i;
    const empty = lanes.indexOf(null);
    const lane = preferred ?? (empty === -1 ? lanes.length : empty);
    lanes[lane] = id;
    return lane;
  }
  // Reserve the current branch for the working tree even when a different tip is newer.
  if (s.head) reserve(s.head, 0);
  for (const c of commits) {
    // Reuse known IDs and author names in the history.
    for (let j = 0; j < c.parents.length; j++) c.parents[j] = commitMap.get(c.parents[j])?.id || c.parents[j];
    c.lane = reserve(c.id);
    lanes[c.lane] = null;
    c.parents.forEach((id, k) => reserve(id, k ? undefined : c.lane));
    if (!byAuthor.has(c.author)) {
      byAuthor.set(c.author, people.length);
      people.push([
        c.author,
        Array.from(c.author).slice(0, 2).join('').toUpperCase(),
        colors[people.length % colors.length],
      ]);
    }
    c.who = byAuthor.get(c.author);
    c.author = people[c.who][0];
  }
  for (const [name, id] of Object.entries(branches)) addBadge(id, name, name, 'GitBranch');
  for (const [name, id] of Object.entries(remote))
    if (branches[name] !== id) addBadge(id, 'origin/' + name, 'origin/' + name, 'Cloud');
  for (const [name, id] of Object.entries(tags)) addBadge(id, name, 'tag/' + name, 'Tag');
  ui.author = byAuthor.has(author) ? String(byAuthor.get(author)) : '';
}
function repairView() {
  if (!snapshot) return;
  if (compact() && ui.expanded) {
    ui.expanded = false;
    if (ui.shown) ui.smallDetail = true;
  }
  if (!people[ui.author]) ui.author = '';
  if (ui.ref && !refId(ui.ref)) ui.ref = '';
  if (ui.base && !commitMap.has(ui.base)) ui.base = null;
  if (!stashes[ui.stash]) ui.stash = 0;
  if (!commits.length) {
    ui.shown = false;
    ui.selection = '';
    ui.live = false;
    if (ui.page === 'graph') ui.expanded = ui.focusCode = ui.smallDetail = false;
  } else if (!commitMap.has(ui.selection) && !ui.live) {
    ui.selection = findCommit(snapshot.head)?.id || commits[0].id;
    ui.base = null;
    ui.path = null;
  }
  if (ui.live && !work.length) {
    ui.live = false;
    ui.focusCode = false;
    ui.smallDetail = false;
  }
  if ((ui.page === 'work' && !work.length) || (ui.page === 'stash' && !stashes.length))
    ui.smallDetail = ui.focusCode = false;
}
function setBusy(on) {
  busy = on;
  document.body.toggleAttribute('data-busy', on);
  if ($('#ok')) $('#ok').disabled = on;
  if (!on) sendRestorableView();
}
async function reload(reset = false, initial, firstFiles, waited = false) {
  const item = stashes[ui.stash]?.id;
  const oldSelection = ui.selection;
  const s = initial || await call('snapshot', { limit, extraTip });
  for (const file of loadedPatches.keys()) if (file.scope?.work || file.scope?.stash) dropPatch(file);
  // Only immutable commit pairs are eligible for reuse across refreshes.
  for (const [key, list] of cache) {
    if (list.pending || list.reason || list[0]?.scope.stash) cache.delete(key);
  }
  lastCheck = performance.now();
  updateGraph(s);
  ui.stash = Math.max(
    0,
    stashes.findIndex((v) => v.id === item),
  );
  if (reset) {
    if (!s.commits.length) openPage('work');
    else {
      // Start the first immutable read before painting. Slow repositories
      // still get an interactive history after a short, bounded wait.
      if (!compact() && typeof graphConnection !== 'undefined') {
        const tip = findCommit(s.head) || commits[0];
        const first = getFiles({from:tip.parents[0],to:tip.id},true,firstFiles);
        if (firstFiles) await first.ready;
        else if (!waited && first.ready) {
          let wake;
          const deadline = new Promise(resolve => {wake=setTimeout(resolve,65)});
          await Promise.race([first.ready,deadline]);
          clearTimeout(wake);
        }
        if(graphConnection.signal.aborted)return;
      }
      home();
    }
  } else {
    render();
    if (oldSelection && oldSelection !== ui.selection) notify('原提交不在当前历史中，已定位到最近提交。');
  }
}
async function jumpToRef(action, key) {
  extraTip = action === 'filter' ? refId(key) : key;
  setBusy(true);
  try {
    await reload();
    checkpoint();
    if (action === 'filter') filter(key);
    else {
      clearFilter();
      ui.page = 'graph';
      choose(key, current().id);
    }
  } catch (e) {
    notify(e.message);
  } finally {
    setBusy(false);
  }
}
async function refresh(reset = false) {
  if (busy) return;
  setBusy(true);
  try {
    await reload(reset);
  } catch (e) {
    if (!snapshot) {
      let items = [];
      try {
        items = await call('list');
      } catch {}
      welcome(e.message, items);
    } else notify(e.message);
  } finally {
    setBusy(false);
  }
}
function decorate(f, scope) {
  f.scope = scope;
  f.key = (f.staged ? 'i:' : 'f:') + encodeURIComponent(f.path);
  return f;
}
// Details and patches are lazy. Stale responses can populate only their own object.
function redraw() {
  const input = document.activeElement,
    focus = ['query', 'message'].includes(input?.id);
  const [a, b] = focus ? [input.selectionStart, input.selectionEnd] : [];
  render();
  if (focus) {
    const el = $('#' + input.id);
    if (el) {
      el.focus({ preventScroll: true });
      el.setSelectionRange(a, b);
    }
  }
}
// Show matching graph rows immediately, but read only the settled result from Git.
let searchTimer, restoreFirstPath=null;
function deferSearchDetails() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchTimer = null;
    if (snapshot && ui.page === 'graph' && ui.shown && !ui.live && (!compact() || ui.smallDetail)) redraw();
  }, 140);
}
function getFiles(scope,opening=false,provided) {
  const key = JSON.stringify(scope);
  if (cache.has(key)) {
    const list = cache.get(key);
    cache.delete(key);
    cache.set(key, list);
    return list;
  }
  if (searchTimer && !scope.stash) return Object.assign([], { pending: true, reason: '正在筛选提交…' });
  const list = Object.assign([], { pending: true, reason: '正在读取变更文件…' });
  cache.set(key, list);
  trimFileCache();
  const active = () =>
    ui.page === 'graph' &&
    ui.shown &&
    !ui.live &&
    ui.selection === scope.to &&
    (ui.base || findCommit(ui.selection)?.parents[0]) === scope.from;
  const first = opening || !scope.stash && (!ui.path || ui.path===restoreFirstPath) && active() && !compact();
  if(!scope.stash)restoreFirstPath=null;
  const read = provided ? Promise.resolve(provided) : call('files', first ? { ...scope, withPreview: true } : scope);
  list.ready = read
    .then((data) => {
      if (cache.get(key) !== list) return;
      const entries = Array.isArray(data) ? data : data.entries;
      for(const f of entries)list.push(decorate(f,scope));
      trimFileCache();
      list.reason='';
      const available = (opening && !ui.selection) || (active() && (!ui.path || ui.path===list[0]?.key));
      if(first && data.preview && list[0] && available) {
        if(data.preview.reason) list[0].reason = data.preview.reason;
        else parsePatch(list[0], data.preview.raw);
      }
    })
    .catch((e) => (list.reason = e.message))
    .finally(() => {
      list.pending = false;
      delete list.ready;
      if (cache.get(key) !== list) return;
      if (scope.stash) {
        if (ui.page === 'stash' && stashes[ui.stash]?.id === scope.stash) redraw();
      } else if (active()) redrawDetails();
    });
  return list;
}
const changedFiles = (from, to) => getFiles({ from, to });
const stashFiles = (item) => getFiles({ stash: item.id });
// The most recently requested list always fits, even if it alone exceeds the budget.
// Older lists and their preview data leave together. A slow response cannot displace the active one.
function trimFileCache() {
  let total = 0;
  for (const list of cache.values()) total += list.length;
  while (cache.size > 1 && (cache.size > 8 || total > 160)) {
    const [key, list] = cache.entries().next().value;
    cache.delete(key);
    total -= list.length;
    for (const file of list) if (loadedPatches.has(file)) dropPatch(file);
  }
}
const loadedPatches = new Map();
function dropPatch(f) {
  loadedPatches.delete(f);
  delete f.lines;
  delete f.range;
}
function keepPatch(f, size = loadedPatches.get(f)) {
  if (!size) return;
  loadedPatches.delete(f);
  loadedPatches.set(f, size);
  let total = 0;
  for (const cost of loadedPatches.values()) total += cost;
  while (loadedPatches.size > 1 && (loadedPatches.size > 6 || total > 96 * 1024)) {
    dropPatch(loadedPatches.keys().next().value);
    total = 0;
    for (const cost of loadedPatches.values()) total += cost;
  }
}
function parsePatch(f, raw) {
  const data = readPatch(raw);
  f.lines = data;
  f.range = data.range;
  if (f.untracked) f.plus = data.plus;
  keepPatch(f, data.cost);
}
function patchBody(f) {
  if (f.binary) return empty('FileDiff', '二进制文件，无法显示文本差异。');
  if (searchTimer && !f.scope.work && !f.scope.stash) return empty('FileDiff', '正在筛选提交…');
  if (!f.pending && !f.reason && (!compact() || ui.focusCode)) {
    f.pending = true;
    const s = snapshot;
    call('patch', { ...f.scope, path: f.path, extra: f.extra, token: s.token })
      .then((data) => {
        if (
          displayedFile !== f ||
          !snapshot ||
          (f.scope.work ? s !== snapshot : !cache.get(JSON.stringify(f.scope))?.includes(f))
        )
          return;
        if (data.reason) f.reason = data.reason;
        else parsePatch(f, data.raw);
      })
      .catch((e) => (f.reason = e.message))
      .finally(() => {
        f.pending = false;
        if (
          ui.path === f.key &&
          (s === snapshot ||
            (!f.scope.work && !f.scope.stash && cache.get(JSON.stringify(f.scope))?.includes(f)))
        )
          redrawPatch(f);
      });
  }
  return empty('FileDiff', f.reason || '正在读取差异…');
}

const dialogCaption = () => repoName;
