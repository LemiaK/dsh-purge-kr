---
name: web-fingerprint
description: Web service fingerprinting: frameworks, middleware, CMS, and component versions
whenToUse: When HTTP/HTTPS services have been discovered and their technology stack needs to be identified
role: recon
enabled: true
---

## Method
1. Response headers: `Server`, `X-Powered-By`, and `Set-Cookie` signatures.
2. Page artifacts: favicon hashes, static asset paths, error pages, and `robots.txt`.
3. Active probing: nuclei tech-detection templates `nuclei -u <url> -tags tech`; for HTTP liveness and tech-stack aggregation use `~/.local/bin/pd-httpx -l urls.txt -tech-detect -title -status-code -web-server` (**always use `pd-httpx` for the ProjectDiscovery binary — `/usr/bin/httpx` is the Python library CLI**).
4. Subnet-wide bulk fingerprinting: use the `gogo-intranet` skill (`gogo -i <cidr> -p top2 -v --af`; include `-v` for active fingerprinting).
5. Version correlation: infer products and versions from fingerprints to prepare for vulnerability checks.

## Storage Requirements
Record entries in the `fingerprint` table: `category` (framework/middleware/CMS/component), `vendor`, `product`, `version`, and `evidence`.
