// Every write is a named operation over a newly read snapshot. No raw argv from the UI.
export async function mutate(git, s, q, oid, safePath) {
  const { action, name, message } = q;
  const steps = [];
  async function step(label, args) {
    await git(args);
    steps.push(label);
  }
  function local(ref) {
    if (typeof ref !== 'string' || ref.startsWith('-') || !Object.hasOwn(s.branches, ref))
      throw Error('找不到本地分支，请刷新后重试。');
    return ref;
  }
  function attached() {
    if (!s.branch) throw Error('当前为分离 HEAD。请先新建或切换到本地分支。');
  }
  async function validate(ref, tag = false) {
    if (
      typeof ref !== 'string' ||
      !ref ||
      ref.length > 160 ||
      /^[-@]|^HEAD$|^(tag|origin)\//.test(ref) ||
      Object.hasOwn(tag ? s.tags : s.branches, ref)
    )
      throw Error('分支或标签名称无效或已存在。');
    try {
      await git(['check-ref-format', (tag ? 'refs/tags/' : 'refs/heads/') + ref]);
    } catch {
      throw Error('请输入有效的分支或标签名称。');
    }
  }
  async function save(msg, include = true, keep = false) {
    if (!s.head) throw Error('首次提交之前不能创建储藏。');
    if (!s.work.some((f) => (include || !f.untracked) && (!keep || !f.staged)))
      throw Error('当前选项下没有可储藏的更改。');
    await step('已储藏工作区更改', [
      'stash',
      'push',
      ...(include ? ['--include-untracked'] : []),
      ...(keep ? ['--keep-index'] : []),
      '-m',
      msg,
    ]);
  }
  async function protect() {
    if (s.work.length) {
      if (q.shelve !== true) throw Error('请先提交或储藏工作区更改。');
      await save('Git Graph · ' + (s.branch || s.head.slice(0, 8)));
      if (await git(['status', '--porcelain', '-z'])) throw Error('仍有未保存的更改，已停止。');
    }
  }
  const switchTo = (ref) => step('已切换到 ' + ref, ['switch', '--no-guess', '--', local(ref)]);
  const merge = (from, to) =>
    step('已将 ' + from + ' 合入 ' + to, [
      'merge',
      '--no-ff',
      '--no-edit',
      '--',
      'refs/heads/' + local(from),
    ]);
  const label = (ref, id) => step('已创建标签 ' + ref, ['tag', '--', ref, oid(id)]);
  const commitId = async (id) => {
    await git(['cat-file', '-e', oid(id) + '^{commit}']);
    return id;
  };
  function text(value) {
    if (typeof value !== 'string' || !value.trim() || value.length > 16000 || value.includes('\0'))
      throw Error('请填写有效说明。');
    return value.trim();
  }
  const conflicts = s.work.some((f) => f.conflict);
  if ((s.operation || conflicts) && !['stage', 'resolve', 'continue', 'abort'].includes(action))
    throw Error('请先处理当前冲突或未完成的操作。');
  if (s.operation === 'rebase') throw Error('正在变基，请先在原工具完成或中止变基。');
  try {
    switch (action) {
      case 'stage':
      case 'unstage':
      case 'resolve': {
        const undo = action === 'unstage';
        const chosen = s.work.filter(
          (f) =>
            !!f.staged === undo &&
            (q.group
              ? q.group === 'staged'
                ? undo
                : q.group === 'untracked'
                  ? f.untracked
                  : q.group === 'other' && !f.untracked && !f.conflict
              : f.path === q.path),
        );
        if (!chosen.length || chosen.some((f) => !!f.conflict !== (action === 'resolve')))
          throw Error('请逐个确认已解决的冲突文件。');
        const paths = chosen.map((f) => safePath(f.path));
        const cmd = !undo ? ['add'] : s.head ? ['restore', '--staged'] : ['rm', '--cached'];
        await step((undo ? '已取消暂存 ' : '已暂存 ') + paths.length + ' 个文件', [
          '--literal-pathspecs',
          ...cmd,
          '--',
          ...paths,
        ]);
        break;
      }
      case 'commit':
        attached();
        if (!s.work.some((f) => f.staged)) throw Error('请先暂存要提交的更改。');
        await step('已提交到 ' + s.branch, ['commit', '-m', text(message)]);
        break;
      case 'save':
        await save(text(message), q.include === true, q.keep === true);
        break;
      case 'drop':
      case 'apply':
      case 'pop': {
        const i = q.index,
          ref = 'stash@{' + i + '}';
        if (
          !Number.isInteger(i) ||
          s.stashes[i]?.id !== oid(q.id) ||
          (await git(['rev-parse', '--verify', ref])).trim() !== q.id
        )
          throw Error('储藏列表已更改，请刷新。');
        if (action !== 'drop')
          await step('已应用储藏', ['stash', 'apply', ...(q.restore ? ['--index'] : []), q.id]);
        if (action !== 'apply') {
          if ((await git(['rev-parse', '--verify', ref])).trim() !== q.id)
            throw Error('储藏顺序改变，已保留原记录。');
          await step('已移除 ' + ref, ['stash', 'drop', ref]);
        }
        break;
      }
      case 'tag':
        await validate(name, true);
        await label(name, await commitId(q.id));
        break;
      case 'new': {
        await validate(name);
        const id = await commitId(q.id);
        if (q.checkout) await protect();
        await step('已创建 ' + name, q.checkout ? ['switch', '-c', name, id] : ['branch', '--', name, id]);
        break;
      }
      case 'track':
        await validate(name);
        if (!Object.hasOwn(s.remote, name) || s.remote[name] !== oid(q.id))
          throw Error('远程分支已变化，请刷新。');
        await protect();
        await step('已创建跟踪分支 ' + name, [
          'switch',
          '--track',
          '-c',
          name,
          'refs/remotes/origin/' + name,
        ]);
        break;
      case 'checkout':
        local(name);
        await protect();
        await switchTo(name);
        break;
      case 'merge':
        attached();
        local(name);
        await protect();
        await merge(name, s.branch);
        break;
      case 'pick':
      case 'revert': {
        attached();
        const id = await commitId(q.id);
        await protect();
        await step(action === 'pick' ? '已拣选提交' : '已还原提交', [
          action === 'pick' ? 'cherry-pick' : 'revert',
          '--no-edit',
          id,
        ]);
        break;
      }
      case 'continue':
      case 'abort': {
        if (!['merge', 'cherry-pick', 'revert'].includes(s.operation))
          throw Error('没有可继续或中止的操作。');
        if (action === 'continue' && conflicts) throw Error('还有尚未解决的冲突。');
        await step(action === 'abort' ? '已中止当前操作' : '已完成当前操作', [s.operation, '--' + action]);
        break;
      }
      case 'start':
      case 'finish': {
        const type = q.type;
        if (!['feature', 'release', 'hotfix'].includes(type)) throw Error('未知的 Git Flow 类型');
        const prod = local(q.production),
          dev = local(q.dev);
        if (dev === prod) throw Error('开发分支和生产分支不能相同。');
        if (action === 'start') {
          if (typeof name !== 'string' || !name.startsWith(type + '/')) throw Error('分支前缀与流程不符。');
          await validate(name);
          await protect();
          await step('已切换到 ' + name, ['switch', '-c', name, s.branches[type === 'hotfix' ? prod : dev]]);
        } else {
          const source = local(s.branch);
          if (!source.startsWith(type + '/') || source === prod || source === dev)
            throw Error('请确认当前分支与流程匹配。');
          if (type !== 'feature') await validate(q.version, true);
          await protect();
          if (type !== 'feature') {
            await switchTo(prod);
            await merge(source, prod);
            await label(q.version, (await git(['rev-parse', 'HEAD'])).trim());
          }
          await switchTo(dev);
          await merge(source, dev);
        }
        break;
      }
      case 'fetch':
        await step('已获取 origin', ['fetch', 'origin']);
        break;
      case 'pull':
      case 'push': {
        attached();
        local(s.branch);
        const ref = 'refs/heads/' + s.branch;
        if (action === 'pull') {
          await protect();
          await step('已快进更新 ' + s.branch, ['pull', '--ff-only', '--no-rebase', 'origin', ref]);
        } else
          await step('已推送 ' + s.branch, [
            'push',
            ...(!s.remote[s.branch] ? ['--set-upstream'] : []),
            'origin',
            ref + ':' + ref,
          ]);
        break;
      }
      default:
        throw Error('不支持的操作。');
    }
    return steps;
  } catch (err) {
    if (steps.length)
      throw Error(steps.join('。') + '。\n后续步骤中止，已完成的操作仍然保留。\n' + err.message);
    throw err;
  }
}
