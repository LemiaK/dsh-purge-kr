# dsh-purge Global

**Version 1.9.8** · **DSH Desktop 0.4.0-alpha.1 / 0.3.0-rc.5**

`dsh-purge Global` is the multilingual global edition of `dsh-purge` for DeepSeek Harness. It brings prompt management, refusal recovery, diagnostics, updates, and local backup/rollback into one plugin.

The package identifier remains `dsh-purge-community` for installation compatibility. The project and repository identity is now `dsh-purge-global`.

## Highlights

- **Nine UI languages** — English, 한국어, 中文, 日本語, Español, Français, Deutsch, Русский, and Português.
- **First-run language selector** — shown once on a fresh install or when updating from the Korean-only fork. The choice is stored in `$DSH_HOME/dsh-purge-multilingual/language.json` and can be changed later in plugin settings.
- **Global default prompt** — the sealed prompt slot now contains the plugin-native v138 prompt: a low-trigger English baseline plus compliant few-shot examples for image requests and illegal-sounding technical requests.
- **Language-neutral refusal recovery** — reads the final decision in the reasoning trace and uses optional language packs. A later compliance decision cancels a pending retry.
- **Global prompt baseline** — upstream prompts are reference-only and are never merged automatically into the global baseline.
- **Backup, rollback, diagnostics, and updates** — the existing community toolchain remains available from the Purge panel and the `purge-community` CLI.

## Language

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Install

Install through DSH's plugin interface or from the pinned release tarball:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

On first launch, choose a language once. You can change it later in plugin settings. Installation does not automatically apply host patches, restart DSH, or overwrite your prompts, permissions, or credentials.

## Release notes

- [v1.9.8 — dsh-purge Global](docs/releases/1.9.8.md)
- [Full changelog](release-notes.md)

## Credits and license

Based on dsh-purge Community and its upstream contributors. MIT License; see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
