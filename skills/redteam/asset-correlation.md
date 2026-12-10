---
name: asset-correlation
description: Asset correlation: graphing domains, IPs, /24 subnets, certificates, and services
whenToUse: When wrapping up reconnaissance and building an asset relationship view
role: recon
enabled: true
---

## Correlation Rules
- Domain resolution → `resolves` edge (domain → asset)
- /24 subnet membership → `contains` edge (segment → asset)
- Open port → `exposes` edge (asset → port)
- Shared certificate SAN → `shares_cert` edge

## Ingestion Requirements
Write to the edge table via `redteam_asset_link`; duplicate relationships are idempotent.
