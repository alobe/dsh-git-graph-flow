// The host checks the same token again under the repository write lock.
async function execute(action, params = {}, destination = 'stay') {
  if (busy) return '操作正在进行中。';
  const inside = dialog.open;
  const token = snapshot.token;
  const shelve = inside && !!$('#shelve')?.checked;
  const was = work.find((f) => f.key === ui.path);
  if (destination !== 'stay') checkpoint();
  setBusy(true);
  try {
    const steps = await call(action, { ...params, shelve, token });
    if (action === 'commit') ui.draft = '';
    if (['stage', 'unstage', 'resolve'].includes(action)) {
      for (const key of ['other', 'staged', 'untracked']) ui.closed.delete(key);
      if (was && (params.path === was.path || params.group))
        ui.path = (action === 'unstage' ? 'f:' : 'i:') + encodeURIComponent(was.path);
    }
    try {
      await reload(destination === 'head');
      if (destination === 'stash') {
        ui.stash = 0;
        openPage('stash');
      }
      if (destination === 'work') openPage('work');
      notify(steps.join(' · '));
    } catch (e) {
      stale = true;
      notify('操作已执行，请重新刷新。' + e.message);
    }
  } catch (e) {
    let changed = false;
    try {
      if ((await call('check')) !== token) {
        await reload();
        changed = true;
      }
    } catch {
      stale = true;
    }
    if (inside && !changed) return e.message;
    dialog.close();
    modal(
      '操作未完成',
      'GitBranch',
      '<p class="error">' +
        h(e.message) +
        '</p>' +
        (changed ? note('已重新读取仓库。请核对当前分支与工作区，再决定下一步。') : ''),
    );
    return ' ';
  } finally {
    setBusy(false);
  }
}
const protect = () =>
  work.length
    ? note('工作区有 ' + work.length + ' 项更改。切换前可以先储藏，之后手动恢复。') +
      check('shelve', '先储藏全部更改，包含未跟踪文件')
    : '';
