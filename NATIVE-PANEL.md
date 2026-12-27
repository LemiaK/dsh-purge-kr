# Purge Standalone Sidebar UI (`dsh-purge-panel`)

The standalone `dsh-purge-panel` UI plugin lives under `packages/purge-panel`. Original author: YuJunZhiXue/dsh-purge (MIT license preserved in root and package `LICENSE`).

## Install and Update

`dsh-purge` provides backend logic and `/dsh-purge/*` APIs; `dsh-purge-panel` provides the sidebar tab and native settings UI. They update independently.

```sh
cd packages/purge-panel
npm ci --ignore-scripts --legacy-peer-deps
npm run build
npm test
npm pack --ignore-scripts
dsh plugin --profile desktop add ./dsh-purge-panel-1.1.2.tgz
```

Enable `dsh-purge` first, then install the UI package and open **+ -> Purge** in the sidebar.

## Verification

`npm test` verifies tab registration, draft preservation across tab switches and refreshes, hiding legacy entrypoints, version mismatch banners, and service error messages.

See [packages/purge-panel/README.md](packages/purge-panel/README.md) for module layout. Always rebuild `client.js` after editing source files.
