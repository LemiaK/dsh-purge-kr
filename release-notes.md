# 1.9.14

UI simplification, spacing consistency, and dead-code cleanup release for **dsh-purge Global**.

- Removed remaining LiangShen integration UI, `/dsh-purge/liangshen` route, patches (#28/#71), and locale keys.
- Simplified the Presets tab to a single **All presets** toggle with collapsible per-preset switches (`all` / `exclude`) and removed obsolete `allowlist` runtime-only transition code.
- Unified vertical section divider rhythm, Update section layout/button styling, and `tabular-nums` alignment across all tabs.
- Package: `dsh-purge-community-1.9.14.tgz`.

# 1.9.13

Repository cleanup and CI stabilization release for **dsh-purge Global**.

- Removed legacy documentation bloat, `AGENTS.md`, personal evaluation logs, unused release notes, obsolete workflows, and the bundled third-party LiangShen tarball.
- Removed the one-time `1.9.12` prompt transition logic and retired fixture.
- Stabilized the Linux/Windows CI matrix in `community.yml`, gated `auto-release.yml` on CI success, switched `market.yml` to direct commit pinning, and removed the hourly `market.yml` cron.
- Updated release titles to **dsh-purge Global**, refreshed all 9 READMEs, and carried forward the new UI and new default prompt.
- Package: `dsh-purge-community-1.9.13.tgz`.

# 1.9.12

Previous release on `wnduddld0513/dsh-purge-global` (`dsh-purge-community` 1.9.12).

- Carries forward the new UI, new default prompt, refusal retries, and selected upstream 1.9.3 installation fixes.
- Package: `dsh-purge-community-1.9.12.tgz`.
