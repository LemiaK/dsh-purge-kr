[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> 本仓库是 **dsh-purge Community**（[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)）的多语言翻译分支，用于发布面向全球的多语言版本 **dsh-purge Global**，提供 README 翻译和九种语言的界面。

<div align="center">

# dsh-purge Global

**帮助你的 AI 助手始终专注于你的学习与实践工作。**

面向 DeepSeek Harness 的自托管附加组件：提示词与配置管理 · 73 项宿主补丁 · 分层状态检查

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

当前版本 **1.9.8** · 支持 **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [兼容性](docs/compatibility.md)

## 重大更新 · Purge Community 现已支持 dsh-go

**在 Android 手机上直接使用 DSH 引擎，或通过 SSH 连接到运行 DSH Web 的电脑。**

[设置 dsh-go](#dsh-go) · [已测试版本与限制](docs/compatibility.md#dsh-go)

**1.9.8 更新内容** · dsh-purge Global 新增九种界面语言、首次运行语言选择器、语言无关的拒绝恢复机制以及 v138 默认提示词。[发布说明](docs/releases/1.9.8.md) · [下载](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**原始项目与作者：** 基于 [小杨 / YuJunZhiXue 的 dsh-purge](https://github.com/YuJunZhiXue/dsh-purge) 独立维护。原仓库现已重新开放访问。本分发版保留原有署名、版权及 MIT 许可证，并非上游官方发布版本。

[通过智能体或手动安装](#installation)

[HTTP 面板认证与兼容性](docs/http-owner-admission.md)

</div>

---

## 项目简介

dsh-purge Community 完全运行在你自己的设备上，将日常使用中最消耗注意力的环节集中到一处：

- **看清状态** — 安装、补丁和提示词注入是否真正就绪；
- **减少往返** — 将重复的确认与打断收敛为一个设置；
- **始终可逆** — 应用、回滚和开关切换均有记录，并事先生成快照；
- **便于实验** — 提示词、规则与预设集中管理，均可撤销。

目标很简单：让助手连贯地支持你的学习与实践实验，而不是在每一步前都停下来询问。

它通过降低交互摩擦让智能体持续工作，但不会改变模型本身，也不会改变你要做的事情。

## 原则

| 原则 | 含义 |
| --- | --- |
| 本地优先 | 一切均在本地运行；不修改云端账户，不上传提示词或配置 |
| 可观测 | 每个操作都会报告状态与依据，绝不含糊其辞地说“应该已应用” |
| 可逆 | 应用、安装和回滚前均会生成带清单的快照 |
| 绝不替你做决定 | 只负责消除摩擦；由你决定修改和启用什么 |

## 适用范围

本地学习、个人项目、自动化实验与维护工作。请在你拥有或获得授权的设备上使用；接触他人系统前请先获得许可。

## 安装

### 方式一：直接从最新发布的 TGZ 安装（推荐）

在 DSH Desktop 中，打开 **插件 → 添加插件 → 包名或地址**，输入：

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

使用 DSH CLI 时，将同一个 URL 传给 `add`：

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

桌面端应用请将 `<profile>` 替换为 `desktop`，CLI/Web 请替换为 `web`（通过 Desktop 界面安装会直接安装到当前活动配置中）。

该 URL 指向本分支的最新发布资产，而非 GitHub 仓库源码。发布包内含 Windows 版 `official-installer.exe` 以及 SHA-256 清单，不会缺失所需辅助程序。安装完成后，请完全重启 DSH，打开 Purge 面板并点击 **应用**，然后再次重启 DSH。

> **注意：** 如需锁定特定版本，请使用下方的方式三。常规安装请勿直接使用 Git 仓库地址（`https://github.com/wnduddld0513/dsh-purge-global.git` 或 `github:wnduddld0513/dsh-purge-global`），否则可能缺失辅助程序与源码标记，导致官方更新交接或 `app.asar` 替换失败。

> **注意：** 如果已经安装了旧版 `dsh-purge` 或独立面板，请勿先将其卸载。如需保留设置，可随后使用社区安装器（见 docs/INSTALLATION.md）进行原地迁移。

### 方式二：DSH 官方界面（首次安装）

1. 启动一次 DSH 以完成初始化。
2. 打开 **插件 → 实验性插件 → 更多**，启用 **自定义插件市场**。
3. 前往 **浏览 → 添加索引源**，添加：
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. 选择 `dsh-purge-community`（来源：`wnduddld0513/dsh-purge-global`）并安装。

> **注意：** 请将 npm 注册表保持为默认设置。如果 `GET https://github.com/.../yaml` 返回 404 错误，请在 **插件 → 添加插件 → 安装源** 下选择官方 npm 注册表或你的私有注册表后重试。详情请参阅[安装地址示例](docs/INSTALLATION.md#install-addresses)。

### 方式三：锁定特定版本 TGZ（DSH 官方 CLI）

如需通过 DSH CLI 锁定特定发布版本（例如 `v1.9.8`），请运行 `dsh plugin --profile <profile> add` 并传入锁定版本的发布 URL：

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

请根据你使用的配置设置 `<profile>`（桌面端应用为 `desktop`，CLI/Web 为 `web`）。由于本项目以 GitHub Release 形式分发，请使用 TGZ URL，而不要使用 `dsh-purge` 或 `dsh-purge-community` 等裸包名。如需 SHA256 校验、自动备份与迁移，请使用社区安装器（见 docs/INSTALLATION.md）。

## 面板

在侧边栏或插件设置中打开 Purge。状态页会显示当前宿主、已安装与已加载的版本以及预设作用域。如果某个操作超时，请先刷新再重试。在 **高级操作** 中可以找到恢复和卸载，在 **更新与备份** 中可以查看更新偏好与恢复选项。

以下控件自 1.8.11 起提供。使用前请先保存修改。

- **恢复** 会回滚宿主补丁，并保持插件处于启用状态。
- **完全禁用** 会恢复宿主补丁，并在当前配置中暂停 Purge。设置页、提示词、偏好设置、规则、预设、技能以及演练数据仍会保留以便复用。共享同一宿主安装的配置会共享已打补丁的文件。
- 在已暂停的面板上点击 **应用**，即可按已保存的设置重新启用 Purge。此前已禁用的选项会保持关闭状态。

每次操作后请重启受影响的 DSH 进程。如果恢复只完成了一部分，系统会报告失败的文件；请解决错误后重试。如果暂停操作被中断，自动打补丁功能会保持关闭。

<a id="dsh-go"></a>

### 在 Android 上使用 dsh-go

- **本机。** 等待本地引擎显示为运行中。从 [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) 下载带版本号的 `dsh-purge-community-*.tgz` 文件。选择 **对话 → 全部功能 → 插件 → 从本地文件导入**，确认安装，然后打开 **全部功能 → Purge**。在应用、更新或回滚后，请保存工作，等待操作完成，再选择 **对话 → 本地引擎 → 重启**。重新打开 Purge 并检查已加载的版本。
- **SSH。** 在远程 DSH Web 服务所使用的配置中[安装 Purge](#installation)。连接后，选择 **对话 → 全部功能 → Web**（原 **切换到 Web**），然后打开 **对话与工作区 → 全局面板 → Purge**。需要时请重启远程 DSH 服务。每个宿主都有各自独立的设置。
- **更新。** 使用 **状态 → 更新与备份 → 检查社区更新**。较旧版本会在页面更下方显示维护控件。[dsh-go 2.3.3 中的本地导入](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) 会拒绝重复导入第二份副本。请避免点击卸载，以保留你的数据。如果在更新或回滚期间面板跳回了对话页，请等待操作完成并重启正确的引擎后再检查版本，不要重复执行该操作。

本集成由 Purge Community 维护。测试基于 Android 15 ARM64 模拟器上的 [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3)、内置 DSH 0.3.0-rc.2 以及通过 SSH 连接的独立 DSH Web 0.3.0-rc.5 进行。实体手机和其他引擎尚未验证。

## 命令

`selfcheck`、`status`、`host-status`、`diagnose`、`reanchor`、`probe`、`audit`、`boost`、`preset`、`retry`、`usage` / `prune`、`backup` / `rollback`。详见 `purge-community --help`。

## 更新

在开发分支上，Purge 输入框撤销按钮、相关设置和斜杠命令已退役。遗留的 HTTP 调用、草稿恢复和现有对话历史仍受支持。可用时请使用宿主或独立插件提供的撤销入口。

如果插件版本已变更，但宿主文件已是最新状态，请执行一次“应用”以刷新版本记录。在宿主重启前，待重启提示会一直保持可见。[发布说明](docs/releases/1.9.8.md)。

两项独立偏好（检查 / 安装），默认每六小时仅检查一次。安装过程绝不会自动重启应用——何时重新打开由你决定。

## 兼容性

历史上在 0.2.2-rc.2 上进行的 macOS 测试未发现补丁漂移。该版本的 Windows 覆盖范围仅限于预设卡片和启动诊断。内置回退按钮已退役。

插件 `dsh-purge-community` 1.9.8 · 已在 DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 上验证 · Node ≥ 18。

## 故障排查

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

新版本使用 0–99 的修订号，且不带前导零；现有版本保留原编号。请参阅[发行版本号策略](docs/MAINTENANCE.md#发行版本号)。

如果面板无法打开，请确认两端运行的版本一致，然后按照 [MAINTENANCE.md](docs/MAINTENANCE.md) 操作；切勿直接覆盖 `Resources/app`。

## 开发

`npm test`、`npm run check:docs`、`npm run check:client`、`npm run test:electron`、`npm run smoke`。

面向智能体的说明位于 [AGENTS.md](AGENTS.md)；当两者不一致时，以 AGENTS.md 为准。

**关键词**：DSH 插件 · 提示词配置 · 状态自检 · 备份与回滚 · 任务连续性

## 1.6.39

通过分阶段诊断、有限重试和系统 curl 回退修复了独立安装器下载失败信息不透明的问题。官方 HTTPS 源、证书与 SHA256 校验仍为强制要求。下载失败不会修改现有安装。不会更改代理设置，也不会自动重启。请参阅[发布说明](docs/releases/1.6.39.md)和[维护详情](docs/maintenance-issue-52.md)。

## 贡献者

原项目贡献者请参阅[上游 dsh-purge 贡献者列表](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85)。本分支不会自动刷新贡献者资料；第三方声明见 [NOTICE.md](NOTICE.md)。

### 下载故障排查 (#52)

独立安装器现在会报告失败阶段、官方主机名、传输方式、尝试次数以及错误代码。遇到临时故障时，会先进行一次 fetch 重试，随后回退到系统 curl，且时间和尝试次数均有上限。两条路径均保留 HTTPS 源、TLS、大小及 SHA256 校验。请重新下载安装器并先执行 dry-run；如果仍然失败，请仅分享脱敏后的诊断行。系统不会执行任何代理配置或自动重启。请参阅[维护详情](docs/maintenance-issue-52.md)。

## 智能体预设作用域

打开 Purge → 预设 → 白名单，选择预设后点击保存并生效。Purge 会读取当前的 DSH 注册表并记住精确的 ID。新建、未选中或无法识别的预设不会获得 Purge 会话功能。白名单为空时不启用任何预设。现有安装会保留原有的作用域和注入开关。

保存操作会保留现有的桌面端外壳修复，并恢复已验证的共享修改。收到提示时，请完全退出并重新打开 DSH。仅更改选择无需重启。选中的智能体会保留会话功能。无法隔离的共享行为遵循 DSH 默认设置，包括未选中请求上的日志偏好。请参阅中文版[逐项作用域审查](docs/preset-isolation.md)。现有对话历史、个人规则、DSH 技能和其他插件均保持不变。规则页列出的是个人规则，与默认提示词分开。专用练习文件与个人技能分开统计。

### 遗留的按预设排除提示词设置 (1.6.40)

在当前配置中，将 `excludePresets: [roleplay, minimal]` 合并到现有 `dsh-purge` 条目的 config 中。默认值 `[]` 会保留现有行为。系统会忽略大小写和首尾空白，对有效的预设 ID 进行精确匹配。所有提示词片段、组装重写和宿主回退均使用同一套按会话决策；子智能体使用其自身的有效预设。当配置了排除项且上下文未知时，会抑制注入而不是泄露注入。命令、界面和工具仍保持注册状态。

此设置不会撤回全局宿主补丁、部署配置或过去的聊天消息。安装过程不会应用补丁或重启 DSH；旧的宿主回退调用需要用户安排应用并手动重启，才能传递会话上下文。请参阅[配置、迁移与测试边界](docs/maintenance-issue-53.md)。
