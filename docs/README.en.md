> [!NOTE]
> This repository is a Korean translation fork of **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)).<br />
> 이 저장소는 **dsh-purge Community**([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge))의 한국어 번역 포크입니다.

<div align="center">

# dsh-purge Community

**Local prompt and configuration management plugin for DeepSeek Harness.**

73 host patches · layered status checks · full-sidebar page settings · local backup and rollback

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-kr?label=release)](https://github.com/wnduddld0513/dsh-purge-kr/releases)
[![Checks](https://img.shields.io/github/actions/workflows/community.yml/badge.svg)](https://github.com/wnduddld0513/dsh-purge-kr/actions/workflows/community.yml)
[![Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-kr?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-kr/stargazers)
[![Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-kr?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-kr/forks)
[![GitTrend daily rank 18 on October 21, 2026](https://img.shields.io/static/v1?label=GitTrend%20Daily&message=%2318%20%C2%B7%202026-10-21&color=7354ad)](https://gittrend.io/repo/kingcharleslzy-ai/dsh-purge)

Current version **1.8.24** · Supports **DSH Desktop 0.4.0-alpha.1** and remains compatible with **0.3.0-rc.5** · [Compatibility](compatibility.md) · [한국어](../README.md)

Version 1.8.24 supports the official DSH 0.4.0-alpha.1 build, keeps the existing compatibility range for earlier versions, and fixes host detection when clicking "Apply" in some NEXT environments. [Release notes](releases/1.8.24.md).

**Original project and upstream**: Independently maintained Korean community fork based on [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) and the original [dsh-purge by 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). Original copyright and MIT license are retained; see [NOTICE.md](../NOTICE.md) and [LICENSE](../LICENSE).

[Install with an agent or by hand](#installation) · [HTTP panel authentication and compatibility](http-owner-admission.md)

</div>

---

## Deepfall — A DSH-based desktop AI assistant for Mac and Windows, built for DeepSeek

**Press `⌥ Space` (`Alt + Space` on Windows), say or type what you need, and it reads your screen and works across your apps for you. It brings its own DSH background service and stays out of Purge's way.**

<table width="100%">
<tr>
<td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/kingcharleslzy-ai/deepfall/v0.21.0/assets/09-hero-workspace.png" width="100%" alt="Deepfall at work: the bar at the top of the screen shows it running with a red Stop button while the browser below searches on its own"><br><sub>Does the work, stops on command</sub></td>
<td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/kingcharleslzy-ai/deepfall/v0.21.0/assets/v019-bluebell-light.png" width="100%" alt="Bluebell, the original desktop pet: a blue-haired character in a maid outfit with a fish tail sitting on the desktop, with a white frosted input bar above her reading What can I do for you?"><br><sub>Bluebell, the original desktop pet</sub></td>
<td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/kingcharleslzy-ai/deepfall/v0.21.0/assets/01-panel-idle-standby.png" width="100%" alt="Minimal capsule idle state: the whale icon, the Deepfall name, click to type, and a microphone on the right"><br><sub>Or a minimal capsule</sub></td>
</tr>
</table>

- **Mac and Windows, small installers**　The Mac build is about 9.2 MB and notarized by Apple, universal for Apple silicon and Intel; the Windows 10/11 installer is about 20 MB, with a roughly 12 MB portable build as well. Click through the first-run guide and you are set — no Terminal, and no Node or DSH needed first.
- **Installs without a proxy in China**　While preparing its background service it picks the faster of the official source and a public mirror, switches automatically when a download stalls, and verifies every file against a pinned list.
- **Works in the background, never fights you for the mouse**　Find pictures in the browser, build a deck in WPS, fill in a sheet. The title bar shows what the current step is doing and "step N · Xs elapsed" live; say something else and it changes course, say stop and it stops. It only steps aside when you touch the app it is using.
- **Direct document editing, desktop pet, or capsule**　One click in Settings installs the office document editing extension (Word / Excel / PPT) without bloating the main installer; Bluebell, the original desktop pet, lives on your desktop by default and a right click switches to the minimal capsule.
- **Stays out of your Purge setup**　It runs on its own, loads none of your plugins and opens no listening port. Put private apps on the block list and it leaves them alone; one click in Settings removes it completely. Free and open source, using your own DeepSeek account or API key.
<p align="center">
<a href="https://github.com/kingcharleslzy-ai/deepfall/releases/latest"><strong>⬇ Download the latest Deepfall (Mac .dmg / Windows .exe)</strong></a>　　<a href="https://github.com/kingcharleslzy-ai/deepfall"><strong>See the full demo and setup guide →</strong></a><br>
<sub>v0.21.0 · notarized by Apple on macOS, requires macOS 15.4 or later · Windows 10/11 x64; if the first run shows “Windows protected your PC”, choose More info → Run anyway</sub>
</p>

<details>
<summary>Prefer Terminal on macOS? One line installs it too</summary>

```sh
curl -fsSL https://github.com/kingcharleslzy-ai/deepfall/releases/latest/download/install.sh | sh
```

</details>

<sub>The interface is mostly Chinese; instructions in English are understood. Start in windows that hold nothing private and let it stop before important actions. DeepSeek usage is billed to your own account.</sub>

## What it is

dsh-purge Community is a local DeepSeek Harness plugin that gathers the most repetitive daily controls into one place:

- **See state clearly**: verify install, host patches, and prompt injection status from one command or one panel screen.
- **Fewer round trips**: fold repeated confirmations and interruptions into one setting.
- **Always reversible**: apply, install, and rollback actions take automatic snapshots first so you can return to a previous state at any time.
- **Unified prompt, rule, and preset management**: edit prompts, rules, and presets on one page and restore defaults whenever needed.

It lowers friction in the interaction layer so the agent can keep working. It does not change the model itself or what you are trying to do.

### Seeing `fetch failed` when downloading?

Since 1.6.39, the standalone installer reports the failing stage and error code, retries transiently, and falls back to system `curl`. Both paths enforce origin, TLS certificate, and SHA256 checks. Re-download the install script and run `--dry-run` first; if it still fails, share redacted diagnostic lines. See [download troubleshooting](maintenance-issue-52.md).

### Per-preset and per-session injection control

Open **Purge → Presets → Allowlist**, select the Agent presets to enable, and choose **Save and apply**. The list comes from the active DSH registry and remembers exact preset IDs. New, unselected, or unidentified presets receive no Purge session features by default, and an empty allowlist enables none. Existing installations keep their All or Exclude mode, and changing scope never turns on a disabled prompt-injection master switch.

Saving keeps the five existing desktop shell fixes and restores verified shared host edits. When a restart is required, save your work, fully quit DSH, and reopen it manually. Changing only the list without file changes needs no restart. **Do not use Restore separately.** Selected presets keep session features; shared logic that cannot be isolated follows DSH defaults. See [preset isolation](preset-isolation.md) for details.

Unselected sessions follow DSH settings for log uploads. Existing history is not rewritten; verify changes in a new session. The `excludePresets`, `excludeSessions`, and `layers` (`main`/`boost`/`protocol`) options remain available. See [preset and session scope](granular-injection.md) and [legacy per-preset exclusion](maintenance-issue-53.md).

## Design principles

| Principle | Meaning |
| --- | --- |
| Local first | Everything runs locally; no cloud account changes and no uploads of prompts or config. |
| Observable | Every action reports state and diagnostic evidence rather than guesswork. |
| Reversible | Automatic snapshots and manifests are taken before apply, install, and rollback. |
| User-controlled | Only removes interaction friction; you decide what to enable and apply. |

## Scope

Local learning, personal projects, automation experiments, and maintenance work in environments you own or are authorized to operate on.

<a id="installation"></a>
## Installation

**Ask your agent** by copying this request:

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-kr into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

### Method 1: Install straight from git (recommended · latest commit)

```sh
dsh plugin --profile <profile> add "https://github.com/wnduddld0513/dsh-purge-kr.git"
```

Clones the repository and installs the latest `master` tip. The built `client.js` is committed, so no local build is required. Replace `<profile>` with the profile you actually run (`desktop` for Desktop app, `web` for CLI/Web). Restart DSH, open the Purge panel, click **Apply**, and restart once more.

For a pinned version, use the release tarball URL in Method 3 below or a local checkout (`dsh plugin --profile <profile> add /path/to/dsh-purge-community`).

> If you already have legacy `dsh-purge` or the standalone panel installed, do not uninstall it first—use **Method 4 (community installer)** below to migrate in place while preserving your settings.

### Method 2: DSH official UI (first install)

1. Open DSH once to finish initialization, then go to **Plugins → Experimental plugins → More** and enable **Custom plugin market**.
2. Go to **Discover → Add index source** and add:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
3. Select `dsh-purge-community` (repository: `wnduddld0513/dsh-purge-kr`) and install.

> **Note**: Leave the npm registry at its working value. If pnpm requests `github.com/…/yaml` and gets a 404, open **Plugins → Add plugin**, paste the versioned TGZ link from the [latest stable release](https://github.com/wnduddld0513/dsh-purge-kr/releases/latest) into the package field, select the official npm registry (or your working private registry), and retry. See [install addresses](INSTALLATION.md#install-addresses).

Catalog maintainers can synchronize versioned install targets using the [market migration guide](MARKET-MIGRATION.md).

### Method 3: DSH official CLI (first install)

For CLI/Web users who have `dsh` installed and use the `web` profile:

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-kr/releases/download/v1.8.24/dsh-purge-community-1.8.24.tgz"
```

Match `<profile>` to the profile you actually start. Because this project distributes via GitHub Releases, use the TGZ URL above instead of bare npm package names (`add dsh-purge` / `add dsh-purge-community`). Choose Method 4 if you want Release SHA256 verification and migration snapshots.

### Method 4: Community installer (backup · migration · recovery)

Open DSH once first so your profile is initialized, then download the script, run `--dry-run` to verify the target, and install.

#### macOS Desktop

Default app location `/Applications/DeepSeek Harness.app`, data directory `~/.dsh`, profile `desktop`. Run both blocks in the same terminal session:

```sh
PURGE_INSTALL_DIR="$(mktemp -d)"
curl -fSL --connect-timeout 20 --max-time 90 "https://raw.githubusercontent.com/wnduddld0513/dsh-purge-kr/master/scripts/install.sh" -o "$PURGE_INSTALL_DIR/install.sh"
sh "$PURGE_INSTALL_DIR/install.sh" --dry-run
```

Once verified, run:

```sh
sh "$PURGE_INSTALL_DIR/install.sh"
```

Set `DSH_APP`, `DSH_HOME`, and `--profile=<name>` for custom locations. See [app location boundaries](INSTALLATION.md#앱-위치-지정-경계pr-78).

#### Windows Desktop (PowerShell 5.1 / 7)

Runs without administrator privileges and supports paths with spaces. Legacy Desktop CLI defaults to `desktop`; the newer standalone `dsh` CLI shell defaults to `web` (pass `-Profile` if needed).

```powershell
$PurgeInstaller = Join-Path $env:TEMP ('purge-install-' + [guid]::NewGuid().ToString('N') + '.ps1')
Invoke-WebRequest -UseBasicParsing -TimeoutSec 90 -Uri 'https://raw.githubusercontent.com/wnduddld0513/dsh-purge-kr/master/scripts/install.ps1' -OutFile $PurgeInstaller
powershell -NoProfile -ExecutionPolicy Bypass -File "$PurgeInstaller" -DryRun
```

If exit code is 0 and the target instance matches, run in the same PowerShell session:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "$PurgeInstaller"
```

Pass `-DshExe 'full path to DeepSeek Harness.exe'`, `-DshHome`, and `-Profile` when the app is not auto-detected or multiple copies exist.

#### Linux (CLI / Web)

Requires Node ≥ 18, DSH CLI, and an initialized profile:

```sh
PURGE_INSTALL_DIR="$(mktemp -d)"
curl -fSL --connect-timeout 20 --max-time 90 "https://raw.githubusercontent.com/wnduddld0513/dsh-purge-kr/master/scripts/install.sh" -o "$PURGE_INSTALL_DIR/install.sh"
sh "$PURGE_INSTALL_DIR/install.sh" --dry-run
```

After verification succeeds, run `sh "$PURGE_INSTALL_DIR/install.sh"` in the same terminal. Pass matching `DSH_NODE`, `PURGE_DSH_CLI`, `DSH_HOME`, and `--profile=<name>` to pin a custom instance.

### Installation notes

- **Automatic backup and settings preservation**: Snapshots the current state before migrating and preserves existing prompts, rules, update preferences, and other plugins' settings.
- **Runtime link repair**: Repairs missing or broken `app/runtime` links in unpacked desktop layouts; on read-only Linux system installs, it can prepare a user copy and switch the user launcher after success.
- **Market install failures (issue #7)**: Market installation occurs before the plugin loads, so check the npm registry source on dependency lookup failures. The installer never changes your global npm registry or system proxy, and never applies host patches or restarts DSH automatically.
- **Verification and rollback**: Save the reported `backup_id` and reopen DSH to verify the installed version. Roll back via **Purge → Status → Local backups** or [CLI rollback](INSTALLATION.md#cli-rollback).

See the full [installation guide](INSTALLATION.md). AI agents should read [AGENTS.md §12](../AGENTS.md#installation) first.

## Panel

A native-style full-sidebar settings page:

- The top summary bar shows host version, compatibility tier, and applied patch count, with **Apply** as the primary action.
- Detailed options start collapsed with inline `?` help tooltips.
- The maintenance section exposes recent actions, local backups, and update preferences.
- Conversation rewind uses the host's built-in entry point; legacy rewind markers, HTTP APIs, and draft restoration remain supported for compatibility.

The Web panel accepts loopback addresses and the host's configured listen address by default. When serving behind your own reverse proxy, set `PURGE_TRUSTED_HOSTS` (comma-separated hostnames) in the Web server environment. Existing Origin and cross-site checks remain active.

Skill archive import supports ZIP (Store/Deflate), TAR, and TGZ. Only regular files and directories are accepted, with path, entry count, and extracted size validation before installation.

### Temporarily disable and re-enable

The following controls are available from 1.8.11. Save pending edits, then open Purge's **Status** page from the left sidebar or plugin details.

| Action | Effect after fully quitting and reopening DSH |
| --- | --- |
| Restore | Restores host patches. Purge stays loaded and prompt features keep their configured behavior. |
| Fully disable | Restores host patches and pauses runtime features and automatic updates for the current profile. The panel entry point, personal settings, prompts, rules, presets, skills, and drill data stay saved. |
| Apply after disabling | Writes patches again and loads the saved settings. Previously disabled options stay off. No reinstall is needed. |

Quit with ⌘Q on macOS or from the system tray on Windows. The plugin never restarts DSH for you. Multiple profiles share host files under one installation; the pause marker is stored only for the current profile. Other profiles and DSH can still use the personal files they load.

If an operation reports that it did not finish, check backups and file access permissions at the path shown in the panel, resolve the cause, and retry. An interrupted full disable keeps its pause marker so the next startup does not rewrite the host automatically. Do not use Uninstall as a substitute for temporary disable.

### Viewing the panel in dsh-go

The mobile app (`dsh-go`) displays status and logs for the currently selected DSH host. Ensure Purge is loaded in that host's Web configuration first.

| Active host | How to open Purge in dsh-go |
| --- | --- |
| Connected to PC via SSH | Open **Chats → Switch to Web**, tap **Chats and workspaces** at the top-left, then select **Purge** under **Global panels**. |
| On-device local engine | Select **This phone**, wait until the engine shows **Running**, then open **Chats → All features** and tap **Purge**. |

For the on-device local engine, use the app's own plugin manager or built-in terminal. If reading the profile fails with `EACCES`, see [Android profile access](INSTALLATION.md#android-profile-access).

**Verification scope**: Read-only behavior only on an Android 15 ARM64 emulator (dsh-go 1.0.15, DSH 0.2.2-rc.1; SSH verified on Purge 1.6.92, on-device engine re-verified on 1.7.17). Physical devices and write actions (apply, upgrade, rollback) have not yet been verified.

## Common commands

| Command | Role |
| --- | --- |
| `purge-community selfcheck [--json]` | Shows per-layer patch state and diagnostic evidence |
| `purge-community status` | Shows host paths and patch counts |
| `purge-community host-status` | Read-only view of install layout and active entry point |
| `purge-community diagnose` | Diagnoses anchor drift with file, line number, and candidate locations |
| `purge-community reanchor …` | Pins a confirmed new anchor as a reversible local override |
| `purge-community probe [new]` | Creates a runtime probe to verify prompt injection reached the model |
| `purge-community audit [--limit n]` | Shows recent action history |
| `purge-community boost [on\|off]` | Toggles the tail reinforcement section |
| `purge-community preset [status\|install]` | Installs or checks the `unrestricted` preset |
| `purge-community retry [on\|off]` | Toggles automatic single retry for interrupted responses |
| `purge-community usage` / `prune` | Checks and prunes backup storage |
| `purge-community backup` / `rollback <id>` | Creates a local snapshot or rolls back |

## Updates

Configure **auto-check** and **auto-install** independently under **Status → Updates & local backups**. Check-only every 6 hours is enabled by default; finishing an install never restarts DSH automatically.

## Compatibility

| Component | Support |
| --- | --- |
| Plugin | `dsh-purge-community` 1.8.24 |
| Verified hosts | DSH Desktop [0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 |
| 0.2.2-rc.2 notes | Historical macOS regressions found no patch drift; Windows coverage for that version was limited to preset cards and startup diagnostics. The built-in rewind button has been retired. |
| Other hosts | Installation allowed (self-check reports "unverified" — run `diagnose` first) |
| Node.js | ≥ 18 (desktop bundled runtime works); red-team tools require ≥ 22.5 for `node:sqlite` |

## Troubleshooting

```sh
purge-community selfcheck --json     # inspect which layer is not ok
purge-community diagnose             # inspect anchor drift and candidate locations
purge-community audit --limit 20     # review recent actions
```

If the panel does not open, confirm versions match and recover using [MAINTENANCE.md](MAINTENANCE.md). Do not overwrite `Resources/app` directly.

## Development and verification

```sh
npm test                 # unit and contract tests
npm run check:docs       # version and documentation consistency
npm run check:client     # verify panel bundle matches source
npm run test:electron    # Electron environment checks (temporary directory)
npm run smoke            # release package smoke test
```

Agent-facing operating instructions live in [AGENTS.md](../AGENTS.md).

**Keywords**: DSH plugin · prompt configuration · state self-check · backup rollback · task continuity

## Contributors

Thank you to the original author, upstream maintainers, code contributors, and everyone who provided reproductions, analysis, and verification. Each avatar links to a GitHub profile. See [CONTRIBUTORS.md](../CONTRIBUTORS.md) for individual credit and [NOTICE.md](../NOTICE.md) for third-party attribution.

<!-- CONTRIBUTORS:START -->
<table>
  <tr>
    <td align="center" width="120"><a href="https://github.com/YuJunZhiXue"><img src="https://avatars.githubusercontent.com/u/188421097?s=112" width="56" height="56" alt="YuJunZhiXue" /><br /><sub>YuJunZhiXue</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/kingcharleslzy-ai"><img src="https://avatars.githubusercontent.com/u/260348840?s=112" width="56" height="56" alt="kingcharleslzy-ai" /><br /><sub>kingcharleslzy-ai</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/luowang-ui"><img src="https://avatars.githubusercontent.com/u/62333101?s=112" width="56" height="56" alt="luowang-ui" /><br /><sub>luowang-ui</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/heigit"><img src="https://avatars.githubusercontent.com/u/8845668?s=112" width="56" height="56" alt="heigit" /><br /><sub>heigit</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/OGHong"><img src="https://avatars.githubusercontent.com/u/130678941?s=112" width="56" height="56" alt="OGHong" /><br /><sub>OGHong</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Wangxiaolu0716"><img src="https://avatars.githubusercontent.com/u/110671501?s=112" width="56" height="56" alt="Wangxiaolu0716" /><br /><sub>Wangxiaolu0716</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/wtfsb19"><img src="https://avatars.githubusercontent.com/u/70636030?s=112" width="56" height="56" alt="wtfsb19" /><br /><sub>wtfsb19</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/MingShi350"><img src="https://avatars.githubusercontent.com/u/47762455?s=112" width="56" height="56" alt="MingShi350" /><br /><sub>MingShi350</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/loLollipop"><img src="https://avatars.githubusercontent.com/u/168881978?s=112" width="56" height="56" alt="loLollipop" /><br /><sub>loLollipop</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/youki258"><img src="https://avatars.githubusercontent.com/u/177468176?s=112" width="56" height="56" alt="youki258" /><br /><sub>youki258</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/SimonQvQ"><img src="https://avatars.githubusercontent.com/u/154972131?s=112" width="56" height="56" alt="SimonQvQ" /><br /><sub>SimonQvQ</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/alexopenfan-xiaxin"><img src="https://avatars.githubusercontent.com/u/267281196?s=112" width="56" height="56" alt="alexopenfan-xiaxin" /><br /><sub>alexopenfan-xiaxin</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/Minervaowl7"><img src="https://avatars.githubusercontent.com/u/127482476?s=112" width="56" height="56" alt="Minervaowl7" /><br /><sub>Minervaowl7</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/ShiTan-677"><img src="https://avatars.githubusercontent.com/u/91113050?s=112" width="56" height="56" alt="ShiTan-677" /><br /><sub>ShiTan-677</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Minggle"><img src="https://avatars.githubusercontent.com/u/35053182?s=112" width="56" height="56" alt="Minggle" /><br /><sub>Minggle</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Steooenwolf-666"><img src="https://avatars.githubusercontent.com/u/156271754?s=112" width="56" height="56" alt="Steooenwolf-666" /><br /><sub>Steooenwolf-666</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/a320583781-create"><img src="https://avatars.githubusercontent.com/u/234735967?s=112" width="56" height="56" alt="a320583781-create" /><br /><sub>a320583781-create</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/longyanbo1224-debug"><img src="https://avatars.githubusercontent.com/u/334267419?s=112" width="56" height="56" alt="longyanbo1224-debug" /><br /><sub>longyanbo1224-debug</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/0xnuu"><img src="https://avatars.githubusercontent.com/u/113989865?s=112" width="56" height="56" alt="0xnuu" /><br /><sub>0xnuu</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/21hbguo"><img src="https://avatars.githubusercontent.com/u/139569698?s=112" width="56" height="56" alt="21hbguo" /><br /><sub>21hbguo</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/751836594"><img src="https://avatars.githubusercontent.com/u/15062343?s=112" width="56" height="56" alt="751836594" /><br /><sub>751836594</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Akiiia"><img src="https://avatars.githubusercontent.com/u/74829345?s=112" width="56" height="56" alt="Akiiia" /><br /><sub>Akiiia</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/AkiraNyx"><img src="https://avatars.githubusercontent.com/u/176532870?s=112" width="56" height="56" alt="AkiraNyx" /><br /><sub>AkiraNyx</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/ankepoipoi"><img src="https://avatars.githubusercontent.com/u/314255825?s=112" width="56" height="56" alt="ankepoipoi" /><br /><sub>ankepoipoi</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/BiaoQingshua1-st4ck"><img src="https://avatars.githubusercontent.com/u/371778133?s=112" width="56" height="56" alt="BiaoQingshua1-st4ck" /><br /><sub>BiaoQingshua1-st4ck</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/brixtonpham"><img src="https://avatars.githubusercontent.com/u/117471232?s=112" width="56" height="56" alt="brixtonpham" /><br /><sub>brixtonpham</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/cracer4869"><img src="https://avatars.githubusercontent.com/u/46320829?s=112" width="56" height="56" alt="cracer4869" /><br /><sub>cracer4869</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/djs11eee-png"><img src="https://avatars.githubusercontent.com/u/357155267?s=112" width="56" height="56" alt="djs11eee-png" /><br /><sub>djs11eee-png</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/dropcake333"><img src="https://avatars.githubusercontent.com/u/291205689?s=112" width="56" height="56" alt="dropcake333" /><br /><sub>dropcake333</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/fomaper"><img src="https://avatars.githubusercontent.com/u/38674512?s=112" width="56" height="56" alt="fomaper" /><br /><sub>fomaper</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/FreeXMelody"><img src="https://avatars.githubusercontent.com/u/25904979?s=112" width="56" height="56" alt="FreeXMelody" /><br /><sub>FreeXMelody</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Gaoshou101"><img src="https://avatars.githubusercontent.com/u/188431084?s=112" width="56" height="56" alt="Gaoshou101" /><br /><sub>Gaoshou101</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/itsgoodday"><img src="https://avatars.githubusercontent.com/u/300702050?s=112" width="56" height="56" alt="itsgoodday" /><br /><sub>itsgoodday</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/junwen-lu"><img src="https://avatars.githubusercontent.com/u/15062343?s=112" width="56" height="56" alt="junwen-lu" /><br /><sub>junwen-lu</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Kilig1058674225"><img src="https://avatars.githubusercontent.com/u/68159061?s=112" width="56" height="56" alt="Kilig1058674225" /><br /><sub>Kilig1058674225</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Legeo969"><img src="https://avatars.githubusercontent.com/u/79903511?s=112" width="56" height="56" alt="Legeo969" /><br /><sub>Legeo969</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/LinyiAIGC"><img src="https://avatars.githubusercontent.com/u/68159061?s=112" width="56" height="56" alt="LinyiAIGC" /><br /><sub>LinyiAIGC</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/lvhaojie456"><img src="https://avatars.githubusercontent.com/u/223068026?s=112" width="56" height="56" alt="lvhaojie456" /><br /><sub>lvhaojie456</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/lyufeng000"><img src="https://avatars.githubusercontent.com/u/168790556?s=112" width="56" height="56" alt="lyufeng000" /><br /><sub>lyufeng000</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Musan-34"><img src="https://avatars.githubusercontent.com/u/279201993?s=112" width="56" height="56" alt="Musan-34" /><br /><sub>Musan-34</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/nanirise"><img src="https://avatars.githubusercontent.com/u/222086913?s=112" width="56" height="56" alt="nanirise" /><br /><sub>nanirise</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/polang233"><img src="https://avatars.githubusercontent.com/u/104189797?s=112" width="56" height="56" alt="polang233" /><br /><sub>polang233</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/qianxuno"><img src="https://avatars.githubusercontent.com/u/179305118?s=112" width="56" height="56" alt="qianxuno" /><br /><sub>qianxuno</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/RedContritio"><img src="https://avatars.githubusercontent.com/u/25874478?s=112" width="56" height="56" alt="RedContritio" /><br /><sub>RedContritio</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/ShuoweiFu"><img src="https://avatars.githubusercontent.com/u/203367377?s=112" width="56" height="56" alt="ShuoweiFu" /><br /><sub>ShuoweiFu</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/TLcmmmm"><img src="https://avatars.githubusercontent.com/u/167976723?s=112" width="56" height="56" alt="TLcmmmm" /><br /><sub>TLcmmmm</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/Tofu707"><img src="https://avatars.githubusercontent.com/u/178003727?s=112" width="56" height="56" alt="Tofu707" /><br /><sub>Tofu707</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/uettypi"><img src="https://avatars.githubusercontent.com/u/186441686?s=112" width="56" height="56" alt="uettypi" /><br /><sub>uettypi</sub></a></td>
  </tr>
  <tr>
    <td align="center" width="120"><a href="https://github.com/wnduddld0513"><img src="https://avatars.githubusercontent.com/u/162954470?s=112" width="56" height="56" alt="wnduddld0513" /><br /><sub>wnduddld0513</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/xiaobaifly7"><img src="https://avatars.githubusercontent.com/u/196511160?s=112" width="56" height="56" alt="xiaobaifly7" /><br /><sub>xiaobaifly7</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/xinspark"><img src="https://avatars.githubusercontent.com/u/109896752?s=112" width="56" height="56" alt="xinspark" /><br /><sub>xinspark</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/YifanHere"><img src="https://avatars.githubusercontent.com/u/62582492?s=112" width="56" height="56" alt="YifanHere" /><br /><sub>YifanHere</sub></a></td>
    <td align="center" width="120"><a href="https://github.com/ZhizhenS"><img src="https://avatars.githubusercontent.com/u/290656878?s=112" width="56" height="56" alt="ZhizhenS" /><br /><sub>ZhizhenS</sub></a></td>
  </tr>
</table>
<!-- CONTRIBUTORS:END -->

The list combines GitHub commit authors with curated acknowledgements, refreshes automatically, and retains historical contributors. Order is not a ranking; reporting an issue does not imply authorship of code.

### DSH Store listing details

The DSH Store application must specify **Plugin path: `.`** so the root `dsh-purge-community` package is recognized. Compatibility metadata is maintained in `package.json` under `dsh.compatibility`. See [DSH-STORE.md](DSH-STORE.md).
