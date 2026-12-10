---
name: recon-pipeline
description: "ProjectDiscovery recon pipeline: subfinder->dnsx->naabu->httpx->katana to map a domain's external attack surface in one pass"
whenToUse: During recon after obtaining a domain or organization name to systematically run subdomain enumeration -> DNS resolution -> port discovery -> liveness checks -> page and endpoint collection
role: recon
enabled: true
---

# External Recon Pipeline (ProjectDiscovery)

Turning a single domain into an alive asset inventory with titles, tech stacks, and open ports is the standard recon workflow.
The stages follow a **fixed order**: subdomain enumeration -> DNS resolution -> port discovery -> HTTP liveness/fingerprinting -> page and endpoint collection.

## Local Tools

| Tool | Path | Version | Role |
| --- | --- | --- | --- |
| subfinder | `$DSH_HOME/redteam/toolkit/subfinder/subfinder` | v2.16.0 | Passive subdomain enumeration (multi-source aggregation) |
| dnsx | `$DSH_HOME/redteam/toolkit/dnsx/dnsx` | v1.3.1 | Batch DNS resolution, DNS brute-forcing, wildcard DNS filtering |
| naabu | `$DSH_HOME/redteam/toolkit/naabu/naabu` | v2.6.1 | Fast port scanning (SYN requires root; otherwise use `-scan-type c`) |
| httpx | `$DSH_HOME/redteam/toolkit/httpx/httpx` (wrapper `~/.local/bin/pd-httpx`) | v1.12.0 | HTTP liveness, page titles, tech detection, status codes |
| katana | Not installed (use the `browser-automation` skill when crawling is needed) | — | Crawler for page and endpoint discovery |
| ksubdomain | `$DSH_HOME/redteam/toolkit/ksubdomain/ksubdomain` | v0.7 | Stateless subdomain brute-forcing (faster than dnsx brute-force) |
| OneForAll | `$DSH_HOME/redteam/toolkit/oneforall/OneForAll-0.4.5/` (source, requires `.venv`) | v0.4.5 | All-in-one subdomain collector (large wordlist, slower but thorough) |

> Warning: **`/usr/bin/httpx` is the Python httpx library CLI, NOT ProjectDiscovery's httpx** — always use `pd-httpx` or the absolute path.

## Standard Pipeline

```bash
mkdir -p runs
TK=$DSH_HOME/redteam/toolkit
D=example.com

# 1) Subdomain enumeration (passive, multi-source)
$TK/subfinder/subfinder -d $D -all -silent -o runs/subfinder-$D.txt
# Optional: stateless brute-forcing (when a wordlist is available)
# $TK/ksubdomain/ksubdomain -d $D -f /usr/share/seclists/Discovery/DNS/subdomains-top1million-20000.txt

# 2) Wildcard DNS filtering + live resolution (dnsx removes wildcard noise — critical step)
cat runs/subfinder-$D.txt | $TK/dnsx/dnsx -silent -a -resp -o runs/dnsx-$D.txt
awk '{print $1}' runs/dnsx-$D.txt | sort -u > runs/alive-domains-$D.txt

# 3) Port scan (quick top100 pass first, then full port scan on live hosts)
$TK/naabu/naabu -l runs/alive-domains-$D.txt -top-ports 100 -silent -o runs/naabu-$D.txt
# Full ports (slower; verify scope first): -p - -rate 1000

# 4) HTTP liveness and fingerprinting (title / status code / tech stack / server)
$TK/httpx/httpx -l runs/alive-domains-$D.txt -ports 80,443,8080,8443,8000,8888,9000 \
  -title -status-code -tech-detect -web-server -follow-redirects -silent \
  -json -o runs/httpx-$D.jsonl

# 5) Compile asset list (URL list feeds directory brute-forcing / vulnerability scanning)
python3 - <<'PY'
import json
out=set()
for line in open('runs/httpx-'+'$D'+'.jsonl'):
    try: j=json.loads(line)
    except: continue
    if j.get('url'): out.add(j['url'])
open('runs/alive-urls.txt','w').write('\n'.join(sorted(out)))
print('Alive URLs:', len(out))
PY
```

## Single-Command Quick Reference (When Skipping the Full Pipeline)

```bash
# Subdomains only
$TK/subfinder/subfinder -d example.com -all -silent

# Live URLs only (when you already have a domain list)
pd-httpx -l domains.txt -silent -o alive.txt

# Ports only (single IP, full ports)
nmap -sS -p- --min-rate 1000 -T4 1.2.3.4 -oX runs/nmap-1.2.3.4.xml   # active-scan skill
$TK/naabu/naabu -host 1.2.3.4 -p - -rate 1000 -silent
```

## Division of Labor with Other Skills

| Scenario | Skill to Use |
| --- | --- |
| Org name / domain -> internet asset surface (including unregistered & sibling-org assets) | **`fofa-recon`** (search engine mapping, broadest coverage) |
| Domain -> subdomains -> liveness -> fingerprints | **This skill** (standardized pipeline) |
| Zero target contact (strictly passive) | `passive-recon` (crt.sh / dig / whois) |
| Intranet subnet mapping | `gogo-intranet` (**do not run this skill against internal networks**) |
| SPA / JS-rendered pages and endpoint lists | `browser-automation` / `kimi-webbridge` |
| Detailed port/service versions on live hosts | `active-scan` (nmap / masscan) |

**Recommended order**: expand the org-wide asset view with `fofa-recon` -> run this pipeline per domain for liveness and fingerprints -> confirm exact service versions on key IPs with `active-scan`.

## Discipline

1. **Test only in-scope targets**: `naabu` full-port scans and `ksubdomain` brute-forcing are **active** operations — confirm scope before running.
2. **Rate limiting**: start `naabu` at `-rate 1000`; `subfinder` uses passive sources only and is quieter (and uses less quota) without `-all`.
3. **Wildcard DNS**: `dnsx` filters wildcards; if results still show many random subdomains pointing to the same IP, the target uses wildcard DNS — add `-wd` or switch brute-force wordlists.
4. **API keys (optional enhancement)**: configuring `~/.config/subfinder/provider-config.yaml` enables sources like Shodan, Censys, and VirusTotal (**keys must be supplied by the user**; see `redteam-setup`); free sources work without keys.

## Output and Ingestion (Mandatory)

1. **Per-asset `redteam_asset_add`**: include `target` (domain/IP), `names` (domains), `ports` (including `url=host`, `title`, `product=server`), `provenance=passive` (subfinder/dnsx stage) or `active` (naabu/httpx active probing), and `tool` (exact tool name).
2. **Automatic /24 C-block creation** (handled automatically by `redteam_asset_add`) -> build the asset graph via `redteam_asset_link` with `resolves` (domain->IP) and `contains` (C-block->IP) edges (see `asset-correlation`).
3. Record `redteam_chain_add` at each stage: `stage_code=recon`, exact command in `tool`, and count summary in `result` (e.g., `subfinder found 42 subdomains -> dnsx live 31 -> naabu open 87 ports -> httpx live 19 sites`).
4. **Flag boundary assets**: test/pre-prod environments (`test`/`dev`/`uat`/`pre`/`staging`), legacy systems, non-standard ports, and sites sharing the same C-block/IP under a different registrant — record these in `note` as high-priority targets for triage.
5. Report conclusions to the lead **with numbers**: subdomain count / live IP count / open port count / live site count / high-priority target count.
