// The host alone resolves paths. The sidebar stores workspace IDs and relative
// paths. Never put a patch, status, draft or absolute path into localStorage.
const panelSignal = () =>
  typeof graphConnection === 'undefined' ? { aborted: false } : graphConnection.signal;
const repoSettings = { depth: 3, recent: [], stars: [], last: [] };
const discovered = new Map(),
  summaries = new Map();
let picker,
  pickerGeneration = 0;
const idOf = (r) => repoKey(r.id, r.folder);
const currentRepo = (r) => !!snapshot && idOf(r) === repoKey();
function loadRepoSettings(value = {}) {
  if (Number.isInteger(value.depth) && value.depth >= 1 && value.depth <= 12)
    repoSettings.depth = value.depth;
  for (const key of ['recent', 'stars', 'last']) {
    if (Array.isArray(value[key]))
      repoSettings[key] = value[key]
        .filter(
          (r) => r && typeof r.id === 'string' && typeof r.folder === 'string' && r.folder.length <= 4096,
        )
        .slice(0, 32)
        .map(({ id, folder }) => ({ id, folder }));
  }
}
function saveRepoSettings() {
  call('saveRepos', { value: repoSettings }).catch(() => {});
}
function rememberRepository(explicit) {
  if (!workspace) return;
  const ref = { id: workspace, folder };
  if (!explicit) {
    const last = repoSettings.last.find((r) => r.id === workspace);
    if (!folder && !last) return;
    if (last?.folder === folder && repoSettings.recent[0] && idOf(repoSettings.recent[0]) === repoKey())
      return;
  }
  repoSettings.last = repoSettings.last.filter((r) => r.id !== workspace);
  if (folder) repoSettings.last.unshift(ref);
  repoSettings.last.length = Math.min(24, repoSettings.last.length);
  repoSettings.recent = [ref, ...repoSettings.recent.filter((r) => idOf(r) !== repoKey())].slice(0, 6);
  saveRepoSettings();
}
function saveRepositoryView() {
  if (!snapshot) return;
  const key = repoKey();
  rememberScroll();
  if (ui.draft) drafts.set(key, ui.draft);
  else drafts.delete(key);
  repositoryViews.delete(key);
  const { draft, ...state } = ui;
  repositoryViews.set(key, {
    state: { ...state, drawer: false },
    selection: view(),
    limit,
    extraTip,
    firstPath:
      displayedFile && [...cache.values()].some((list) => list[0] === displayedFile) ? ui.path : null,
    trail: trail.slice(-16),
    forward: forward.slice(-16),
    lastView: { ...lastView },
    scrolls: [...scrolls].slice(-48),
    sidebar: $('.leftScroll')?.scrollTop || 0,
    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',
  });
  if (repositoryViews.size > 10) repositoryViews.delete(repositoryViews.keys().next().value);
}
function restoreRepositoryView(saved) {
  restoreFirstPath = saved.firstPath;
  Object.assign(ui, saved.state, { draft: drafts.get(repoKey()) || '' });
  trail.push(...saved.trail);
  forward.push(...saved.forward);
  Object.assign(lastView, saved.lastView);
  for (const [k, v] of saved.scrolls) scrolls.set(k, v);
  if (saved.height) {
    root.dataset.resized = 'yes';
    root.style.setProperty('--detail', saved.height);
  }
  const { authorName, stashId } = saved.selection;
  if (authorName != null) {
    const i = people.findIndex((p) => p[0] === authorName);
    ui.author = i < 0 ? '' : String(i);
  }
  if (stashId)
    ui.stash = Math.max(
      0,
      stashes.findIndex((s) => s.id === stashId),
    );
  setDensity();
  if (!compact()) ui.smallDetail = false;
  else if (ui.focusCode) ui.smallDetail = true;
  render();
  const sidebar = $('.leftScroll');
  if (sidebar) sidebar.scrollTop = saved.sidebar;
}
// Validate the new target and read its snapshot first. A missing folder
// must not discard the old review or leave an operation targeting the wrong repo.
async function switchRepository(ref) {
  if (busy) return;
  if (currentRepo(ref)) {
    hideRepositories();
    return;
  }
  const from = picker;
  if (from) stopScan(from);
  const key = idOf(ref),
    saved = repositoryViews.get(key);
  setBusy(true);
  try {
    const result = await call('selectRepo', {
      workspace: ref.id,
      folder: ref.folder,
      withPreview: !saved && !compact(),
      limit: saved?.limit,
      extraTip: saved?.extraTip,
    });
    if (panelSignal().aborted || from !== picker) return;
    if (result.id !== ref.id || result.folder !== ref.folder || !result.snapshot)
      throw Error('仓库选择已变化，请重试。');
    saveRepositoryView();
    hideRepositories();
    releaseRepository();
    root.style.removeProperty('--detail');
    delete root.dataset.resized;
    workspace = ref.id;
    folder = ref.folder;
    ui.draft = drafts.get(key) || '';
    if (saved) {
      repositoryViews.delete(key);
      limit = saved.limit;
      extraTip = saved.extraTip;
      lastCheck = performance.now();
      updateGraph(result.snapshot);
      restoreRepositoryView(saved);
    } else {
      setDensity();
      await reload(true, result.snapshot, result.firstFiles, true);
    }
    rememberRepository(true);
  } catch (e) {
    const message = '无法打开仓库。' + e.message;
    if (picker) {
      picker.message = message;
      picker.error = message;
      paintRepos(picker);
    } else if (snapshot) notify(message);
    else welcome(message);
  } finally {
    setBusy(false);
  }
}
function stopScan(p) {
  const job = p.job;
  if (!job) return;
  p.job = null;
  if (job.cursor) call('cancelScan', { workspace: job.id, cursor: job.cursor }).catch(() => {});
  p.message = '已停止扫描，保留已发现的仓库';
}
function hideRepositories() {
  pickerGeneration++;
  if (!picker) return;
  summaries.clear();
  stopScan(picker);
  clearTimeout(picker.hover);
  picker.box.remove();
  picker = null;
}
function repositoryOutside(target) {
  if (picker && snapshot && !busy && !picker.box.contains(target) && !target.closest('[data-do="repo"]'))
    hideRepositories();
}
const repoPath = (w, r) => w.path.replace(/[\\/]$/, '') + (r.folder ? '/' + r.folder : '');
function dedupeGroups(items, groups, id) {
  const seen = new Set(),
    result = new Map();
  // Prefer the selected workspace when the same real directory is also
  // registered independently. Distinct worktrees remain distinct entries.
  for (const w of [...items].sort((a, b) => Number(b.id === id) - Number(a.id === id))) {
    const rows = [];
    for (const r of groups.get(w.id) || []) {
      const path = repoPath(w, r);
      if (seen.has(path)) continue;
      seen.add(path);
      rows.push({
        ...r,
        id: w.id,
        name: r.name || r.folder.split('/').pop() || w.title,
        workspaceTitle: w.title,
      });
    }
    result.set(w.id, rows);
  }
  return result;
}
function repoGroups(p) {
  const groups = new Map();
  for (const w of p.items) {
    const known = discovered.get(w.id);
    const rows = known?.path === w.path ? known.rows.slice() : [];
    const add = (r) => {
      if (!rows.some((v) => v.folder === r.folder)) rows.push(r);
    };
    if (w.root) add({ folder: '', name: w.title });
    if (snapshot && workspace === w.id) add({ folder, name: snapshot.name });
    if (!known)
      for (const r of [...repoSettings.stars, ...repoSettings.recent]) if (r.id === w.id && r.folder) add(r);
    groups.set(
      w.id,
      rows.sort((a, b) => a.folder.localeCompare(b.folder)),
    );
  }
  return dedupeGroups(p.items, groups, workspace);
}
async function scanRepositories(p, targets, auto = false) {
  stopScan(p);
  const job = (p.job = { visited: 0, skipped: 0, limited: false, errors: [], last: performance.now() });
  const found = new Set();
  p.message = '正在扫描…';
  paintRepos(p);
  for (const w of targets) {
    if (p.job !== job) return;
    const rows = [];
    job.id = w.id;
    job.drawn = 0;
    p.folded.delete(w.id);
    let page,
      previous = 0;
    try {
      do {
        page = await call('scan', { workspace: w.id, depth: repoSettings.depth, cursor: job.cursor });
        if (p.job !== job || panelSignal().aborted) {
          if (page.cursor) call('cancelScan', { workspace: w.id, cursor: page.cursor }).catch(() => {});
          return;
        }
        job.cursor = page.cursor;
        job.visited += page.visited - previous;
        previous = page.visited;
        for (const row of page.items) found.add(repoPath(w, row));
        rows.push(...page.items);
        discovered.set(w.id, { path: w.path, rows });
        if (!page.cursor) {
          job.skipped += page.skipped;
          job.limited ||= page.limited;
          w.root = rows.some((v) => !v.folder);
        }
        // Paint large scans at most eight times a second. A short scan needs
        // just its final result. Do not parse all rows again for a counter.
        if ((page.cursor || w !== targets.at(-1)) && performance.now() - job.last >= 125) {
          p.message = '正在扫描 ' + w.title + ' · ' + job.visited + ' 个目录';
          if (rows.length !== job.drawn || !page.cursor) paintRepos(p);
          else if (!p.box.querySelector('.repoQuery').value)
            p.box.querySelector('.repoHint').textContent = p.message;
          job.drawn = rows.length;
          job.last = performance.now();
        }
      } while (job.cursor);
    } catch (e) {
      if (p.job !== job) return;
      job.errors.push(w.title + ' · ' + e.message);
      job.cursor = undefined;
    }
  }
  if (p.job !== job) return;
  p.job = null;
  const count = found.size;
  p.message =
    (count ? '发现 ' + count + ' 个仓库' : '未发现仓库，可调高扫描深度') +
    ' · ' +
    job.visited +
    ' 个目录' +
    (job.skipped ? ' · 跳过 ' + job.skipped + ' 个不可读目录' : '') +
    (job.limited ? ' · 已达扫描上限，请缩小工作区' : '') +
    (job.errors.length ? ' · ' + job.errors.join(' / ') : '');
  if (
    auto &&
    !snapshot &&
    count === 1 &&
    !job.skipped &&
    !job.limited &&
    !job.errors.length &&
    !p.interacted
  ) {
    const id = targets[0].id;
    await switchRepository({ id, folder: discovered.get(id).rows[0].folder });
  } else paintRepos(p);
}
const starGlyph =
  '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/></svg>';
