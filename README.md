[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> This repository is a multilingual translation fork of **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). It publishes the global, multilingual edition **dsh-purge Global**, with README translations and a nine-language UI.

<div align="center">

# dsh-purge Global

**Helping your AI assistant stay focused on your learning and hands-on work.**

A self-hosted add-on for DeepSeek Harness: prompt and configuration management · 73 host patches · layered status checks

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Current version **1.9.8** · supports **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibility](docs/compatibility.md)

## Major update · Purge Community now supports dsh-go

**Use the DSH engine on your Android phone or connect to a computer running DSH Web over SSH.**

[Set up dsh-go](#dsh-go) · [Tested versions and limits](docs/compatibility.md#dsh-go)

**New in 1.9.8** · dsh-purge Global adds nine UI languages, a first-run language selector, language-neutral refusal recovery, and the v138 default prompt. [Release notes](docs/releases/1.9.8.md) · [Downloads](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Original project and author:** independently maintained from [dsh-purge by 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). The original repository is available again. Original attribution, copyright and the MIT license are retained; this community distribution is not an official upstream release.

[Install with an agent or by hand](#install)

[HTTP panel authentication and compatibility](docs/http-owner-admission.md)

</div>

---

## What it is

dsh-purge Community runs entirely on your own machine and gathers the parts of daily use that cost the most attention:

- **See the state** — whether the install, patches and prompt injection are actually ready;
- **Fewer round trips** — repeated confirmations and interruptions collapse into one setting;
- **Always reversible** — apply, roll back and toggles are recorded, snapshotted first;
- **Easy to experiment** — prompts, rules and presets in one place, all undoable.

The goal is simple: let the assistant support your learning and hands-on experiments coherently, instead of stopping to ask before every step.

It lowers interaction friction so the agent can keep working. It does not change the model itself, and it does not change what you are trying to do.

## Principles

| Principle | Meaning |
| --- | --- |
| Local first | Everything runs locally; no cloud account changes, no uploads of prompts or config |
| Observable | Every action reports status and evidence, never "it should be applied" |
| Reversible | Snapshots with manifests before apply, install and rollback |
| Never decides for you | It only removes friction; you choose what to change and enable |

## Scope

Local learning, personal projects, automation experiments and maintenance work. Use it on machines you own or are authorized to work on; get permission before touching anyone else's systems.

## Install

**Ask your agent** by copying this request:

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-global into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

**Install by hand in DSH Desktop**

1. Open Plugins → Discover → Add index source. If Discover is missing, enable Custom plugin market under Plugins → Experimental plugins → More.
2. Paste `https://wnduddld0513.github.io/dsh-purge-global/index.json`, save, and select **dsh-purge Global**.
3. Verify the repository is `wnduddld0513/dsh-purge-global`, click Install, then check the version in the installed plugins list.

Catalog maintainers can synchronize versioned install targets from the [dsh-purge Global index](https://wnduddld0513.github.io/dsh-purge-global/index.json). Match the package name and repository, and keep the version and commit from the same entry.

Leave the npm registry at its working value. If pnpm requests `github.com/…/yaml` and gets a 404, open Add plugin, paste the versioned TGZ link from the [latest stable release](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) into the package field, select the official npm registry (or your working private registry), and retry.

- Existing legacy Purge or standalone panel installations: use the community installer below for an in-place migration that preserves settings.
- CLI/Web users who already have `dsh` on PATH and use the `web` profile can use the official command below. Desktop users should not download another npx host to install into their existing desktop profile.

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

Use the actual instance's profile and `DSH_HOME`. This project distributes via GitHub; do not substitute bare npm package names. The official command does not run our extra Release SHA256 check, migration snapshot or rollback wrapper.

[Copyable macOS, Windows and Linux installer commands](docs/INSTALLATION.md) start with downloading the script; no source checkout is assumed. macOS defaults to `/Applications/DeepSeek Harness.app`; Windows requires a uniquely identified exe (otherwise pass `-DshExe`). Open DSH once first to initialize its profile. Paths, custom home/profile and recovery commands are explained in the [installation guide](docs/INSTALLATION.md).

Dry-run verifies prerequisites, download and SHA256, **not** dependency installation or application startup. Scripts/bootstrap come from this repository's master branch; the archive checksum is not an independent signature for those scripts. A real installation snapshots and invokes the selected official CLI. For unpacked desktops it may repair `app/runtime`; on read-only Linux hosts it may prepare a user-owned host copy and switch a user launcher after success. It never applies host patches or restarts DSH automatically, and does not change the proxy or global npm registry.

Record the exit code, installed version and backup ID. The running app can keep the old version until the user manually reopens it. `purge-community` is a profile-local command, not necessarily on global PATH; see [CLI recovery](docs/INSTALLATION.md#cli-rollback). Official references: [bundle installation](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) and [plugin markets](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

## Panel

Open Purge in the sidebar or the plugin settings. The Status page shows the current host, installed and loaded versions, and preset scope. If an action times out, refresh before trying again. Check **Advanced actions** for Restore and Uninstall, or **Updates and backups** for update preferences and recovery.

The following controls are available from 1.8.11. Save edits before using them.

- **Restore** rolls back host patches and leaves the plugin active.
- **Fully disable** restores host patches and pauses Purge in the current profile. The settings page, prompts, preferences, rules, presets, skills and drill data remain available for reuse. Profiles sharing a host installation share its patched files.
- **Apply** on the paused panel enables Purge with the saved settings. Previously disabled options stay off.

Restart the affected DSH process after each action. A partial restore reports the files that failed. Resolve the error and retry. An interrupted pause keeps automatic patching off.

<a id="dsh-go"></a>

### Using dsh-go on Android

- **This phone.** Wait for the local engine to show Running. Download the versioned `dsh-purge-community-*.tgz` file from [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Choose **Chats → All features → Plugins → Import from local file**, confirm the installation, then open **All features → Purge**. After applying, updating or rolling back, save your work, wait for the operation to finish and choose **Chats → Local engine → Restart**. Reopen Purge and check the loaded version.
- **SSH.** [Install Purge](#install) in the profile used by the remote DSH Web service. Connect, select **Chats → All features → Web** (formerly **Switch to Web**) and open **Chats and workspaces → Global panels → Purge**. Restart the remote DSH service when required. Each host has its own settings.
- **Updating.** Use **Status → Updates and backups → Check for community updates**. Older versions show maintenance controls farther down the page. [Local import in dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejects a second copy. Keep your data by avoiding Uninstall. If the panel returns to Chats during an update or rollback, wait for it to finish and restart the correct engine before checking the version. Avoid repeating the operation.

Purge Community maintains this integration. Testing used [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) on Android 15 ARM64 emulators, the bundled DSH 0.3.0-rc.2 and a separate DSH Web 0.3.0-rc.5 over SSH. Physical phones and other engines remain unverified.

## Commands

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. See `purge-community --help`.

## Updates

On the development branch, the Purge composer undo button, setting, and slash command are retired. Legacy HTTP calls, draft restoration and existing conversation history remain supported. Use the undo entry supplied by your host or a separate plugin when available.

If the plugin version changed but the host files are already up to date, use Apply once to refresh the version record. A pending restart stays visible until the host restarts. [Release notes](docs/releases/1.9.8.md).

Two separate preferences (check / install), default check-only every six hours. Installing never restarts the app — you decide when to reopen it.

## Compatibility

Historical macOS tests on 0.2.2-rc.2 found no patch drift. Windows coverage for that version was limited to preset cards and startup diagnostics. The built-in rewind button has been retired.

Plugin `dsh-purge-community` 1.9.8 · verified on DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Troubleshooting

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

New releases use patch numbers 0–99 without leading zeros. Existing releases keep their original numbers. See the [release numbering policy](docs/MAINTENANCE.md#发行版本号).

If the panel does not open, confirm both sides run the same version, then follow [MAINTENANCE.md](docs/MAINTENANCE.md); do not overwrite `Resources/app` directly.

## Development

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Agent-facing instructions live in [AGENTS.md](AGENTS.md); when the two disagree, AGENTS.md wins.

**Keywords**: DSH plugin · prompt configuration · status self-check · backup and rollback · task continuity

## 1.6.39

Fixes opaque standalone installer download failures with stage-specific diagnostics, bounded retries and system curl fallback. Official HTTPS source, certificate and SHA256 verification remain mandatory. Failed downloads do not modify the existing installation. No proxy changes or automatic restart. See [release notes](docs/releases/1.6.39.md) and [maintenance details](docs/maintenance-issue-52.md).

## Contributors

See the [upstream dsh-purge contributors](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) for the original project's contributors. This fork does not run automatic contributor profile refreshes; third-party notices are in [NOTICE.md](NOTICE.md).

### Download troubleshooting (#52)

The standalone installer now reports the failing stage, official host, transport, attempt and error code. Transient failures get one fetch retry followed by system curl, with bounded time and attempts. Both paths retain HTTPS source, TLS, size and SHA256 checks. Re-download the installer and run dry-run first; share only redacted diagnostic lines if it still fails. No proxy configuration or automatic restart is performed. See [maintenance details](docs/maintenance-issue-52.md).

## Agent preset scope

Open Purge → 预设 → 白名单, select presets and click 保存并生效. Purge reads the active DSH registry and remembers exact IDs. New, unselected or unidentified presets receive no Purge session features. An empty allowlist enables none. Existing installations retain their previous scope and injection switch.

Saving keeps existing desktop shell fixes and restores verified shared edits. Fully quit and reopen DSH when prompted. Changing the selection alone needs no restart. Selected agents retain session features. Shared behavior that cannot be isolated follows DSH defaults, including log preferences on unselected requests. See the [per-item scope review](docs/preset-isolation.md) in Chinese. Existing conversation history, personal rules, DSH skills and other plugins remain intact. The Rules page lists personal rules, separate from the default prompt. Dedicated practice files are counted separately from personal skills.

### Legacy per-preset prompt exclusions (1.6.40)

Merge `excludePresets: [roleplay, minimal]` into the existing `dsh-purge` entry's config in the current profile. The default `[]` preserves existing behavior. Match effective preset IDs exactly, ignoring case and surrounding whitespace. All prompt sections, assembly rewrites and the host fallback use the same per-session decision; subagents use their own effective preset. Configured exclusions with an unknown context suppress injection rather than leaking it. Commands, UI and tools remain registered.

This does not revert global host patches, deployment configuration or past chat messages. Installation does not apply patches or restart DSH; old host fallback calls need a user-scheduled apply and manual restart to pass session context. See [configuration, migration and test boundaries](docs/maintenance-issue-53.md).
