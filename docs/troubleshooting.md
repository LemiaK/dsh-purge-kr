# Troubleshooting Guide

> See [compatibility.md](compatibility.md) for host version coverage and [MAINTENANCE.md](MAINTENANCE.md) for backup and recovery details.

<a id="t-symptom"></a>

## 0. Quick Symptom Table

Purge runs in three independent steps: **install -> apply patches -> restart**.

| Symptom | First command | What to check | Action |
| --- | --- | --- | --- |
| Applied patches below total | `selfcheck --json` | `layers[].state` | Click **Apply** if `pending`; run `diagnose` if `broken` |
| All items show `missing_file` | `status` | empty `ai_base` | Host still sealed; click **Apply** and restart |
| Model still refuses / asks for confirmation | `probe new` | probe marker output | Check presets/layers if marker prints; check injection if not |
| Patches lost after DSH update | `status` | `asar_still_sealed` | Click **Apply**, fully quit and relaunch, run `selfcheck` |
| Panel/backend version mismatch banner | `status` | loaded vs disk version | Update both sides to the same version and restart DSH |
| `timeout` reading status | Refresh | transient delay | See [§12](#t-timeout) |
| `unmatched` / `drifted` | `diagnose` | file, line, candidate | See [§7](#t-drift) |
| Blocked by maintenance lock | `audit` | owner PID alive | Wait for running operation or clear stale lock |
| Revert host patches / plugin | — | — | Host only: `revert` / plugin: `rollback <id>` |

<a id="t-install"></a>

## 1. Install and Update Failures

Use the DSH UI/market or `dsh plugin --profile <profile> add <pinned-tgz-url>` for initial installs. When migrating from legacy `dsh-purge` or standalone panel, run the community installer (`scripts/install.sh` / `scripts/install.ps1`) in place instead of uninstalling first.

- `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`: public mirror metadata mismatch (e.g. `@dsh-ops/bash-win32-x64`). Switch install source to the official npm registry or use the community installer.
- `Cannot find package 'dsh-purge'`: see [§14](#t-startup).

<a id="t-update-net"></a>

## 2. Update Network, Proxy, and Mirror

- Proxy priority: `PURGE_HTTPS_PROXY` -> `HTTPS_PROXY` / `HTTP_PROXY` -> Windows static system proxy (respects `NO_PROXY`).
- Update channel settings live in `$DSH_HOME/dsh-purge/update-channel.json` and apply only to plugin update requests.
- `mirrorUrl` is used only for release lookup and downloads; GitHub tokens are never sent to mirrors, and SHA256 verification always uses official GitHub metadata.
- Adjust timeout via `PURGE_DOWNLOAD_TIMEOUT_MS` (default `180000`, range `30000`–`900000`).

<a id="t-windows-repack"></a>

## 3. Windows `app.asar` Replacement

On sealed desktop builds, clicking **Apply** writes patches and launches a replacement helper. Closing the window is not enough — **fully quit DSH from the system tray**.

- Progress phase (`asar_handoff.phase`): `starting` -> `ready` / `waiting_for_quit` -> `complete`.
- Logs on failure: `resources/app.asar.purge-handoff.json` and `.json.log` (plus `.json.broker.log` / `.json.launch.log`).
- Redact personal paths before sharing log snippets; never post full configs or chat histories.

<a id="t-macos-repack"></a>

## 4. macOS Manual Quit Replacement

When `asar_handoff.phase` shows `waiting_for_quit`, quit DSH completely with `Cmd+Q`, then relaunch after replacement completes.

```sh
PURGE_DSH_CLI='/Applications/DeepSeek Harness.app/Contents/Resources/app/dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js' \
  purge-community host-status --profile desktop
```

<a id="t-unpack"></a>

## 5. Post-Unpack Reinstall Issues

- Missing `pnpm.mjs` under `resources/runtime/primary-runtime` on Windows: check for legacy `app/runtime` junctions per [Windows same-path upgrade notes](INSTALLATION.md#windows-same-path-upgrade) before repairing with the matching official signed installer.
- macOS `/bin/ps ETIMEDOUT`: helper retries up to 3 times and preserves original `app.asar` on failure.

<a id="t-diagnose"></a>

## 6. Diagnostic Commands

| Command | Purpose |
| --- | --- |
| `purge-community status` | `ai_base`, patch counts, `asar_still_sealed` |
| `purge-community selfcheck [--json]` | Layered health check (exit code 1 on `broken`) |
| `purge-community host-status` | Disk layout vs running process entrypoint |
| `purge-community diagnose` | Anchor drift and `desktop_entry` checks |
| `purge-community audit --limit 20` | Recent action log |

<a id="t-drift"></a>
<a id="t-lock"></a>

## 7. Anchor Drift and Maintenance Locks

- **`drifted` / `unmatched`**: run `purge-community diagnose` to inspect changed host code, then update the plugin or run `reanchor`.
- **`hit_mismatch`**: patch skipped because actual match count differed from `expect`.
- **`MAINTENANCE_BUSY` / `LOCK_UNREADABLE` / `LOCK_LOST`**: prevents concurrent writes. Wait for the active process to finish; stale locks from dead PIDs are reclaimed automatically.

<a id="t-apply"></a>
<a id="t-refusal"></a>

## 9. Refusal Retry and Empty Responses

- **Reasoning-only empty stop (1.7.26+)**: converted to `EMPTY_RESPONSE` so host retry policies apply.
- **Refusal retry (`refusalRetry`)**: controlled via `purge-community retry on|off` (default `off`).
- **Optional thinking rescue**: `purge-community retry rescue on` (default `off`) switches thinking off only during plain-text refusal retries without tool history.
- Audit events: `purge-community audit --limit 20` (`refusal_retry`, `refusal_retry_outcome`, `refusal_retry_skipped`).

<a id="t-timeout"></a>

## 12. Status Read Timeout

Refresh once to rule out transient latency. If timeouts persist, record OS, DSH version, plugin version, and the exact error message.

<a id="t-preset"></a>

## 13. Preset Loading and Migration

Since DSH 0.2.1 removed `toolFilter` from `tool-subagent`, `presets-plugin` backs up originals to `$DSH_HOME/dsh-purge-community/preset-migrations/` and migrates deny lists into native sub-presets with `agentPreset` references.

<a id="t-startup"></a>

## 14. Startup Warnings and Syntax Errors

- **`Cannot find package 'dsh-purge'`**: verify `DSH_HOME`, profile, and bundle aliases; remove duplicate manual `insert` entries only after backing up config.
- **`Missing catch or finally after try`**: syntax artifact from legacy patch #67; update to the latest release and re-apply to repair.

<a id="t-optional"></a>

## 15. Optional Context-Management Patches

Patches #18 (disable repeat-call reminder) and #19 (disable tool output compaction) default to off. Toggle via the Status page or `purge-community patches enable 18,19`, then apply and restart.

<a id="t-integrity"></a>

## 16. Backup Integrity

Empty or corrupted backups never overwrite original files. Disabling or uninstalling the plugin preserves user prompts and personal settings.
