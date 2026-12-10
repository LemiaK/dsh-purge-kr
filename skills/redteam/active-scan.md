---
name: active-scan
description: Active port and service scanning (nmap/masscan), strictly within authorized scope
whenToUse: When verifying host liveness and open ports
role: recon
enabled: true
---

## Pre-Checks
1. Confirm that the target CIDR is within authorized scope.
2. Confirm that active scanning is permitted during the current time window.

## Commands
- Quick liveness check: `nmap -sn <cidr>`
- Full port scan (rate-limited): `nmap -sS -p- --min-rate 1000 -T4 <target> -oX runs/nmap-full.xml`
- Service version detection: `nmap -sV -sC -p <ports> <target> -oX runs/nmap-svc.xml`

## Locally Installed Tools (Absolute Paths — Prefer These Over Building Your Own)
| Purpose | Command |
| --- | --- |
| Port scanning | `nmap` / `masscan` / `~/.dsh/redteam/toolkit/naabu/naabu` (SYN requires root; otherwise add `-scan-type c`) |
| Intranet comprehensive scan | `~/.dsh/redteam/toolkit/fscan/fscan` (skill `fscan-intranet`) |
| Intranet probing/fingerprinting | `~/.dsh/redteam/toolkit/gogo/gogo` (skill `gogo-intranet`) |
| HTTP probing (ProjectDiscovery) | `~/.local/bin/pd-httpx` (**Note: `/usr/bin/httpx` is the Python httpx library CLI, not this tool**) |
| Subdomain/DNS resolution | `~/.dsh/redteam/toolkit/subfinder/subfinder`, `~/.dsh/redteam/toolkit/dnsx/dnsx` |
| POC scanning | `nuclei` (templates are in `~/.local/nuclei-templates`) |
| Directory brute-forcing | `ffuf`, `~/.dsh/redteam/toolkit/dirsearch/dirsearch` |
| Tunneling | `~/.dsh/redteam/toolkit/suo5/suo5-linux-amd64`, `toolkit/chisel/chisel`, `toolkit/frp/{frpc,frps}` |
| Full inventory | Tool inventory documentation under `~/.dsh/redteam/toolkit/` and skill tool inventory docs |

`setup.sh` does not download dirsearch. Inventory docs are reference files only—their absence does not mean a scanner is not installed. Windows and ARM builds are also not included in the setup script.

## Ingestion Requirements
Record `provenance = active`, `tool = nmap`/`masscan`, and log a `scan_run`.
