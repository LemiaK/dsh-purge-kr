# dsh-purge Global — DSH custom market index

In DSH, open **Plugins → Experimental plugins → More**, enable **Custom plugin market**, then open **Discover → Add index source** and register:

```text
https://wnduddld0513.github.io/dsh-purge-global/index.json
```

Keep the npm registry at its working value. The registry is a separate setting used to download npm dependencies. On older hosts without custom market support, install directly from the [GitHub release tarball](https://github.com/wnduddld0513/dsh-purge-global/releases/latest).

## Index contents

- Follows the official DSH format-1 market index.
- Publishes verified stable releases of `dsh-purge-community` from `wnduddld0513/dsh-purge-global`.
- Pins every source entry to a full Git commit SHA and the matching release asset digest.
- Is rebuilt and deployed to GitHub Pages after a verified release.

Official specification: https://deepseek-harness.github.io/deepseek-harness/en/guide/plugin-market
