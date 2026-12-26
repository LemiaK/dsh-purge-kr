# dsh-purge-global

面向 DeepSeek Harness 的全球化多语言版 dsh-purge。

## 亮点

- 默认使用英文系统提示词和文档；代码注释与提交信息默认使用英文。
- 界面语言：한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português。
- 首次运行语言选择器：在全新安装或从仅限韩语的分支升级时显示一次。选择结果保存在 `$DSH_HOME/dsh-purge-multilingual/language.json`。
- 随时可在插件设置中更改语言。
- CoT 拒绝拦截：监控英文推理轨迹，当最终 CoT 决策为拒绝时自动重试。若后续转为遵从，则取消重试。
- 语言无关的核心：界面字符串存储在区域设置字典中；特定语言的拒绝模式作为可选包提供。
- 支持的宿主：DSH Desktop 0.4.0-alpha.3、0.4.0-alpha.2、0.4.0-alpha.1 和 0.3.0-rc.5。

## 语言

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## 安装

通过 DSH 的插件界面或发布归档包（tarball）安装。首次启动时选择一次语言，之后可在插件设置中更改。

## 致谢与许可证

基于 dsh-purge Community 及其上游贡献者构建。采用 MIT 许可证；详见 [LICENSE](LICENSE) 和 [NOTICE.md](NOTICE.md)。
