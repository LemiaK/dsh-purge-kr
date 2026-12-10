---
name: redteam-setup
description: First-time setup guide: collect FOFA_KEY and VPS login details, verify channel availability, and define fallback criteria (the toolchain is obtained separately via the toolkit archive as needed)
whenToUse: When the user uses redteam mode for the first time; or when redteam_preflight reports onboarding.incomplete or broken skills; or when the user says the environment is not configured or asks to install tools
role: plan
enabled: true
---

# First-Time Setup Guide (Configure the Environment in One Pass)

**Trigger conditions** (run this skill if any of the following apply; do not skip):
- `redteam_preflight` returns `onboarding.complete=false`;
- preflight reports `broken` skills due to missing environment variables or an unconfigured VPS placeholder;
- the user is entering redteam mode for the first time, or explicitly states that the environment/tools are not configured.

**Core principle**: **Explain everything upfront and ask for everything in one pass.** Do not drip-feed requests to the user one item at a time — avoiding that is the entire purpose of this guide.

## 1. Check Whether the "Toolkit" Is Present (Not Bundled in the npm Edition)

The npm edition of `dsh-redteam-mode` **does not bundle the tool installer script or the 9 attack-chain skills** (tunnels / credentials / WebShell / reverse shells / lateral movement / unauthorized-access exploitation). Reason: npm's automated publish review flags packages that automatically download penetration-testing binaries on install as malicious behavior and blocks the entire package.

- `$DSH_HOME/redteam/setup.sh` **exists** (the toolkit was obtained directly or installed outside npm) → follow Sections 1 and 2 below directly;
- **does not exist** (`redteam_preflight` returns `onboarding.setup_script.exists=false`) → have **the user manually download** `dsh-redteam-mode-<version>-toolkit.tar.gz` from the project's GitHub Release, extract it, follow its bundled README directly, and then configure `FOFA_KEY` and the VPS manually per Section 3;
- **Neither is strictly required**: the 14 reconnaissance/detection skills bundled in this package (`fofa-recon` / `active-scan` / `nuclei-scan` / `web-fingerprint` / `dir-bruteforce`, etc.) work on their own, though objectives requiring host landing cannot be completed.

> **Red line**: This plugin **never downloads or installs any security tool on the user's behalf**. Explain what is needed and where to get it; the user downloads and runs it themselves.

## 2. What to Request from the User (List Everything at Once with "Why" and "Where")

| Requirement | Why It Is Required | Where It Goes | Impact If Missing |
| --- | --- | --- | --- |
| **FOFA_KEY** | Asset mapping (`fofa-recon`) uses it to enumerate the organization's internet-facing footprint; without it, discovery falls back to crt.sh + subdomain enumeration and **misses large numbers of peripheral and unregistered assets** | Environment variable `FOFA_KEY`, or written to `$DSH_HOME/.env` (the script can write it) | Degraded asset discovery: incomplete asset coverage impacts all four downstream stages |
| **VPS login details** (`user@ip` + private key path) | Reverse shells must land on a **publicly reachable, controlled host**; payload hosting and tunnel relays also depend on it | `REDTEAM_VPS_HOST` (`user@host`) / `REDTEAM_VPS_KEY` (private key path, default `$DSH_HOME/redteam/toolkit/vps/id_rsa`) | Cannot obtain server shells, host payloads, or pivot into internal networks |
| (Optional) Additional mapping platform keys | Quake / Hunter / ZoomEye differ significantly from FOFA and cross-checking uncovers additional assets | Environment variables, as needed | One fewer cross-verification source |
| (Optional) Permission for apt installs | Supplement missing system utilities | User runs `sudo apt install …` directly | Dependent skills run degraded |

**Communication rule**: After listing these items, **wait for the user to supply them**. Do not gloss over gaps with "I'll just start in degraded mode" — proceed degraded only if the user explicitly says to continue with the current setup.

