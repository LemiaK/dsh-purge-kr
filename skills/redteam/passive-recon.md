---
name: passive-recon
description: "Passive reconnaissance: collect target intelligence using only public data sources without contacting target hosts"
whenToUse: When collecting target asset information without exposing your presence
role: recon
enabled: true
---

## Data Sources
- Certificate Transparency logs (crt.sh): `curl -s "https://crt.sh/?q=%25.<domain>&output=json" | jq -r '.[].name_value' | sort -u`
- DNS records: `dig +short <domain> A/AAAA/MX/TXT/NS`
- WHOIS: registrant, IP ranges, ASN
- Search engines and code hosting platforms: leaked subdomains, keys, internal addresses
- Public internet scan data (Shodan/Censys/FOFA, etc., requires API access)

## Ingestion Requirements
Call `redteam_asset_upsert` for every finding, with `provenance` fixed to `passive` and the specific data source recorded in `tool`.
