# Git Graph Flow for DeepSeek Harness

**Git Graph Flow** 是 DeepSeek Harness（DSH）的 Git 图谱插件。在右侧栏选中提交，就能浏览变更文件和代码差异。切到另一个仓库处理问题，再切回来，可以从上次看到的那一行继续。

[快速开始](#快速开始) · [多仓库](#多仓库) · [日常操作](#日常操作) · [Git Flow](#git-flow) · [常见问题](#常见问题) · [参与开发](#参与开发)

![示例仓库 orbit-web 的提交图谱，下方同时显示所选提交的三个变更文件与 search.ts 的代码差异](https://raw.githubusercontent.com/alobe/dsh-git-graph-flow/main/docs/images/graph.png)

*离线示例仓库* · [并排 Diff](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/diff-dark.png) · [工作区与暂存](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/work.png) · [Stash](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/stash.png) · [发布分支](https://github.com/alobe/dsh-git-graph-flow/blob/main/docs/images/flow.png)

## 快速开始

### 先用示例仓库试试

准备 Git 2.39+、Node.js（22.x 从 22.19.0 起，或 24 及以上）和 npm。项目没有第三方运行时依赖，克隆后可直接构建。

```sh
git clone https://github.com/alobe/dsh-git-graph-flow.git
cd dsh-git-graph-flow
npm run build
```

用浏览器打开项目根目录的 `index.html`。选中 `a8f3c21`，点 `search.ts`，再切到并排视图，就能对照单关键词和多关键词搜索的实现。演示使用内置数据，操作不会执行 Git 命令。扫描工作区和操作真实仓库需要安装插件。

### 安装到 DSH

[插件清单](package.json) 声明支持 `>=0.3.0-rc.5 <0.4.0`，桌面实测环境为 macOS 上的 DSH `0.3.0-rc.5`。以下命令适用于 sh、bash 和 zsh。安装 Web 版时将 `desktop` 换成 `web`。

1. **安装前请完全退出 DSH 桌面版。** 首次使用需先打开一次以初始化配置。 如果终端找不到 `dsh`，macOS 默认安装可先执行下方命令。

   ```sh
   export PATH="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin:$PATH"
   ```

2. 在克隆的仓库根目录打包并安装。`npm pack` 会自动构建，DSH 会引用生成的 `.tgz`，请保留该文件。

   ```sh
   dir="$HOME/.dsh/local-plugins"
   mkdir -p "$dir" &&
     pkg=$(npm pack --silent --pack-destination "$dir") &&
     dsh plugin --profile desktop add -w "$dir/$pkg" --offline --ignore-scripts
   ```

3. 重新打开 DSH，把项目文件夹或包含多个仓库的父目录加入工作区。进入会话，在**右侧栏 → 新标签页（＋）→ Git Graph** 打开插件。首次使用可先选一条提交核对文件和 Diff。

> **操作真实仓库前，请核对顶部的仓库名和当前分支。** 插件使用本机 Git。暂存、提交、切换分支和合并会修改仓库，请只在信任的项目中操作。

### 更新与卸载

退出 DSH 后，在源码目录执行 `git pull --ff-only` 并重新打包安装即可更新。如需卸载，执行下方命令。Web 版同样使用 `--profile web`。

```sh
dsh plugin --profile desktop remove -w dsh-git-graph-flow
```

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

## 致谢与许可

提交图谱和比较交互参考了 [VS Code Git Graph](https://marketplace.visualstudio.com/items?itemName=mhutchie.git-graph)。图标来自 Lucide，版权及许可声明保留在 [src/icons.js](src/icons.js)。

本仓库目前未声明项目级开源许可证。