**Caution**: Never commit user keys to the repository, paste them into reports, or include them in the `tool` field of `redteam_chain_add`. Store them only in `$DSH_HOME/.env` (the setup script already enforces `chmod 600`).

### How to Obtain `FOFA_KEY` (Be Ready to Guide the User)
1. Sign in to <https://fofa.info> → top-right avatar → **Personal Center → API Key**;
2. Personal plan limits: 10,000 queries/month, 1 request/second concurrency (**both scripts and skills cap at 1 req/s — do not increase this**, or error 45012 rate-limiting will trigger);
3. Self-check after obtaining it: `curl -s "https://fofa.info/api/v1/info/my?key=<KEY>"` — valid if `"error":false` is returned.

### How to Prepare the VPS (Be Ready to Guide the User)
- One **publicly reachable** Linux VPS (1 vCPU / 1 GB RAM is sufficient), with security group rules allowing `22` (SSH), `9000-9999` (reverse shell listener range), and `9100` (payload delivery);
- Place the SSH private key at `$DSH_HOME/redteam/toolkit/vps/id_rsa` with strict permissions (`chmod 600`);
- Verify connectivity: `ssh -i <private_key> <user>@<ip> 'echo ok'`;
- **Payload hosting service**: `~/payload` directory on the VPS + `python3 -m http.server 9100` (persistent inside tmux), so targets can pull tools directly via `curl http://<ip>:9100/fscan`.

## 3. Post-Configuration Verification (Setup Is Complete Only After Verification)

Verify each item directly — **do not rely solely on file existence**:

```bash
# 1) Verify FOFA key validity
curl -s "https://fofa.info/api/v1/info/my?key=$FOFA_KEY" | grep -o '"error":[a-z]*'

# 2) Verify VPS reachability (the toolkit's check script verifies whether the payload service is running)
ssh -i $DSH_HOME/redteam/toolkit/vps/id_rsa -o BatchMode=yes <user>@<ip> 'echo ok'

# 3) Verify the skill registry
#    Re-run redteam_preflight and inspect which skills actually appear in the available list
```

> Verification of tool binaries and nuclei templates is handled by the toolkit's `redteam-setup.sh --check` (not present in the npm edition; see Section 1).

## 4. Final Step: Write the Completion Marker and Re-Check

After populating the configuration, write the completion marker (the toolkit script writes this automatically with `--yes`; otherwise write it manually):

```bash
mkdir -p "$DSH_HOME/redteam" && date -Is > "$DSH_HOME/redteam/.setup-complete"
```

Next, **run `redteam_preflight` again** to confirm `onboarding.complete=true` and that `broken` is either empty or contains only items whose degradation the user explicitly accepted.
Summarize the final state to the user in three parts: **available / missing / impact of missing items**.

**After editing `$DSH_HOME/.env`, `dsh web` must be restarted** so the running process picks up the new environment variables — inform the user explicitly (the agent cannot restart it on their behalf).

## 5. When the User Declines to Provide Certain Resources (Degradation Criteria)

| Missing Resource | Fallback Plan | Limitations That Must Be Disclosed to the User |
| --- | --- | --- |
| `FOFA_KEY` | crt.sh Certificate Transparency + `passive-recon` + `recon-pipeline` (subfinder/ksubdomain/dnsx) + search engines and filing records | **Incomplete asset coverage**; unregistered and peripheral assets will be missed, lowering the score ceiling |
| VPS | Pursue only outcomes that require no host landing (account access, data exposure, unauthorized access, WebShell delivery) | **Cannot obtain server shells or enter internal networks**; `boundary`/`internal`/`central-system` scoring items are effectively unavailable |
| System tools (nuclei, etc.) | Use toolkit alternatives (httpx/subfinder remain available) | Vulnerability discovery capability drops sharply and N-day detection is largely disabled |
| Everything missing | Pure passive information gathering and asset inventory only | Clearly inform the user that this engagement can proceed only through the recon stage |

**Record all degradation decisions in the report**: the user must know the exact conditions under which the engagement was run.
