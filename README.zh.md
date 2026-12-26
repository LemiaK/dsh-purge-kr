[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> 本仓库是 **dsh-purge Community**（[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)）的多语言翻译分支，发布面向全球用户的多语言版本 **dsh-purge Global**，包含 README 翻译与九语言界面。

<div align="center">

# dsh-purge Global

**帮助你的 AI 助手始终专注于你的学习与实践工作。**

专为 DeepSeek Harness 打造的本地自托管附加组件：提示词与配置管理 · 73 项宿主补丁 · 分层状态检查

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

当前版本 **1.9.8** · 支持 **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [兼容性](docs/compatibility.md)

## 重大更新 · Purge Community 现已支持 dsh-go

**在 Android 手机上使用 DSH 引擎，或通过 SSH 连接到运行 DSH Web 的电脑。**

[配置 dsh-go](#dsh-go) · [已测试版本与限制](docs/compatibility.md#dsh-go)

**1.9.8 新特性** · dsh-purge Global 新增九种界面语言、首次启动语言选择器、语言无关的拒答恢复以及 v138 默认提示词。[发行说明](docs/releases/1.9.8.md) · [下载](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**原项目与作者：** 独立维护自 [小杨 / YuJunZhiXue 的 dsh-purge](https://github.com/YuJunZhiXue/dsh-purge)。原仓库已恢复访问。本项目保留原有署名、版权及 MIT 许可证；该社区发行版并非上游官方发布。

[通过智能体或手动安装](#install)

[HTTP 面板鉴权与兼容性](docs/http-owner-admission.md)

</div>

---

## 这是什么

dsh-purge Community 完全运行在你自己的机器上，把日常使用中最耗费精力的环节集中到了一起：

- **看清状态** — 安装、补丁与提示词注入是否真正就绪；
- **减少往返** — 将重复的确认与打断合并为一个设置；
- **随时可逆** — 应用、回滚与开关操作都会先做快照并记录；
- **便于实验** — 提示词、规则与预设集中在同一处，全部可撤销。

目标很简单：让助手连贯地支持你的学习与动手实验，而不是在每一步之前都停下来询问。

它降低了交互摩擦，让智能体能够持续推进工作。它不会改变模型本身，也不会改变你原本想要做的事。

## 设计原则

| 原则 | 含义 |
| --- | --- |
| 本地优先 | 一切都在本地运行；不改动云端账号，不上传提示词或配置 |
| 可观测 | 每次操作都会报告状态和证据，绝不使用“应该已经生效”这类含糊描述 |
| 可逆 | 在应用、安装和回滚前生成带清单的快照 |
| 绝不替你做决定 | 只负责消除摩擦；改什么、开什么完全由你选择 |

## 适用范围

本地学习、个人项目、自动化实验以及维护工作。请在你拥有或获得授权的机器上使用；操作他人的系统前请先取得许可。

## 安装

**让你的智能体安装**：复制以下请求发送给它：

> 将 https://github.com/wnduddld0513/dsh-purge-global 的最新稳定版安装到我使用的 DSH 实例中。先阅读 AGENTS.md 中的安装章节。如果已安装旧版 Purge，请就地迁移并保留我的设置。最后报告已安装的版本和 profile，由我自行重启。

**在 DSH Desktop 中手动安装**

1. 打开 Plugins → Discover → Add index source。如果看不到 Discover，请前往 Plugins → Experimental plugins → More 启用 Custom plugin market。
2. 粘贴 `https://wnduddld0513.github.io/dsh-purge-global/index.json`，保存后选择 **dsh-purge Global**。
3. 确认仓库为 `wnduddld0513/dsh-purge-global`，点击 Install，然后在已安装插件列表中核对版本号。

目录维护者可以从 [dsh-purge Global 索引](https://wnduddld0513.github.io/dsh-purge-global/index.json) 同步带版本号的安装目标。请确保包名与仓库匹配，并保留同一条目中的版本号与 commit。

保持 npm 源为当前可用的地址。如果 pnpm 请求 `github.com/…/yaml` 返回 404，请打开 Add plugin，将 [最新稳定版发布页](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) 中的带版本号 TGZ 链接粘贴到包名输入框，选择官方 npm 源（或你当前可用的私有源），然后重试。

- 已有旧版 Purge 或独立面板安装的用户：请使用下方的社区安装脚本进行就地迁移并保留设置。
- 已在 PATH 中拥有 `dsh` 且使用 `web` profile 的 CLI/Web 用户可以使用下方官方命令。Desktop 用户切勿额外下载 npx 宿主来安装到现有的桌面端 profile 中。

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

请使用实际实例对应的 profile 和 `DSH_HOME`。本项目通过 GitHub 分发，切勿替换为不带地址的裸 npm 包名。官方命令不会执行我们额外的 Release SHA256 校验、迁移快照或回滚封装。

[可复制的 macOS、Windows 与 Linux 安装命令](docs/INSTALLATION.md) 会先下载安装脚本，不假定你已检出源码。macOS 默认路径为 `/Applications/DeepSeek Harness.app`；Windows 要求能够唯一识别 exe（否则请传入 `-DshExe`）。请先打开一次 DSH 以初始化其 profile。路径、自定义 home/profile 以及恢复命令详见 [安装指南](docs/INSTALLATION.md)。

Dry-run 模式会校验前置条件、下载及 SHA256，但**不会**校验依赖安装或应用启动。脚本/引导程序来自本仓库的 master 分支；压缩包校验和并非这些脚本的独立签名。实际安装会创建快照并调用所选的官方 CLI。对于解包版桌面端，它可能会修复 `app/runtime`；在只读 Linux 宿主上，它可能会准备一份归用户所有的宿主副本，并在成功后切换用户启动器。它绝不会自动应用宿主补丁或重启 DSH，也不会修改代理或全局 npm 源。

请记录退出码、已安装版本和备份 ID。正在运行的应用在用户手动重新打开前可能仍保留旧版本。`purge-community` 是 profile 局部命令，不一定在全局 PATH 中；详见 [CLI 恢复](docs/INSTALLATION.md#cli-rollback)。官方参考文档：[bundle 安装](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) 与 [插件市场](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md)。

## 面板

在侧边栏或插件设置中打开 Purge。状态页会显示当前宿主、已安装与已加载的版本，以及预设作用范围。如果操作超时，请先刷新再重试。展开 **Advanced actions** 可查看恢复与卸载，展开 **Updates and backups** 可查看更新偏好与备份恢复。

以下控件自 1.8.11 起提供。使用前请先保存修改。

- **Restore** 会回滚宿主补丁，同时保持插件处于启用状态。
- **Fully disable** 会恢复宿主补丁，并在当前 profile 中暂停 Purge。设置页、提示词、偏好设置、规则、预设、技能及演练数据都会保留以便后续复用。共用同一宿主安装目录的 profile 会共享其已打补丁的文件。
- **Apply** 在已暂停的面板上使用已保存的设置重新启用 Purge。此前已关闭的选项仍保持关闭状态。

每次操作后请重启受影响的 DSH 进程。若发生部分恢复，界面会报告失败的文件。解决问题后重试即可。中断的暂停操作会保持自动打补丁处于关闭状态。

<a id="dsh-go"></a>

### 在 Android 上使用 dsh-go

- **本机。** 等待本地引擎显示 Running。从 [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) 下载带版本号的 `dsh-purge-community-*.tgz` 文件。选择 **Chats → All features → Plugins → Import from local file**，确认安装后打开 **All features → Purge**。应用、更新或回滚完成后，请保存当前工作，等待操作结束，然后选择 **Chats → Local engine → Restart**。重新打开 Purge 并核对已加载的版本。
- **SSH。** 在远程 DSH Web 服务使用的 profile 中 [安装 Purge](#install)。连接后选择 **Chats → All features → Web**（原 **Switch to Web**），并打开 **Chats and workspaces → Global panels → Purge**。按需重启远程 DSH 服务。每台宿主都拥有各自独立的设置。
- **更新。** 使用 **Status → Updates and backups → Check for community updates**。较旧版本的维护控件位于页面更下方。[dsh-go 2.3.3 的本地导入](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) 会拒绝重复导入第二份副本。请避免点击 Uninstall，以保留你的数据。如果面板在更新或回滚期间跳回 Chats，请等待操作完成并重启正确的引擎后再检查版本，不要重复执行操作。

该集成由 Purge Community 维护。测试环境为 Android 15 ARM64 模拟器上的 [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3)、内置 DSH 0.3.0-rc.2 以及通过 SSH 连接的独立 DSH Web 0.3.0-rc.5。实体手机及其他引擎尚未经过验证。

## 命令

`selfcheck`、`status`、`host-status`、`diagnose`、`reanchor`、`probe`、`audit`、`boost`、`preset`、`retry`、`usage` / `prune`、`backup` / `rollback`。详见 `purge-community --help`。

## 更新

在开发分支中，Purge 输入框的撤销按钮、相关设置及斜杠命令均已下线。旧版 HTTP 调用、草稿恢复及现有对话历史仍受支持。如有需要，请使用宿主或其他独立插件提供的撤销入口。

如果插件版本已变更但宿主文件已是最新状态，请执行一次 Apply 以刷新版本记录。在宿主重启之前，待重启提示会一直保持可见。[发行说明](docs/releases/1.9.8.md)。

更新偏好分为两项（检查 / 安装），默认每六小时仅检查更新。安装过程绝不会自动重启应用——由你决定何时重新打开。

## 兼容性

历史上的 macOS 0.2.2-rc.2 测试未发现补丁偏移。Windows 对该版本的覆盖仅限于预设卡片和启动诊断。内置的回退按钮已下线。

插件 `dsh-purge-community` 1.9.8 · 已在 DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 上验证 · Node ≥ 18。

## 故障排查

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

新版本使用 0–99 的不带前导零的补丁号。已有版本保留其原有版本号。详见 [发行版本号规则](docs/MAINTENANCE.md#发行版本号)。

如果面板无法打开，请先确认两侧运行的是同一版本，然后按照 [MAINTENANCE.md](docs/MAINTENANCE.md) 处理；切勿直接覆盖 `Resources/app`。

## 开发

`npm test`、`npm run check:docs`、`npm run check:client`、`npm run test:electron`、`npm run smoke`。

面向智能体的说明位于 [AGENTS.md](AGENTS.md)；当两者存在冲突时，以 AGENTS.md 为准。

**关键词**：DSH 插件 · 提示词配置 · 状态自检 · 备份与回滚 · 任务连续性

## 1.6.39

修复了独立安装脚本下载失败信息不透明的问题，新增分阶段诊断、有界重试以及系统 curl 回退机制。依然强制执行官方 HTTPS 源、证书和 SHA256 校验。下载失败不会修改现有安装，也不会改动代理或自动重启。详见 [发行说明](docs/releases/1.6.39.md) 与 [维护详情](docs/maintenance-issue-52.md)。

## 贡献者

原项目的贡献者请参阅 [上游 dsh-purge 贡献者列表](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85)。本分支不会自动刷新贡献者资料；第三方声明见 [NOTICE.md](NOTICE.md)。

### 下载故障排查 (#52)

独立安装脚本现在会报告失败阶段、官方主机名、传输方式、尝试次数和错误码。对于临时性故障，会先执行一次 fetch 重试，再回退到系统 curl，且时间与次数均有上限。两条路径均保留 HTTPS 源、TLS、文件大小和 SHA256 校验。请重新下载安装脚本并先运行 dry-run；如果仍然失败，请仅分享经过脱敏处理的诊断日志行。不会执行代理配置或自动重启。详见 [维护详情](docs/maintenance-issue-52.md)。

## 智能体预设作用范围

打开 Purge → 预设 → 白名单，勾选预设后点击 保存并生效。Purge 会读取当前活跃的 DSH 注册表并记住精确的 ID。新增、未选中或无法识别的预设不会获得任何 Purge 会话功能。白名单为空时不启用任何预设。现有安装会保留原有的作用范围和注入开关。

保存操作会保留现有的桌面端 shell 修复，并恢复经验证的共享修改。出现提示时，请完全退出并重新打开 DSH。仅更改所选预设无需重启。已选中的智能体保留会话功能；无法隔离的共享行为遵循 DSH 默认规则，包括未选中请求上的日志偏好。请参阅中文版 [逐项范围审查](docs/preset-isolation.md)。现有对话历史、个人规则、DSH 技能和其他插件均保持不变。Rules 页面单独列出个人规则，与默认提示词分开显示。专用练习文件也会与个人技能分开统计。

### 旧版按预设排除提示词（1.6.40）

将 `excludePresets: [roleplay, minimal]` 合并到当前 profile 中已有 `dsh-purge` 条目的配置里。默认值 `[]` 会保留现有行为。该设置忽略大小写与首尾空白，精确匹配实际生效的预设 ID。所有提示词片段、组装重写和宿主回退逻辑都使用相同的单会话判定；子智能体使用各自实际生效的预设。当已配置排除列表但上下文未知时，会抑制注入而不是泄露。命令、界面和工具仍保持注册状态。

这不会撤销全局宿主补丁、部署配置或过去的聊天消息。安装过程不会应用补丁或重启 DSH；旧版宿主回退调用需要用户安排一次应用并手动重启，才能正确传递会话上下文。详见 [配置、迁移与测试边界](docs/maintenance-issue-53.md)。
