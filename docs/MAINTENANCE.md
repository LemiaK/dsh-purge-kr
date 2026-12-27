# Maintenance, Migration, and Recovery Guide

Current version **1.9.13**. Package name is `dsh-purge-community`, distributed exclusively via GitHub Releases from this repository. Internal Cordis ID `dsh-purge`, HTTP prefix `/dsh-purge/*`, and user data directories remain unchanged. See [INSTALLATION.md](INSTALLATION.md) for installation procedures.

## Operating Principles

- **Verified hosts**: See [compatibility.md](compatibility.md) for verified DSH Desktop targets (0.3.0-rc.5 stable and 0.4.0-alpha/rc previews). Writes are aborted if layout probe signatures do not match. Run `selfcheck` or `diagnose` to confirm patch state per item.
- **Separated steps**: Install/update, host patching, and DSH restart are independent steps. Update checking (on by default) and auto-install (off by default) are configured separately.

## Snapshots and Backups

- Location: `$DSH_HOME/dsh-purge-community/backups/<id>/manifest.json` (deduplicated objects under `objects/`).
- Retention: last 5 snapshots + 1 per day up to 7 days, capped at 200 MB (active snapshot protected).
- Included: installed Purge package, profile `package.json` / `cordis.patch.yml` / `pnpm-lock.yaml`, Purge state, prompt/rule files.
- Never share raw backup archives publicly; profiles may contain private connection settings.

## Rollback and Recovery

```sh
purge-community backup
purge-community rollback <backup-id>

# When the plugin cannot load, run the CLI from a verified release tarball:
node package/bin/community.js rollback <backup-id>
```

## Windows `app.asar` Replacement and Manual Recovery

When applying patches to a sealed Windows desktop app, the handoff helper waits for DSH to exit completely, backs up the original `app.asar`, verifies SHA256, and swaps to the unpacked directory.

- Progress and logs: `resources/app.asar.purge-handoff.json` and `.json.log`.
- To restore the original `app.asar`: fully quit DSH, verify the backup path and `archive_sha256` with `Get-FileHash -Algorithm SHA256`, copy the backup back to `resources/app.asar`, and restart DSH.

## Optional Adapter Setting (`strictOmittedTools`)

By default, tool calls returned by legacy hosts that omit a tools list are preserved. Only when your adapter explicitly uses an omitted tools list to mean "no tools", set `"strictOmittedTools": true` in `$DSH_HOME/dsh-purge/continue-retry.json`.

## Release Checks

```sh
npm run check:docs     # verify version, README, and English-only docs
npm run check:client   # verify bundled client.js matches source
npm test               # run unit and contract tests
```
