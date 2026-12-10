---
name: dir-bruteforce
description: Directory and file brute-forcing: admin panels, backup archives, exposed configs, source code, and VCS repositories (ffuf/feroxbuster/dirsearch/gobuster)
whenToUse: When a web target is confirmed live but fingerprints reveal no direct N-day leads; when uncovering hidden paths such as admin panels, backups, configs, source code, or upload endpoints
role: vuln-scan
enabled: true
---

# Directory and File Brute-Forcing (Primary Foothold Discovery)

**In practice, most initial footholds come from directory brute-forcing rather than CVEs**: admin panels (`/admin`), backups (`www.zip`), configs (`.env`), source repositories (`.git/`), API docs (`swagger-ui.html`), upload endpoints, debug pages, and actuator/druid monitoring consoles.
This skill covers four locally installed tools. **Do not rely on just one** — their wordlists and filtering logic differ and complement each other.

## Local Tools

| Tool | Path | Version | Characteristics |
| --- | --- | --- | --- |
| **feroxbuster** | `/usr/bin/feroxbuster` | 2.13.1 | Rust; strongest recursive brute-forcing, automatically follows directory trees. **First choice** |
| **ffuf** | `/usr/bin/ffuf` | 2.1.0-dev | Fastest and most flexible; supports multi-wordlist, vhost, and parameter fuzzing |
| **dirsearch** | `$DSH_HOME/redteam/toolkit/dirsearch/dirsearch` | v0.5.0 | Python; not downloaded by `setup.sh`, must be placed at this path manually |
| **gobuster** | `/usr/bin/gobuster` | — | Lightweight and reliable; supports `dir`, `dns`, and `vhost` modes |

## 1. feroxbuster (First Choice: Recursive + Auto-Filtering)

```bash
feroxbuster -u https://target.example.com \
  -w /usr/share/seclists/Discovery/Web-Content/raft-large-directories.txt \
  -x php,asp,aspx,jsp,html,js,zip,tar.gz,bak,sql,txt,xml,json,config \
  -d 3 -t 30 --rate-limit 80 --timeout 10 \
  --filter-status 404 --filter-size 0 \
  -o runs/ferox-target.txt --json -o runs/ferox-target.json
```

Key points: keep `-d 3` (recursion depth) modest; use `--rate-limit` to avoid overwhelming the server; always include **backup and config extensions** in `-x`.

## 2. ffuf (Fastest; Multi-Wordlist / Vhost / Parameter)

```bash
# Directories and files (two passes: directories first, then extensions on discovered directories)
ffuf -u https://target/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt \
  -mc 200,204,301,302,307,401,403,500 -fc 404 -t 40 -rate 80 -timeout 10 \
  -o runs/ffuf-dir.json -of json

# Sensitive files (backups/configs/source/keys)
ffuf -u https://target/FUZZ -w /usr/share/seclists/Discovery/Web-Content/quickhits.txt \
  -mc all -fc 404 -t 40 -o runs/ffuf-quick.json -of json

# Virtual host discovery (co-hosted sites on the same IP; frequently yields peripheral assets)
ffuf -u https://target/ -H "Host: FUZZ.example.com" \
  -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-20000.txt \
  -fs 0 -mc all -t 50 -o runs/ffuf-vhost.json -of json
```

## 3. dirsearch (Rich Wordlist, Ideal for Gap-Filling)

```bash
$DSH_HOME/redteam/toolkit/dirsearch/dirsearch \
  -u https://target.example.com -e php,asp,aspx,jsp,zip,bak,txt,sql,json \
  --random-agent -t 30 --delay 0.1 --exclude-status 404 \
  -r -R 3 --format json -o runs/dirsearch-target.json
```

## 4. gobuster (Lightweight Fallback)

```bash
gobuster dir -u https://target -w /usr/share/seclists/Discovery/Web-Content/common.txt \
  -x php,asp,aspx,jsp,zip,bak -t 30 -k -o runs/gobuster-target.txt
```

