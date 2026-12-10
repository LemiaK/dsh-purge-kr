---
name: nuclei-scan
description: "Template-based vulnerability scanning with nuclei: 13,000+ templates covering CVEs, exposures, misconfigurations, and default credentials for N-day and 1-day detection"
whenToUse: During vulnerability discovery after obtaining an alive asset list to batch-check N-day/1-day flaws, or to quickly verify whether templates exist for a known component version
role: vuln-scan
enabled: true
---

# nuclei (Template-Based Vulnerability Detection)

`nuclei` is the **workhorse** of the vulnerability discovery phase: a single command covers CVEs, exposures, misconfigurations, default credentials, and unauthorized access.
A local template library is already installed (paths below) — **do not search the internet for duplicate PoCs first**.

## Local Binary and Templates

| Item | Value |
| --- | --- |
| Binary | `/usr/bin/nuclei` (v3.11.1) |
| Template library | `~/.local/nuclei-templates` (**13,742 templates**) |
| Template version | v10.9 (updated 2026-09-18) |
| Config | `~/.config/nuclei/config.yaml`, `.templates-config.json` |

Template breakdown (cite by category in reports): `http/` 11,364 (including `http/cves` 4,320, `http/misconfiguration` 981, `http/vulnerabilities` 961, `http/exposures` 707, `http/default-logins` 307), `cloud/` 663, `file/` 447, `network/` 282, `dast/` 251.

**Updating templates**: `nuclei -update-templates` (no more than once a week; verify with `-tl` after updating).

## Basic Usage

```bash
# 1) Quick single-target check (see what matches without heavy probing)
nuclei -u https://target.example.com -severity critical,high,medium -rl 30 -c 15

# 2) Batch scan against alive URLs exported from the asset store
nuclei -l runs/alive-urls.txt -severity critical,high -rl 50 -c 25 \
  -jsonl -o runs/nuclei-$(date +%m%d-%H%M).jsonl

# 3) Targeted templates (when component version is known -> high hit rate, low noise)
nuclei -u http://target:8080 -t http/cves/2021/CVE-2021-44228.yaml
nuclei -u http://target -t http/exposures/ -t http/default-logins/

# 4) Batch scan by tags
nuclei -l runs/alive-urls.txt -tags seeyon,weaver,panel,exposure -rl 20

# 5) Dry-list templates that would run (assess coverage without sending packets)
nuclei -l runs/alive-urls.txt -tags cve -tl
```

## Key Flags (Commonly Used Here)

| Flag | Purpose | Recommendation |
| --- | --- | --- |
| `-rl` | Max requests per second | 30–50 on internet targets; drop to 5 after hitting a WAF |
| `-c` | Concurrent templates | 15–25; higher values can crash small sites |
| `-severity` | Filter by severity | Exercises only score `critical,high` (medium/low yield no points) |
| `-tags` / `-t` | Template filter | Prefer targeted selection when fingerprint clues exist; avoid blind full scans |
| `-jsonl -o` | Structured output | **Always save under `runs/`** for report citations |
| `-proxy` | Proxy routing | Use `cn-proxy-pool` for evasion; **for internal targets through suo5, pass `-proxy socks5://127.0.0.1:1080`** |
| `-H` | Custom header | Pass Cookie/Token to test authenticated surfaces |
| `-duc` | Disable update check | Saves time during batch runs |
| `-stats -si 30` | Progress output | Monitor long-running scans |

## Knowledge Base Integration (Search First, Avoid Duplicate Work)

Run `redteam_poc_search` before scanning (by CVE / component / version / body signature). It searches two layers at once: **the local PoC knowledge base + the local nuclei template library**.
On a hit, pull the full content with `redteam_poc_get` or run `nuclei -t <template>` directly; only search online if both layers miss, and write a custom template only as a last resort.

Feed verified new templates/exploits back into the knowledge base via `redteam_poc_add` (include `category` + `engagement` + `asset_target` + `verified` + `verified_note`, with engagement-specific target details sanitized).

## Noise Control and Self-Protection (Critical)

1. **Default ignore file excludes dangerous tags**: `~/.config/nuclei/.nuclei-ignore` excludes `dos`, `local`, `fuzz`, `bruteforce`, and `txt-service` by default — **never remove these exclusions** just to broaden coverage. DoS templates can knock over production systems and ruin the exercise.
2. **Probe narrow, then go deep**: start with a `-severity critical,high` pass; drill down only on hits rather than launching a full blast up front.
3. **Handling WAFs / blocks**: lower `-rl` to 5, add `--delay 1s`, rotate the UA (`-H "User-Agent: ..."`), and switch egress via `cn-proxy-pool` if needed; **if the same target blocks you more than 3 times cumulatively, abandon it immediately** (`redteam_asset_test` `status=abandoned` + `blocked=true`) and move on.
4. **Avoid peak hours on production**: test scheduled-job or batch-processing templates (anything triggering syncs or re-indexing) on staging/test assets first.

## Output and Ingestion (Mandatory)

Ingest results immediately after each run — **do not batch everything until the end**:

1. Read `runs/nuclei-*.jsonl` and call `redteam_vuln_add` for each finding:
   - `title` (template name + hit point), `severity`, `cve` (from template `classification.cve-id`), `target` (**including port**), `evidence` (matched response / signature / `matched-at`), `confidence=confirmed` (a nuclei hit is already response-verified), `gained` (what impact it grants), `agent=vuln-scan`.
2. **One `redteam_http_evidence_add` per confirmed vulnerability**: request line + Host + key request headers + response summary (the template's `curl-command` field can be reused directly).
3. Record `redteam_chain_add` for key actions: `stage_code=recon` or `internet`, **exact command in `tool`** (e.g., `nuclei -l runs/alive-urls.txt -severity critical,high -rl 50 -jsonl -o runs/nuclei-0918.jsonl`), and result summary in `result` (e.g., `3 hits: CVE-2023-xxxx (critical)...`).
4. Update asset status via `redteam_asset_test` as soon as testing finishes: `status` (`testing`/`tested`/`no_surface`/`blocked`), `test` (append-only summary), `surface` (remaining attack surface).
5. **Log only scoreable surfaces**: for non-scoring findings (info disclosure, version banners, CORS/CSRF, SSL/TLS, or response-header issues), **record a one-line exclusion note only** — do not dig deeper or re-scan.

## Common Pitfalls

| Symptom | Cause | Fix |
| --- | --- | --- |
| Zero hits | Target is non-HTTP or templates are ignored | Run with `-tl` to see which templates execute and verify protocol (`-t http/` vs `network/`) |
| Many `could not resolve` errors | Dead entries in URL list | Pre-filter liveness with `pd-httpx`: `pd-httpx -l all.txt -o alive-urls.txt -silent` |
| Flood of low/info hits | Missing severity filter | Add `-severity critical,high,medium` during exercises |
| Target crashes | Concurrency too high or DoS templates ran | Lower `-rl`/`-c`; confirm the ignore file was not modified |
| Cannot reach internal targets | Missing tunnel proxy | Pass `-proxy socks5://127.0.0.1:<suo5_port>` (see `suo5-tunnel`) |