const guarded = () => (work.length && !$('#shelve')?.checked ? '请先选择储藏更改，或返回工作区提交。' : '');
function saveDialog() {
  modal(
    '储藏工作区更改',
    'Archive',
    field('stashName', '储藏说明', '', '可选，默认使用当前分支名') +
      check('include', '包含未跟踪文件', true) +
      check('keep', '保留工作区里的已暂存更改') +
      note('储藏会记录暂存区和工作区的内容。选择保留时，已暂存的内容仍可继续提交。'),
    '创建储藏',
    () =>
      execute(
        'save',
        {
          message: $('#stashName').value.trim() || 'WIP on ' + branch,
          include: $('#include').checked,
          keep: $('#keep').checked,
        },
        'stash',
      ),
  );
}
function stashAction(action) {
  const index = ui.stash,
    s = stashes[index],
    drop = action === 'drop';
  const title = { apply: '应用储藏', pop: '弹出储藏', drop: '删除储藏' }[action];
  const desc = {
    apply: '恢复到 ' + branch + '，保留储藏记录。',
    pop: '恢复到 ' + branch + '，成功后移除记录。',
    drop: '删除后无法从此列表恢复其中的更改。',
  }[action];
  modal(
    title,
    drop ? 'Trash2' : 'ArchiveRestore',
    pair('stash@{' + index + '}', s.msg) +
      pair('对象 ID', short(s.id)) +
      note(desc) +
      (!drop ? check('restore', '恢复原暂存状态') : ''),
    title,
    () => execute(action, { index, id: s.id, restore: !!$('#restore')?.checked }, drop ? 'stash' : 'work'),
    drop,
  );
}
function commitEdits(message) {
  return execute('commit', { message }, 'head');
}
function commit() {
  const staged = work.filter((f) => f.staged);
  if (!ui.draft.trim() || !staged.length) return;
  modal(
    '提交已暂存更改',
    'GitCommitHorizontal',
    pair('提交到', branch) +
      pair('提交信息', ui.draft.trim()) +
      plan(staged.map((f) => f.path)) +
      note('其余 ' + (work.length - staged.length) + ' 项更改保留在工作区。'),
    '确认提交',
    () => commitEdits(ui.draft.trim()),
  );
}
function createRef(kind, id) {
  if (!id) return notify('请先创建首次提交。');
  const tag = kind === 'tag',
    label = tag ? '标签' : '分支';
  modal(
    '新建' + label,
    tag ? 'Tag' : 'GitBranch',
    pair('基于提交', short(id)) +
      field('name', label + '名称', '', tag ? 'v1.0.0' : 'feature/new-page') +
      (!tag ? check('checkout', '创建后切换到新分支') + '<div id="branchGuard"></div>' : ''),
    '创建' + label,
    () => {
      const name = $('#name').value.trim(),
        checkout = !tag && $('#checkout').checked;
      if (checkout && guarded()) return guarded();
      return execute(kind, { name, id, checkout }, checkout ? 'head' : 'stay');
    },
  );
  if (!tag)
    $('#checkout').onchange = () => writeHTML($('#branchGuard'), $('#checkout').checked ? protect() : '');
}
function checkout(name) {
  if (name === branch) {
    home();
    return;
  }
  modal(
    '切换分支',
    'GitBranch',
    pair('当前分支', branch) + pair('切换至', name) + protect(),
    '切换分支',
    () => guarded() || execute('checkout', { name }, 'head'),
  );
}
function transplant(action, id) {
  const pick = action === 'pick',
    c = findCommit(id),
    title = pick ? '拣选提交' : '还原提交';
  modal(
    title,
    pick ? 'GitFork' : 'Undo2',
    pair('来源', short(id)) +
      pair('提交', c.msg) +
      pair('目标分支', branch) +
      note(pick ? '将改动作为一条新提交应用到当前分支。' : '将创建一条新提交撤销该改动，保留原提交。') +
      protect(),
    title,
    () => guarded() || execute(action, { id }, 'head'),
  );
}
function mergeDialog(name) {
  modal(
    '合并分支',
    'GitMerge',
    pair('来源', name) + pair('合入', branch) + note('有新提交时创建合并提交，保留两个分支。') + protect(),
    '确认合并',
    () => guarded() || execute('merge', { name }, 'head'),
  );
}
function operationDialog() {
  const op = snapshot.operation,
    files = work.filter((f) => f.conflict);
  const canProceed = op && op !== 'rebase';
  modal(
    '处理当前操作',
    'GitMerge',
    pair('操作', op || '文件冲突') +
      pair('当前分支', branch) +
      (files.length
        ? plan(files.map((f) => f.path)) + note('在编辑器中解决冲突并保存，刷新后在工作区逐个标记已解决。')
        : note('没有剩余冲突，请确认所有已暂存的修改。')) +
      (op === 'rebase' ? note('请在原工具完成或中止变基。') : '') +
      btn('inspectWork', '查看工作区', 'outline') +
      (canProceed ? btn('cancelOp', '中止当前操作…', 'dangerText') : ''),
    canProceed && !files.length ? '继续 ' + op : '',
    () => execute('continue', {}, 'head'),
  );
}
const flows = {
  feature: ['功能开发', 'GitBranch', 'quick-filter'],
  release: ['版本发布', 'Rocket', '2.5.0'],
  hotfix: ['紧急修复', 'Bug', '2.4.1'],
};
function flowMenu(at) {
  const type = branch.split('/')[0];
  popup(at, 'Git Flow', [
    branch.includes('/') && Object.hasOwn(flows, type) && ['finish:' + type, '完成 ' + branch, 'GitMerge'],
    ...Object.entries(flows).map(([key, [label, glyph]]) => ['start:' + key, label + ' · ' + key, glyph]),
    '-',
    ['flowRules', '配置分支规则', 'Settings2'],
  ]);
}
function flowRules() {
  const choices = Object.keys(branches).map((n) => [n, n]);
  const select = (id, label, value) => selectBox(id, label, [['', '请选择分支'], ...choices], value);
  modal(
    'Git Flow 分支规则',
    'Workflow',
    select('production', '生产分支', production) +
      select('dev', '开发分支', dev) +
      plan([
        'feature 从开发分支创建，完成后合入开发分支。',
        'release 从开发分支创建，完成后合入生产分支、打标签，再合回开发分支。',
        'hotfix 从生产分支创建，完成步骤与 release 相同。',
      ]) +
      note('需要两个不同的本地分支。选择在此标签页按仓库保留。'),
    '保存',
    () => {
      const p = $('#production').value,
        d = $('#dev').value;
      if (!p || !d || p === d) return '请选择两个不同的本地分支。缺少分支时请先在图谱中新建。';
      production = p;
      dev = d;
      prefs.set(repoKey(), { production, dev });
      notify('分支规则已保存');
    },
  );
}
function flowStart(type) {
  if (!branches[dev] || !branches[production]) return flowRules();
  const [label, glyph, example] = flows[type],
    base = type === 'hotfix' ? production : dev;
  modal(
    '开始' + label,
    glyph,
    field(
      'suffix',
      type === 'feature' ? '功能名称' : type === 'release' ? '版本号' : '修复名称',
      '',
      example,
    ) +
      '<div id="steps"></div>' +
      protect(),
    '创建并切换',
    () => {
      const suffix = $('#suffix').value.trim();
      if (!suffix) return '请输入分支名称。';
      return guarded() || execute('start', { type, dev, production, name: type + '/' + suffix }, 'head');
    },
  );
  const preview = () =>
    writeHTML(
      $('#steps'),
      plan([
        '从 ' + base + ' · ' + short(branches[base]) + ' 创建分支',
        '切换到 ' + type + '/' + ($('#suffix').value.trim() || '…'),
      ]),
    );
  $('#suffix').oninput = preview;
  preview();
}
function finish(type) {
  if (!branches[dev] || !branches[production]) return flowRules();
  const versioned = type !== 'feature',
    suffix = branch.split('/').slice(1).join('/');
  const tag = /^v?\d+\.\d+\.\d+/.test(suffix) ? 'v' + suffix.replace(/^v/, '') : '';
  modal(
    '完成' + flows[type][0],
    'GitMerge',
    pair('来源分支', branch) +
      (versioned ? field('version', '发布标签', tag, 'v1.0.0') : '') +
      '<div id="steps"></div>' +
      protect() +
      note('保留来源分支，不自动推送。发生冲突时停止，已完成的步骤仍然保留。'),
    '确认完成',
    () => {
      const version = $('#version')?.value.trim();
      if (versioned && !version) return '请填写版本标签。';
      return guarded() || execute('finish', { type, dev, production, version }, 'head');
    },
  );
  const preview = () =>
    writeHTML(
      $('#steps'),
      plan([
        ...(versioned
          ? ['合入 ' + production, '在 ' + production + ' 创建标签 ' + ($('#version').value.trim() || '…')]
          : []),
        '合入 ' + dev,
        '切换到 ' + dev,
      ]),
    );
  if (versioned) $('#version').oninput = preview;
  preview();
}
function remoteAction(action) {
  const push = action === 'push',
    known = !!remote[branch];
  modal(
    push ? '推送分支' : '拉取分支',
    push ? 'ArrowUp' : 'ArrowDown',
    pair('本地分支', branch) +
      pair('远程分支', 'origin/' + branch) +
      note(
        push
          ? known
            ? '按最近获取的记录，领先 ' +
              snapshot.ahead +
              ' 条，落后 ' +
              snapshot.behind +
              ' 条。仅常规推送。'
            : '推送同名分支并设置上游。'
          : '仅允许快进更新，分叉时停止。',
      ) +
      (push ? '' : protect()),
    push ? '确认推送' : '确认拉取',
    () => (!push && guarded()) || execute(action, {}, push ? 'stay' : 'head'),
  );
}
function commandAction(a, key, at) {
  switch (a) {
    case 'track': {
      const id = remote[key];
      if (!id || Object.hasOwn(branches, key)) return true;
      modal(
        '创建跟踪分支并切换',
        'GitBranch',
        pair('当前分支', branch) +
          pair('远程分支', 'origin/' + key) +
          pair('新建本地分支', key) +
          note('从最近获取的 ' + short(id) + ' 创建分支并设置上游。不会自动拉取或推送。') +
          protect(),
        '创建并切换',
        () => guarded() || execute('track', { name: key, id }, 'head'),
      );
      break;
    }
    case 'repo':
      chooseWorkspace(at);
      break;
    case 'workspace':
      switchRepository({id:key,folder:''});
      break;
    case 'older':
      limit = Math.min(limit + 200, 3000);
      refresh();
      break;
    case 'refresh':
      refresh();
      break;
    case 'fetch':
      execute('fetch');
      break;
    case 'operation':
      operationDialog();
      break;
    case 'inspectWork':
      dialog.close();
      changePage('work');
      break;
    case 'cancelOp':
      modal(
        '中止 ' + snapshot.operation,
        'Undo2',
        note('放弃当前操作中的冲突解决进度。之前完成的合并与标签仍会保留。'),
        '中止当前操作',
        () => execute('abort', {}, 'head'),
        true,
      );
      break;
    case 'stage': {
      const f = work[+key];
      if (f.conflict)
        modal(
          '标记冲突已解决',
          'GitMerge',
          pair('文件', f.path) + note('请确认已在编辑器中处理并保存所有冲突。本操作会暂存当前文件。'),
          '标记已解决',
          () => execute('resolve', { path: f.path }),
        );
      else execute(f.staged ? 'unstage' : 'stage', { path: f.path });
      break;
    }
    case 'all':
      execute(key === 'staged' ? 'unstage' : 'stage', { group: key });
      break;
    case 'compare':
      if (commits.length > 1) return false;
      notify('至少需要两次提交才能比较。');
      break;
    case 'filter':
    case 'vs':
      if (!key || findCommit(a === 'filter' ? refId(key) : key)) return false;
      jumpToRef(a, key);
      break;
    default:
      return false;
  }
  return true;
}
