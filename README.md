# Git Graph Flow for DeepSeek Harness

**Git Graph Flow** 是 DeepSeek Harness（DSH）的 Git 图谱插件。在右侧栏选中提交，就能浏览变更文件和代码差异。切到另一个仓库处理问题，再切回来，可以从上次看到的那一行继续。

[安装到 DSH](#安装到-dsh) · [多仓库](#多仓库) · [日常操作](#日常操作) · [Git Flow](#git-flow) · [常见问题](#常见问题) · [参与开发](#参与开发) · [MIT 许可证](LICENSE)

![示例仓库 orbit-web 的提交图谱，下方同时显示所选提交的三个变更文件与 search.ts 的代码差异](https://raw.githubusercontent.com/alobe/dsh-git-graph-flow/main/docs/images/graph.png)

*离线示例仓库* · [并排 Diff](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/diff-dark.png) · [工作区与暂存](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/work.png) · [Stash](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/stash.png) · [发布分支](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/flow.png)

## 安装到 DSH

打开 DSH 侧栏的 **插件**，点 **添加插件**，粘贴下面的 Git 地址。也可以从按钮旁的下拉菜单选择「安装第三方插件」。

```text
https://github.com/alobe/dsh-git-graph-flow.git
```

1. 核对仓库为 `alobe/dsh-git-graph-flow`，点「安装」。安装完成后按提示启用 **Git Graph Flow**。如果提示重启，请重启 DSH。
2. 打开一个包含 Git 仓库的工作区，进入会话，点 **右侧栏 → 新标签页（＋）→ Git Graph**。
3. 选中一条提交，再点变更文件查看 Diff。工作区包含多个项目时，点仓库名[选择或扫描仓库](#多仓库)。

**运行要求**　DSH `>=0.3.0-rc.5 <0.4.0`，本机 Git 2.39+。仓库已包含构建好的客户端，无需手动克隆、打包或授权构建脚本。插件通过 GitHub 分发，请使用完整地址。只填包名会查询 npm。

> 插件使用本机 Git 操作真实仓库。请只安装信任的来源，写入前核对顶部的仓库名和当前分支。

### 从「发现」安装指定版本

如果希望跟随本项目发布的固定版本，选择此方式即可。已从 Git 地址直接安装的用户无需重复安装。

1. 在 **插件 → 实验性插件** 中开启「自定义插件索引」。
2. 进入 **插件 → 发现 → 添加索引源**。如果已有索引，打开索引菜单，选择「管理索引源」。
3. 粘贴仓库地址 `https://github.com/alobe/dsh-git-graph-flow.git`，保留默认分支和默认索引路径。打开 **Git Graph Flow**，选中兼容版本并安装。

本项目的[自定义索引](https://github.com/alobe/dsh-git-graph-flow/blob/main/index.json)只列出 Git Graph Flow，每个版本固定到一个 Git 提交。也可以粘贴 [JSON 索引地址](https://raw.githubusercontent.com/alobe/dsh-git-graph-flow/main/index.json)。详见 [DSH 插件索引说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/docs/user/guide/plugin-market.zh.md)。

### 命令行安装

桌面版先启动一次以初始化配置，**完全退出应用**后在终端运行以下命令，完成后重新打开 DSH。

```sh
dsh plugin --profile desktop add github:alobe/dsh-git-graph-flow
```

使用 DSH Web 版时在运行 DSH 的主机上执行以下命令，随后重新启动对应服务。

```sh
dsh plugin --profile web add github:alobe/dsh-git-graph-flow
```

<details>
<summary>macOS 提示找不到 dsh 命令</summary>

默认安装位置可先在当前终端执行以下命令，再执行上面的安装命令。

```sh
export PATH="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin:$PATH"
```

</details>

### 更新与卸载

- **从「发现」安装**　刷新项目索引，有兼容的新版本时，在详情页选择更新。
- **从 Git 地址或旧版本地包安装**　先保存提交草稿，在插件页卸载旧版，再用上面的地址安装。若要切换到固定版本，卸载后改从「发现」安装。
- **卸载**　在插件详情页选择「卸载」并确认。也可退出桌面版后执行下方命令，Web 版将 `desktop` 改为 `web`。

```sh
dsh plugin --profile desktop remove dsh-git-graph-flow
```

<details>
<summary>离线安装与本地演示</summary>

可以在能访问 GitHub 的机器上克隆并打包。需要 Git 2.39+、Node.js（22.x 从 22.19.0 起，或 24 及以上）和 npm。

```sh
git clone https://github.com/alobe/dsh-git-graph-flow.git
cd dsh-git-graph-flow
npm pack
```

把生成的 `.tgz` 复制到目标机器的固定目录。在 DSH「添加插件」中填写该文件的绝对路径，或在桌面版退出后使用以下命令。请将示例路径替换为实际路径，安装后保留该文件。

```sh
dsh plugin --profile desktop add "/absolute/path/dsh-git-graph-flow-0.1.31.tgz" --offline --ignore-scripts
```

只想预览交互时，在源码目录运行 `npm run build`，用浏览器打开 `index.html`。选中 `a8f3c21`，点 `search.ts`，再切到并排视图。离线示例不会执行 Git 命令，扫描真实仓库需要安装插件。

</details>

## 多仓库

点顶部或底部的仓库名打开选择器。按仓库名或相对路径搜索，用工作区名称区分同名仓库。常用仓库可以加星，悬停可查看分支和改动数。

| 工作区布局 | 如何打开仓库 |
| --- | --- |
| 工作区本身就是仓库 | 直接打开。要查找嵌套仓库，点「扫描子目录」。 |
| 父目录下有多个项目 | 首次默认向下扫描 3 层。扫描完整且只找到一个仓库时自动进入，发现多个时从列表选择。深度可调为 1–12 层。 |
| DSH 登记了多个文件夹 | 点「扫描全部工作区」。结果按工作区分组，重叠路径会去重。中途停止也能选择已发现的仓库。 |

**切换仓库只影响当前 Git Graph 标签页**，DSH 会话和各仓库检出的分支保持不变。切回时重新读取 Git 状态，并恢复之前查看的提交、文件、Diff 视图、滚动位置和提交草稿。

- 当前标签页最多记住 10 个仓库的视图。关闭标签或退出 DSH 后，提交草稿、查看位置和 Git Flow 分支规则会丢失。
- 扫描深度、收藏、最近使用和各工作区上次选择的子目录保存在本机。重新打开时会优先进入上次选过且仍有效的仓库。

## 日常操作

| 想做什么 | 在哪里操作 |
| --- | --- |
| 查某个分支的历史 | 点左侧分支名筛选图谱。顶部仍显示实际检出的分支。 |
| 切换分支 | 点顶部分支名或图谱里的分支标记，确认切换。选择仅在 `origin` 上存在的分支会创建同名本地跟踪分支。 |
| 比较两次提交 | 在提交详情点「比较」，选基准与目标。结果中可以交换方向。点图谱上的分支标记也能与当前分支比较。 |
| 从某次提交开始工作 | 右键点提交，可从这里新建分支、添加标签或复制哈希。只有一个父提交时，还可拣选（Cherry-pick）或还原（Revert）。 |
| 阅读长 Diff | 在统一和并排视图间切换。并排时左右同步上下滚动，底部两条滑轨分别横向滚动。长行可开启「自动换行」，上下箭头跳到相邻差异块。 |
| 暂存与提交 | 点图谱里的「未提交的更改」或进入「工作区」，按文件暂存或取消暂存。可用「按文件填写」生成草稿，核对信息后提交已暂存内容。 |
| 暂时放下改动 | 在「储藏 Stash」创建储藏，可包含未跟踪文件或保留已暂存更改。先预览文件，应用（Apply）会保留记录，弹出（Pop）成功后移除记录，删除（Drop）会丢弃记录。 |
| 同步远端 | 从 `origin` 获取更新。拉取只允许快进，推送到同名分支需要手动确认。认证沿用本机 Git 配置，不提供强制推送。 |

同一个文件可能同时出现在「已暂存」和「未暂存」。前者展示 **HEAD 到暂存区** 的差异，这部分会进入下一次提交。后者展示 **暂存区到工作区** 的差异，适合检查暂存后又改了什么。

## Git Flow

在 **Git Flow → 配置分支规则** 中选择两个不同的本地分支。默认识别生产分支 `main` 或 `master`，开发分支 `develop`。如果缺少分支，先在图谱中选中起点提交并新建分支。

| 流程 | 从哪里创建 | 完成时执行的步骤 |
| --- | --- | --- |
| `feature/…` 功能开发 | 开发分支 | 合入开发分支 |
| `release/…` 版本发布 | 开发分支 | 合入生产分支 → 在生产分支打标签 → 将发布分支合入开发分支 |
| `hotfix/…` 紧急修复 | 生产分支 | 合入生产分支 → 在生产分支打标签 → 将修复分支合入开发分支 |

切到对应流程分支，在 Git Flow 菜单选择「完成」，核对合并目标和标签后确认。插件保留来源分支，不会自动推送。切换前若选择了储藏，请按需手动恢复。

**遇到冲突时**，流程会停止，已完成的步骤会保留。在编辑器中解决冲突并保存，刷新工作区，逐个点「标记已解决」。从底部状态入口继续或中止当前合并、拣选或还原。之后核对分支和标签，再处理剩余步骤。变基请回到发起操作的工具中完成。

## 常见问题

### 为什么找不到仓库？

新增或移动仓库后请重新扫描，必要时增加扫描深度。支持本地工作区中的嵌套仓库、已初始化的子模块和 Git Worktree。扫描跳过符号链接、Git 元数据以及 `node_modules`、`vendor`、`dist`、`build`、`target` 等目录。暂不支持裸仓库和跨设备仓库。

每个工作区最多访问 10,000 个目录、150,000 个条目，返回 500 个仓库。达到上限时，将目标仓库的上级目录单独添加为工作区。

### 为什么搜不到较早的提交？

按提交信息、作者或哈希搜索时，只会匹配已加载的提交。点「加载更早的提交」每次可再加载 200 条，主历史列表上限为 3,000 条。更早的分支、标签和 HEAD 可以单独加载。合并提交默认与第一个父提交比较。

### 为什么看不到并排视图或完整差异？

面板宽度不超过 760 像素时使用统一视图，请先拉宽右侧栏。文本补丁预览受 1 MiB 和 6,000 行限制，二进制文件及超限内容请用外部工具查看。长 Diff 只渲染可见区域附近的内容，跨屏选取全文建议使用编辑器。重命名展示为删除和新增。

### 在终端改了仓库，面板什么时候更新？

可以直接点刷新。插件静置时不轮询，切回标签或恢复焦点时会检查外部变更。写入前会再次核对状态。如果提示状态已变化，请刷新并核对目标后重试。

## 参与开发

欢迎通过 [Issues](https://github.com/alobe/dsh-git-graph-flow/issues) 反馈问题或提出建议。请附上插件和 DSH 版本、操作系统、复现步骤及预期和实际结果。公开截图和日志前请隐去敏感信息。

提交改动前运行 `npm test`。源码入口、回归检查和基准命令见 [贡献指南](https://github.com/alobe/dsh-git-graph-flow/blob/main/CONTRIBUTING.md)。[桌面验证记录](QA.md) 列出了多仓库切换、长 Diff、内存、CPU 和能耗的测试条件及逐轮结果。

## 许可证与致谢

Git Graph Flow 采用 [MIT 许可证](LICENSE)。© 2026 alobe。

提交图谱和比较交互参考了 [VS Code Git Graph](https://marketplace.visualstudio.com/items?itemName=mhutchie.git-graph)。Lucide 图标沿用其原有许可，版权与许可声明见 [src/icons.js](src/icons.js)。
