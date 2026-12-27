[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> This repository is a multilingual translation fork of **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)).
<div align="center">

# dsh-purge Global

**Helping your AI assistant stay focused on your learning and hands-on work.**

A self-hosted add-on for DeepSeek Harness: prompt and configuration management · 73 host patches · layered status checks

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Current version **1.9.12** · supports **DSH Desktop 0.4.0-rc.1 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibility](docs/compatibility.md)

## Major update · Purge Community now supports dsh-go

**Use the DSH engine on your Android phone or connect to a computer running DSH Web over SSH.**

[Set up dsh-go](#dsh-go) · [Tested versions and limits](docs/compatibility.md#dsh-go)

This release carries forward the Neon panel, v0 default prompt, refusal retries, and selected upstream 1.9.3 installation fixes.

1.9.12 makes the prompt transition an explicit one-time exception: on the first load of the new version, every existing prompt is replaced with the bundled v0 default, without making a backup of the previous text. This includes edited old defaults, saved custom prompts, and unknown default-like text. A completion marker prevents a second automatic replacement, so edits made afterward are preserved. See [1.9.12 release notes](docs/releases/1.9.12.md).

**Original project and author:** independently maintained from [dsh-purge by 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). The original repository is available again. Original attribution, copyright and the MIT license are retained; this community distribution is not an official upstream release.

[Install with an agent or by hand](#installation)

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

## Installation

### Method 1: Install directly from the latest release TGZ (recommended)

In DSH Desktop, open **Plugins → Add plugin → Package name or address** and enter:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

With the DSH CLI, pass the same URL to `add`:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Replace `<profile>` with `desktop` for the desktop app or `web` for CLI/Web (installing through the Desktop UI installs directly into your active profile).

This URL points to the fork's latest release asset rather than the GitHub repository source. The release package includes Windows `official-installer.exe` and a SHA-256 manifest, so required helpers are not missing. After installing, fully restart DSH, open the Purge panel and press **Apply**, then restart DSH once more.

> **Note:** To pin a specific version, use Method 3 below. Do not install the Git repository URL (`https://github.com/wnduddld0513/dsh-purge-global.git` or `github:wnduddld0513/dsh-purge-global`) directly for normal installs, because helpers and source markers may be missing and official update handoff or `app.asar` replacement may fail.

> **Note:** If an old `dsh-purge` or standalone panel is already installed, do not remove it first. Migrate in place with the community installer (see docs/INSTALLATION.md) later if needed to preserve your settings.

### Method 2: DSH official UI (first install)

1. Launch DSH once to initialize it.
2. Open **Plugins → Experimental plugins → More** and enable **Custom plugin market**.
3. Go to **Browse → Add index source** and add:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. Select `dsh-purge-community` (source: `wnduddld0513/dsh-purge-global`) and install.

> **Note:** Keep the npm registry at its default setting. If `GET https://github.com/.../yaml` returns a 404 error, choose the official npm registry or your private registry under **Plugins → Add plugin → Install source** and retry. See [install address examples](docs/INSTALLATION.md#install-addresses) for details.

### Method 3: Pin a specific version TGZ (DSH official CLI)

To pin a specific release version with the DSH CLI (for example, `v1.9.12`), run `dsh plugin --profile <profile> add` with the version-pinned release URL:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.12/dsh-purge-community-1.9.12.tgz
```

Set `<profile>` to match the profile you use (`desktop` for the desktop app or `web` for CLI/Web). Because this project is distributed as a GitHub release, use the TGZ URL rather than bare package names such as `dsh-purge` or `dsh-purge-community`. For SHA256 verification, automatic backup, and migration, use the community installer (see docs/INSTALLATION.md).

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
- **SSH.** [Install Purge](#installation) in the profile used by the remote DSH Web service. Connect, select **Chats → All features → Web** (formerly **Switch to Web**) and open **Chats and workspaces → Global panels → Purge**. Restart the remote DSH service when required. Each host has its own settings.
- **Updating.** Use **Status → Updates and backups → Check for community updates**. Older versions show maintenance controls farther down the page. [Local import in dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejects a second copy. Keep your data by avoiding Uninstall. If the panel returns to Chats during an update or rollback, wait for it to finish and restart the correct engine before checking the version. Avoid repeating the operation.

Purge Community maintains this integration. Testing used [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) on Android 15 ARM64 emulators, the bundled DSH 0.3.0-rc.2 and a separate DSH Web 0.3.0-rc.5 over SSH. Physical phones and other engines remain unverified.

## Commands

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. See `purge-community --help`.

## Updates

On the development branch, the Purge composer undo button, setting, and slash command are retired. Legacy HTTP calls, draft restoration and existing conversation history remain supported. Use the undo entry supplied by your host or a separate plugin when available.

If the plugin version changed but the host files are already up to date, use Apply once to refresh the version record. A pending restart stays visible until the host restarts. [Release notes](docs/releases/1.9.12.md).

Two separate preferences (check / install), default check-only every six hours. Installing never restarts the app — you decide when to reopen it.

## Compatibility

Historical macOS tests on 0.2.2-rc.2 found no patch drift. Windows coverage for that version was limited to preset cards and startup diagnostics. The built-in rewind button has been retired.

Plugin `dsh-purge-community` 1.9.12 · verified on DSH Desktop [0.4.0-rc.1 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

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
