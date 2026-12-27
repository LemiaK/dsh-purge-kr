# Compatibility Matrix

> See [troubleshooting.md](troubleshooting.md) for day-to-day troubleshooting.

<a id="c-matrix"></a>

## 1. Supported Versions (`package.json` `dsh.compatibility`)

| Field | Value |
| --- | --- |
| Plugin version | See [package.json](../package.json) and [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases) |
| Declared range | `dsh.compatibility.dsh = ">=0.2.1-rc.1 <0.4.0-0 \|\| 0.4.0-alpha.1 \|\| 0.4.0-alpha.2 \|\| 0.4.0-alpha.3 \|\| 0.4.0-rc.1"` |
| Supported profiles | `desktop`, `web` |
| Per-release map | `dsh.compatibility.dshReleases` |

| Host version | Status | Notes |
| --- | --- | --- |
| 0.4.0-rc.1 | `compatible` | Verified on isolated macOS arm64 & Windows x64 archives (upstream #633) and Web reload/preset isolation. Desktop GUI runtime unverified. |
| 0.4.0-alpha.3 | `compatible` | Supported since 1.9.8; checked against npm `dsh-agent-loop` and `dsh-system-prompt` alpha.3 layouts. |
| 0.4.0-alpha.2 | `compatible` | Supported since 1.9.8; checked against npm alpha.2 layouts. |
| 0.4.0-alpha.1 | `compatible` | Supported since 1.8.24; isolated archive and Web reload verification (#596). |
| 0.3.0-rc.5 | `compatible` | Supported since 1.8.23; isolated stable macOS arm64 & Windows x64 and Web verification (#589). |
| 0.3.0-rc.4 | `compatible` | Supported since 1.8.13; isolated macOS arm64, Windows x64, and npm Web verification. |
| 0.3.0-rc.3 | `compatible` | Supported since 1.8.10; isolated macOS arm64, Windows x64, and npm Web verification. |
| 0.3.0-rc.2 | `compatible` | Supported since 1.7.34; isolated archive and npm Web verification. |
| 0.3.0-rc.1 | `compatible` | Supported since 1.7.29; isolated archive unpack/apply/revert verification. |
| 0.2.2-rc.3 / rc.2 / rc.1 | `compatible` | Historical verification; Windows rc.3 coverage was partial. |
| 0.2.1-rc.5 / rc.3 / rc.2 / rc.1 | `compatible` | Isolated host verification. |
| 0.2.2-alpha.2 / 0.2.1-rc.4 | `unknown` | Unverified. |
| Other 0.2.x / 0.3.x | unverified | Check `diagnose` before assuming full compatibility. |
| `<0.2.1-rc.1` / other `0.4.0` prereleases | out of range | Not declared supported. |

DSH Store and market indexes read `dsh.compatibility` from the root `package.json`.

<a id="c-fileoptional"></a>

## 2. `fileOptional`, `partial`, and N/A Status

- `patchStatusDetail().files[id]` reports per-file states: `applied | pending | skipped | unmatched | missing | unreadable`.
- `partial` flags multi-file patches where only a subset of required existing files matched.
- `fileOptional` marks file keys removed in newer hosts so they are excluded from `partial` while still shown in detailed status.
- Files that exist without matching either marker or anchor are reported as `drifted`.

<a id="c-desktop-web"></a>

## 3. Desktop / Web Differences

| Environment | Apply mechanism | Notes |
| --- | --- | --- |
| DSH Desktop (sealed `app.asar`) | Write patches, launch helper, swap on full quit | Quit via `Cmd+Q` (macOS) or system tray (Windows). Monitor `asar_handoff.phase`. |
| DSH Desktop (unpacked) | Direct write to source directory | Restart DSH to load changes. |
| Web / standalone CLI | Direct write to source directory | Restart the DSH server process. |
| [dsh-go](#dsh-go) (Android) | Local bundled DSH or remote DSH Web over SSH | Install and restart on the target engine. |

<a id="dsh-go"></a>

### dsh-go Support Scope

Purge Community maintains DSH panel integration for dsh-go (tested with dsh-go 2.3.3 on Android 15 ARM64 emulators against local DSH 0.3.0-rc.2 and remote DSH Web 0.3.0-rc.5 over SSH). Physical phones and other engines remain unverified.

Because dsh-go 2.3.3 rejects duplicate local imports with the same package name, avoid uninstalling when preserving data and restart the target engine after updates or rollbacks.

Regression tests: `test/dsh-go-host-anchors.test.mjs` and `packages/purge-panel/test/settings-entries-browser.mjs`.
