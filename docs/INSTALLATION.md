# Installation, Upgrade, and Verification Guide

Current version **1.9.13**. Supported installer platforms: Linux CLI/Web, macOS Desktop, and Windows 11 (PowerShell 5.1/7).

## Before Installing

- Launch DSH once to initialize the profile directory.
- Default data home is `~/.dsh`. Default profile is `desktop` for the legacy Desktop CLI and `web` for standalone `@deepseek-ai/dsh` CLI/Web.
- The installer never stops running tasks or restarts DSH automatically. Restart DSH manually after installation completes.
- Administrator rights and global Node/pnpm installs are not required.

<a id="android-profile-access"></a>

### `EACCES` on dsh-go Mobile Local Engine

The mobile local engine reads and writes the profile using Android app permissions. Installing as `root` inside proot can create ownership conflicts on `package.json`. Use the in-app plugin manager or built-in terminal instead.

```sh
profile="${DSH_HOME:-$HOME/.dsh}/profiles/web"
ls -ldn "$profile" "$profile/package.json" "$profile/node_modules/.bin" "$profile/.plugin-manager"
```

<a id="install-addresses"></a>

## DSH Install Dialog Addresses

| Purpose | DSH Field | Value |
| --- | --- | --- |
| Search plugin in Browse | Add index source | `https://wnduddld0513.github.io/dsh-purge-global/index.json` |
| Install directly in Add plugin | Package name or address | Versioned `dsh-purge-community-<version>.tgz` URL from [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) |
| Dependencies (`yaml`, etc.) | Install source (npm registry) | Keep default (`https://registry.npmjs.org/` or your private registry) |

If logs show `ERR_PNPM_FETCH_404` on `github.com/.../yaml`, switch **Install source** to the official npm registry (or your private registry) and retry with the TGZ URL.

## `application: failed` or Missing Exports After Upgrade

An already running host process may still hold previous modules in memory after an upgrade:

1. Wait for the install command to finish and capture the first error if any.
2. Save your work, fully quit DSH Desktop (or stop the Web process), and restart with the same profile. Reloading the browser tab does not restart the backend.
3. Verify no import errors repeat and the Purge panel opens normally.

## Community Installer Options

See [README Installation](../README.md#installation) for copy-paste commands.

- **macOS**: defaults to `/Applications/DeepSeek Harness.app` (`DSH_APP`, `DSH_HOME`, `--profile=<name>`, `--version=<ver>`).
- **Windows**: supports `-DshExe`, `-DshHome`, `-Profile`, `-Version`.
- **Linux CLI/Web**: supports `DSH_NODE`, `PURGE_DSH_CLI`, `DSH_HOME`, `--profile=<name>`, `--archive=/abs/path.tgz --sha256=<hash>`.
- **`--dry-run` / `-DryRun`**: resolves profile/CLI, downloads the release, and verifies SHA256 without modifying the installation.

## Startup Warning: `Cannot find package 'dsh-purge'`

1. Confirm `DSH_HOME`, profile, bundle, and dependency aliases for the failing process.
2. Back up `cordis.patch.yml`, `package.json`, and lockfile.
3. Only if a manual `insert` duplicates the bundle entrypoint, move its `config` under an id-only override:

```yaml
- id: dsh-purge
  config:
    autoUpdateOnStart: false
```

<a id="cli-rollback"></a>

## CLI Rollback

```sh
# macOS / Linux (Web)
export DSH_HOME="${DSH_HOME:-$HOME/.dsh}"
export DSH_PROFILE="${DSH_PROFILE:-web}"
export PURGE_DSH_CLI="$(command -v dsh)"
node "$DSH_HOME/profiles/$DSH_PROFILE/node_modules/dsh-purge-community/bin/community.js" status
# Replace `status` with `rollback "<backup-id>"` to restore.
```

```sh
# macOS Desktop
export DSH_APP="${DSH_APP:-/Applications/DeepSeek Harness.app}"
export DSH_HOME="${DSH_HOME:-$HOME/.dsh}"
export DSH_PROFILE="${DSH_PROFILE:-desktop}"
ELECTRON_RUN_AS_NODE=1 "$DSH_APP/Contents/MacOS/DeepSeek Harness" "$DSH_HOME/profiles/$DSH_PROFILE/node_modules/dsh-purge-community/bin/community.js" status
```

## Download Diagnostics

- Set `PURGE_DOWNLOAD_TIMEOUT_MS` (default `180000`, range `30000`–`900000`) for slow networks.
- Transient failures get bounded `fetch` retries followed by one system `curl` fallback. TLS and SHA256 verification remain mandatory.

<a id="isolated-acceptance"></a>

## Isolated Acceptance Commands

```sh
node --test test/install-registry.test.mjs test/bootstrap-install.test.mjs
node scripts/check-install-instructions-runtime.mjs "$TEST_RUNTIME" "$TEST_DSH_CLI" "$LEGACY_TGZ" "$RELEASE_TGZ" "$TEST_FIXTURE_ROOT"
```

<a id="windows-same-path-upgrade"></a>

## Windows Same-Path Upgrade Notes

On unpacked Windows desktop installations running older Purge versions, update to the latest Purge release and run **Apply** before overwriting with the official installer so legacy `app/runtime` junctions are safely released.

Release TGZ packages built by CI include `lib/official-installer.exe` and its SHA256 manifest. Run `node scripts/build-official-installer.mjs`, `npm pack --ignore-scripts`, and `node scripts/smoke.mjs --release` when validating a release archive on Windows.

If a legacy profile uses a floating `releases/latest/download` URL that blocks other plugin installs, migrate it with:

```sh
node package/bin/community.js migrate /path/to/verified-dsh-purge-community.tgz
```
