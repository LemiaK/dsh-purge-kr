# Purge UI (`dsh-purge-panel`)

Standalone UI plugin for DeepSeek Harness. `dsh-purge` provides backend logic and APIs; `dsh-purge-panel` renders the sidebar entry and native-style settings panel.

## Usage

1. Install and enable `dsh-purge` first.
2. Install `dsh-purge-panel`, then open **+ -> Purge** in the right sidebar or plugin settings.

The two packages update independently. Disabling the UI package preserves all settings and data.

## Compatibility and Style Isolation

- Uses `/dsh-purge/*` and `/redteam/api` endpoints. Displays a banner on disconnect or version mismatch.
- Hides legacy entrypoints only via `.dshp-launch`, `.dshp-hero-chip`, `.dshp-tab-chip`, and `.dshp-dock`, cleaning up injected style nodes on disable.
- Uses the `dshpp-` class prefix and isolated locales to avoid collisions with host styles.
- Preserves unsaved input drafts across tab switches and status refreshes.

## Structure

Derived from YuJunZhiXue/dsh-purge 1.1.71 (MIT). Current version: `1.1.2`. Source lives in `src/`; `client.js` is the built bundle.

- `src/entry.js`: DSH slot registration and lifecycle
- `src/api/`: API client, timeouts, error handling, legacy route fallback
- `src/state/`: sidebar state, consent state, workspace subscriptions
- `src/components/`: settings pages, rules, skills, status, dialogs
- `src/shared/`: locales, version checks, shared React helpers
- `src/styles/`: stylesheets
- `src/vendor/drill.js`: drill console module

## Development

```sh
npm ci --ignore-scripts --legacy-peer-deps
npm run build
npm test
```