## Wordlists (Already Local — Prefer These)

| Purpose | Path |
| --- | --- |
| Large directory wordlist | `/usr/share/seclists/Discovery/Web-Content/raft-large-directories.txt` |
| Medium directory wordlist | `/usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt` |
| Common files | `/usr/share/seclists/Discovery/Web-Content/common.txt` |
| Sensitive files (quickhits) | `/usr/share/seclists/Discovery/Web-Content/quickhits.txt` |
| Subdomains (for vhost) | `/usr/share/seclists/Discovery/DNS/subdomains-top1million-20000.txt` |

Wordlist directories: `/usr/share/seclists`, `/usr/share/wordlists`. **When wordlists are absent**, build a small custom wordlist from organization terms already collected in `redteam_credential_list` (brand names, abbreviations/initials) — targeted small wordlists often outperform generic large ones.

## High-Value Findings (Follow Through Immediately on Hits)

| Hit | Next Step |
| --- | --- |
| `/admin`, `/manage`, `/login`, admin portal paths | Pivot to account access: default/weak passwords (skill `credential-attack`) |
| `.git/`, `.svn/`, `.env`, `config.php.bak`, `www.zip`, `web.rar` | **Source/config exposure**: download and search for DB connection strings, keys, and hardcoded accounts → `redteam_credential_add` |
| `swagger-ui.html`, `/v2/api-docs`, `/openapi.json` | Extract full endpoint inventory → test for unauthenticated access and authorization bypass (skill `unauth-exploit`) |
| `actuator`, `druid`, `/console`, `/jmx` | Unauthenticated monitoring consoles; frequently lead directly to RCE or DB access |
| Upload endpoints, import, backup restore, template/report designers | Hand off to exploitation to build a getshell chain |
| `.ssh/`, `id_rsa`, `*.pem`, `*.jks` | Exposed private keys → attempt immediate login (`ssh -i`) |

## Noise Reduction and Self-Protection

1. **Filter soft-404s first**: request a random nonexistent path to check its status code and response length, then set `--filter-size` / `-fs` accordingly.
2. **Rate limiting**: start at `-rate 80` / `--delay 0.1` / `-t 30`; if blocked by a WAF (high volume of 403/429), throttle down to 5–10 req/s first.
3. **Avoid destructive paths**: never brute-force state-changing paths such as `/logout`, `/reboot`, `/shutdown`, `/delete*`, or `/reset*`, and exclude them even if present in wordlists (they cause service disruption and do not count toward exercise scoring).
4. **Abandon after >3 blocks**: mark the asset abandoned (`redteam_asset_test` `status=abandoned` + `blocked=true`) and move on.
5. **Use a tunnel for intranet targets**: feroxbuster `--proxy socks5://127.0.0.1:1080`, ffuf `-x socks5://127.0.0.1:1080` (skill `suo5-tunnel`).

## Output and Ingestion (Mandatory)

1. **Hidden paths themselves are not scoring items, but every productive finding must be logged**:
   - Admin panels / upload points / API docs → append to the asset's `redteam_asset_test` `surface` field and hand off to vuln-scan/exploit;
   - Exposed source / configs / keys / credentials → `redteam_credential_add` (`source=config-exposure`, path and command in `tool`, plaintext in `secret_value`);
   - Unauthenticated endpoints / monitoring consoles → log immediately via `redteam_vuln_add` (including `evidence` response) + `redteam_http_evidence_add`.
2. Log every key action with `redteam_chain_add`: `stage_code=internet` (or `internal`), exact command in `tool` (e.g., `feroxbuster -u https://target -w raft-large-directories.txt -x php,zip,bak -d 3 --rate-limit 80`), and hit summary in `result` (e.g., `hit /admin/, /backup/www.zip, /.env`).
3. Immediately report back `status`/`test`/`surface` via `redteam_asset_test` upon completion — without recorded status, the next operator will duplicate the scan.
4. Store all wordlists and result files under `runs/` (reports must remain reproducible).
