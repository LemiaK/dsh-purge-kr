# dsh-purge-global

A global, multilingual edition of dsh-purge for DeepSeek Harness.

## Highlights

- English system prompt and documentation; code comments and commit messages are English by default.
- UI languages: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- First-run language selector: shown once on a fresh install or when updating from the Korean-only fork. The choice is saved in `$DSH_HOME/dsh-purge-multilingual/language.json`.
- The language can be changed at any time in plugin settings.
- CoT refusal gate: watches the English reasoning trace and retries when the final CoT decision is a refusal. A later compliance decision cancels the retry.
- Language-neutral core: UI strings live in locale dictionaries; language-specific refusal patterns are optional packs.
- Supported hosts: DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1, and 0.3.0-rc.5.

## Language

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Install

Install through DSH's plugin interface or a release tarball. On first launch, choose a language once. You can change it later in plugin settings.

## Credits and license

Based on dsh-purge Community and its upstream contributors. MIT License; see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
