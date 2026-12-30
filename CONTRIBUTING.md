# 参与 Git Graph Flow

[使用与安装](README.md) · [提交问题](https://github.com/alobe/dsh-git-graph-flow/issues) · [实测与复现](QA.md)

## 报告问题

请描述从打开面板到出现问题的最短操作路径，并附上期望结果、实际结果和可复现频率。注明插件、DSH、操作系统和 Git 的版本，以及使用桌面版、Web 版还是离线演示。

- **仓库发现**　用虚构名称给出目录结构、工作区根目录、扫描深度，以及是否涉及子模块或 Worktree。
- **Diff 或定位**　注明面板宽度、视图模式、自动换行状态，提供切换前后文件名和行号。区分触控板、滚轮和拖动滑轨。
- **Git 写操作**　说明操作前后的当前分支、暂存状态和已完成步骤。可用临时仓库复现，避免公开私有源码、路径、远端地址和凭据。

## 在本地开发

需要 Git 2.39+、Node.js `^22.19.0 || >=24` 和 npm。克隆仓库后在根目录执行以下命令。

```sh
npm run build
npm test
```

`npm run build` 生成离线演示 `index.html` 和 DSH 客户端 `lib/client.js`。修改 `src/` 后重新构建，把发生变化的 `lib/client.js` 随源码一起提交。`index.html` 和打包生成的 `.tgz` 已由 Git 忽略。`npm test` 会先重新构建，再执行 [Node 测试](test/)。涉及 Git 的用例使用临时仓库和本地裸远端。

### 验证安装与更新索引

1. 运行 `npm pack --dry-run`，检查包内的 `LICENSE`、`cordis.patch.yml`、`host/`、`lib/client.js`、`locale/` 和 `icon.svg`。版本约束放在 `package.json` 顶层的 `engines.dsh`。
2. 先提交准备分发的版本。在该提交上运行 `git show -s --format="%H %ct" HEAD`，取得完整提交哈希和以秒为单位的时间戳。
3. 在下一次提交中更新根目录的 `index.json`。将新记录追加到 `versions`，保留旧版的提交哈希。新记录的 `version`、`engines.dsh` 与该版本清单一致，`source.commit` 和 `publishTimestamp` 使用上一步的值。
4. 用 [DSH 官方校验器](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/packages/util/plugin-market-index/README.zh.md) 检查索引，再用独立的 DSH 配置测试固定版本的安装与卸载。

### 从哪里改

| 任务 | 代码入口 |
| --- | --- |
| 插件注册和通信 | [host/index.js](host/index.js) 注册仅宿主所有者可访问的 DSH Connection 路由。[src/client.js](src/client.js) 注册右侧栏并管理面板的消息通道。 |
| 发现与切换仓库 | [host/discovery.js](host/discovery.js) 分批扫描并校验工作区子目录。[src/repos.js](src/repos.js) 处理选择器、扫描取消和视图恢复。 |
| Git 读写 | [host/git.js](host/git.js) 读取历史、引用、工作区与补丁。[host/mutate.js](host/mutate.js) 执行写操作和多步流程。 |
| 操作与状态 | [src/live.js](src/live.js) 管理真实数据和缓存。[src/commands.js](src/commands.js) 预览并确认操作。[src/actions.js](src/actions.js) 处理交互和定位。 |
| 图谱与差异 | [src/view.js](src/view.js) 绘制图谱和文件列表。[src/diff.js](src/diff.js) 解析补丁并处理分栏、换行和虚拟滚动。 |
| 离线演示 | [src/sample.js](src/sample.js) 和 [src/demo.js](src/demo.js) 只进入演示页。[build.mjs](build.mjs) 负责组合各个构建产物。 |

### 修改时要留意的行为

- **宿主和界面**　支持 Shadow DOM、容器查询和 `setHTML` 时，面板和 DSH 共享渲染进程，Shadow DOM 用于封装样式及界面。仓库字段按文本转义，动态标记通过 `setHTML` 过滤。能力不足时使用沙箱 iframe。插件不注册自定义快捷键。
- **写入**　宿主校验工作区和目标，Git 参数分开传递。客户端只能请求已定义的操作。同一仓库有写入进行时，插件会拒绝新的写入，外部 Git 仍可能并发修改仓库。改动写入流程时，请覆盖过期状态、冲突和中途失败，确保界面能告知用户哪些步骤已经生效。
- **预览**　普通点击提交保留图谱，只更新详情。宽屏初次加载时，宿主最多等待 50 ms 以便合并返回快照与首个文件预览。超时先展示图谱，后续复用进行中的读取。切换提交时，预览若在 65 ms 内返回，详情只更新一次。窄栏、工作区和 Stash 按需读取。客户端可解压时，宿主会对达到 65,536 个 UTF-16 码元的文本补丁尝试 gzip，压缩有效时才使用压缩结果。
- **渲染**　图谱、长 Diff 和超过 64 行的文件列表仅绘制可见区域及其附近的内容。滚动时扩大缓冲，静止时释放多余图层。原生高亮只处理已渲染的代码。提交搜索立即筛选，停止输入 140 ms 后加载明细。
- **缓存**　历史文件列表最多保留 8 份、合计 160 项。Diff 最多保留 6 份，估算总预算为 96 KiB。最近一份列表和当前 Diff 可单独超出缓存预算，预览限制仍然生效。刷新会重新读取未提交内容。
- **空闲**　切回或重新聚焦时的检查在 2 秒内合并，桌面面板移入和点击共用 15 秒补查间隔。标签隐藏或页面不可见满 15 秒后卸载视图，弹窗和进行中的操作会推迟休眠。恢复时重新取数并还原选择、定位与草稿。

## 提交改动

从自己的 Fork 建分支，向 [main 提交 Pull Request](https://github.com/alobe/dsh-git-graph-flow/compare)。说明解决了什么问题、如何验证，以及尚未覆盖的场景。修复缺陷时，尽量附上能复现原问题的测试。

按改动范围选择回归场景。涉及真实 Git 写入时请使用临时仓库。

- **图谱与 Diff**　选中一条提交，打开长文件，切换统一、并排和自动换行。滚动两栏并切换文件，返回后核对行号和横向偏移。
- **多仓库**　准备同名子仓库，跨工作区扫描、中途停止并重新扫描。切换后核对仓库、分支、文件和草稿是否对应。
- **工作区与 Git Flow**　在同一文件暂存后继续编辑，核对两份 Diff。分别验证储藏恢复、正常合并及冲突中止。

### 性能改动

```sh
npm run bench
npm run bench:memory
```

前者测视图生成和空闲检查次数，后者测垃圾回收后保留的 JavaScript 数据。要评估桌面内存、CPU 和能耗，请按 [QA.md](QA.md) 的方法在相同仓库、视口和 DSH 版本下进行多轮对照，分别报告启动峰值、稳定增量和异常样本。桌面采样工具只在手动测量时运行。