function repoStatus(r) {
  const s = currentRepo(r) ? { branch, changes: work.length } : summaries.get(idOf(r));
  return s
    ? '<span class="repoBranch">' +
        icon('GitBranch', 13) +
        '<span class="truncate">' +
        h(s.branch) +
        '</span></span>' +
        (s.changes ? tiny(s.changes) : '')
    : '';
}
function repositoryRow(p, r, shortcut = false) {
  const idx = p.refs.push(r) - 1;
  const active = currentRepo(r),
    starred = repoSettings.stars.some((v) => idOf(v) === idOf(r));
  const path = (shortcut ? r.workspaceTitle + ' / ' : '') + (r.folder || '工作区根目录');
  const type = r.kind === 'worktree' ? 'Worktree' : r.kind === 'submodule' ? '子模块' : '';
  return (
    '<div class="repoRow' +
    (active ? ' active' : '') +
    '" data-row-id="' +
    idx +
    '">' +
    '<button type="button" class="repoChoice" data-pick="' +
    idx +
    '" aria-label="' +
    h((active ? '当前仓库 ' : '打开仓库 ') + r.workspaceTitle + ' / ' + (r.folder || r.name)) +
    '" aria-pressed="' +
    active +
    '">' +
    (active ? icon('Check', 16) : icon('FolderGit2', 16)) +
    '<span class="repoDesc"><strong class="truncate">' +
    h(r.name) +
    '</strong><small class="truncate" title="' +
    h(path) +
    '">' +
    h(path) +
    '</small></span>' +
    (type ? '<small class="repoType">' + type + '</small>' : '') +
    '<span class="repoMeta">' +
    repoStatus(r) +
    '</span></button>' +
    '<button class="ico repoStar" type="button" data-star="' +
    idx +
    '" aria-label="' +
    h((starred ? '取消收藏 ' : '收藏 ') + path) +
    '" aria-pressed="' +
    starred +
    '">' +
    starGlyph +
    '</button></div>'
  );
}
function paintRepos(p) {
  if (picker !== p) return;
  const field = p.box.querySelector('.repoQuery'),
    needle = field.value.trim().toLowerCase();
  const match = (r) =>
    !needle || [r.name, r.folder, r.workspaceTitle].some((x) => x.toLowerCase().includes(needle));
  p.groups = repoGroups(p);
  p.refs = [];
  const index = new Map();
  if (!needle && (repoSettings.stars.length || repoSettings.recent.length)) {
    for (const rows of p.groups.values()) for (const r of rows) index.set(idOf(r), r);
  }
  const section = (title, list) => {
    const refs = list.map((r) => index.get(idOf(r))).filter(Boolean);
    return refs.length
      ? '<h3 class="repoSection">' + title + '</h3>' + refs.map((r) => repositoryRow(p, r, true)).join('')
      : '';
  };
  const stars = new Set(repoSettings.stars.map(idOf));
  let markup = needle
    ? ''
    : section('收藏', repoSettings.stars) +
      section(
        '最近使用',
        repoSettings.recent.filter((r) => !stars.has(idOf(r)) && !currentRepo(r)).slice(0, 3),
      );
  let hits = 0;
  for (const [i, w] of p.items.entries()) {
    const rows = p.groups.get(w.id).filter(match);
    if (needle && !rows.length) continue;
    hits += rows.length;
    const folded = !needle && p.folded.has(w.id),
      n = p.sizes.get(w.id) || 24;
    markup +=
      '<div class="repoGroup"><button type="button" class="repoFold" data-fold="' +
      i +
      '" aria-expanded="' +
      !folded +
      '" title="' +
      h(w.path) +
      '">' +
      icon(folded ? 'ChevronRight' : 'ChevronDown', 14) +
      '<span class="truncate">' +
      h(w.title) +
      '</span>' +
      (w.active ? '<small>当前会话</small>' : '') +
      (rows.length || discovered.has(w.id) ? tiny(rows.length) : '') +
      '</button>' +
      '<button type="button" data-scan="' +
      i +
      '" class="repoScanOne" aria-label="' +
      h('扫描 ' + w.title + ' 的子目录') +
      '" ' +
      (p.job ? 'disabled' : '') +
      '>' +
      icon('RefreshCw', 13) +
      ' 扫描</button></div>';
    if (folded) continue;
    if (rows.length) {
      markup += rows
        .slice(0, n)
        .map((r) => repositoryRow(p, r))
        .join('');
      if (rows.length > n)
        markup +=
          '<button type="button" class="repoMore" data-more="' +
          i +
          '">再显示 ' +
          Math.min(rows.length - n, 24) +
          ' 个仓库</button>';
    } else
      markup +=
        '<div class="repoEmpty">' +
        (p.job?.id === w.id
          ? '正在查找仓库…'
          : discovered.has(w.id)
            ? '未找到仓库，可增加扫描深度'
            : '点击扫描查找子目录中的仓库') +
        '</div>';
  }
  const body = p.box.querySelector('.repoResults');
  const top = body.scrollTop;
  writeHTML(
    body,
    markup ||
      '<div class="repoEmpty">' +
        (needle ? '没有匹配的仓库，试试相对路径' : '请先在 DSH 添加工作区') +
        '</div>',
  );
  body.scrollTop = top;
  const all = p.box.querySelector('[data-all]'),
    scan = p.box.querySelector('[data-current]');
  all.disabled = !!p.job || !p.items.length;
  scan.textContent = p.job ? '停止扫描' : '扫描子目录';
  scan.disabled = !p.items.length;
  p.box.querySelector('.repoDepth').disabled = !!p.job;
  p.box.querySelector('.repoHint').textContent =
    p.error || (needle ? '匹配 ' + hits + ' 个仓库' : p.message || '选择仓库即可切换，当前会话保持不变');
}
function previewRepository(p, row) {
  clearTimeout(p.hover);
  if (!row) return;
  const ref = p.refs[+row.dataset.rowId];
  if (!ref || currentRepo(ref) || summaries.has(idOf(ref))) return;
  p.hover = setTimeout(async () => {
    if (!row.isConnected || picker !== p || p.job || busy || !visible) return;
    try {
      const summary = await call('summary', { workspace: ref.id, folder: ref.folder });
      if (picker !== p || !row.isConnected) return;
      if (summaries.size >= 24) summaries.delete(summaries.keys().next().value);
      summaries.set(idOf(ref), summary);
      writeHTML(row.querySelector('.repoMeta'), repoStatus(ref));
    } catch {}
  }, 180);
}
function pickerClick(p, event) {
  const button = event.target.closest('button');
  if (!button || busy || picker !== p) return;
  const d = button.dataset;
  p.interacted = true;
  p.error = '';
  if ('dismissPicker' in d) {
    hideRepositories();
    return;
  }
  if ('pick' in d) {
    switchRepository(p.refs[+d.pick]);
    return;
  }
  if ('star' in d) {
    const r = p.refs[+d.star],
      idx = repoSettings.stars.findIndex((v) => idOf(v) === idOf(r));
    if (idx >= 0) repoSettings.stars.splice(idx, 1);
    else if (repoSettings.stars.length < 32) repoSettings.stars.unshift({ id: r.id, folder: r.folder });
    else p.message = '最多可收藏 32 个仓库';
    saveRepoSettings();
  }
  if ('fold' in d) {
    const w = p.items[+d.fold];
    if (p.folded.has(w.id)) p.folded.delete(w.id);
    else p.folded.add(w.id);
  }
  if ('more' in d) {
    const w = p.items[+d.more];
    p.sizes.set(w.id, (p.sizes.get(w.id) || 24) + 24);
  }
  if ('current' in d && p.job) {
    stopScan(p);
    paintRepos(p);
    return;
  }
  if ('all' in d || 'scan' in d || 'current' in d) {
    const targets =
      'all' in d ? p.items : [p.items[+d.scan] || p.items.find((w) => w.id === workspace) || p.items[0]];
    p.box.querySelector('.repoQuery').value = '';
    summaries.clear();
    scanRepositories(p, targets);
    return;
  }
  paintRepos(p);
}
async function chooseWorkspace(at, items, auto = false) {
  if (picker && snapshot) {
    hideRepositories();
    return;
  }
  hideRepositories();
  const generation = pickerGeneration;
  try {
    items = items || (await call('catalog'));
    if (panelSignal().aborted || generation !== pickerGeneration || busy) return;
    const paths = new Map(items.map((w) => [w.id, w.path]));
    for (const [id, cached] of discovered) if (paths.get(id) !== cached.path) discovered.delete(id);
    closeMenu();
    hideTip();
    summaries.clear();
    const pinned = workspace || items.find((w) => w.active)?.id || items[0]?.id;
    items.sort((a, b) => Number(b.id === pinned) - Number(a.id === pinned));
    const box = document.createElement('section');
    box.className = 'repoFinder' + (snapshot ? ' floating' : ' standalone');
    box.setAttribute('aria-label', '仓库选择器');
    const p = (picker = {
      box,
      items,
      folded: new Set(items.filter((w) => w.id !== pinned).map((w) => w.id)),
      sizes: new Map(),
    });
    writeHTML(
      box,
      '<div class="repoHeading">' +
        icon('FolderGit2', 19) +
        '<h2>' +
        (snapshot ? '切换仓库' : '选择 Git 仓库') +
        '</h2><span class="spacer"></span>' +
        (snapshot
          ? '<button type="button" class="ico" aria-label="关闭仓库选择器" data-dismiss-picker>' +
            icon('X', 16) +
            '</button>'
          : '') +
        '</div>' +
        '<label class="repoSearch">' +
        icon('Search', 16) +
        '<input type="search" class="repoQuery" aria-label="搜索仓库名称或路径" placeholder="搜索仓库名称或路径" autocomplete="off"></label>' +
        '<div class="repoResults"></div><div role="status" class="repoHint"></div>' +
        '<div class="repoControls"><label>深度 <select class="repoDepth" aria-label="扫描深度">' +
        Array.from(
          { length: 12 },
          (_, i) =>
            '<option value="' +
            (i + 1) +
            '" ' +
            (repoSettings.depth === i + 1 ? 'selected' : '') +
            '>' +
            (i + 1) +
            ' 层</option>',
        ).join('') +
        '</select></label><span class="spacer"></span><button type="button" class="outline" data-all>扫描全部工作区</button>' +
        '<button type="button" class="primary" data-current>扫描子目录</button></div>',
    );
    if (snapshot) {
      document.body.append(box);
      const r = at ? panelRect(at) : { left: 10, bottom: 60, top: 50 };
      box.style.left = Math.max(6, Math.min(r.left, innerWidth - box.offsetWidth - 6)) + 'px';
      box.style.top = Math.max(6, Math.min(r.bottom + 6, innerHeight - box.offsetHeight - 6)) + 'px';
    } else {
      root.className = 'welcome repoWelcome';
      root.replaceChildren(box);
    }
    const query = box.querySelector('.repoQuery');
    query.addEventListener('input', () => {
      p.interacted = true;
      if (p.error) p.message = p.error = '';
      paintRepos(p);
    });
    box.querySelector('.repoDepth').addEventListener('change', (e) => {
      p.interacted = true;
      repoSettings.depth = +e.target.value;
      saveRepoSettings();
      p.message = '扫描深度已设为 ' + repoSettings.depth + ' 层，点击扫描生效';
      paintRepos(p);
    });
    box.addEventListener('click', (e) => pickerClick(p, e));
    box.addEventListener('pointerover', (e) => {
      const row = e.target.closest('.repoRow');
      if (row !== e.relatedTarget?.closest?.('.repoRow')) previewRepository(p, row);
    });
    box.addEventListener('pointerleave', () => clearTimeout(p.hover));
    box.addEventListener('focusin', (e) => previewRepository(p, e.target.closest('.repoRow')));
    const active = items.find((w) => w.id === workspace);
    if (auto && active && visible) await scanRepositories(p, [active], true);
    else paintRepos(p);
    if (snapshot && picker === p) query.focus({ preventScroll: true });
  } catch (e) {
    if (snapshot) notify(e.message);
    else welcome(e.message);
  }
}
