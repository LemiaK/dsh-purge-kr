---
name: browser-automation
description: Dependency-free Chrome/Chromium automation for JS-rendered page capture, screenshots, JS execution, and endpoint extraction (headless fallback + playwright-cli)
whenToUse: When SPA rendering, JS-generated content extraction, screenshot evidence capture, or bulk page collection is needed (preferred when the Kimi extension is unavailable)
role: recon
enabled: true
---

# Browser Automation (Headless Chrome)

Local environment: `/usr/bin/chromium` 150.0.7871.181, `DISPLAY=:10.0`, Node v22.23.2.

## 1. Dependency-Free: Chromium CLI (Most Reliable)
```bash
CHROME=/usr/bin/chromium
FLAGS="--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage --virtual-time-budget=8000"

# 1) Capture rendered DOM (retrieves content even for SPAs)
$CHROME $FLAGS --dump-dom "https://target.example.com/" 2>/dev/null > runs/page.html

# 2) Extract plain text only
$CHROME $FLAGS --dump-dom "https://target.example.com/" 2>/dev/null \
  | python3 -c "import sys,re;h=sys.stdin.read();print(re.sub(r'<[^>]+>',' ',re.sub(r'(?is)<(script|style).*?</\1>',' ',h)))" | head -200

# 3) Save screenshot as evidence
$CHROME $FLAGS --window-size=1440,900 --screenshot=runs/shot-$(date +%s).png "https://target.example.com/"

# 4) Access with cookies (reuse authenticated session: export cookies from Burp/browser and load profile)
$CHROME $FLAGS --user-data-dir=/tmp/rt-profile --dump-dom "https://target.example.com/admin"

# 5) Generate PDF
$CHROME $FLAGS --print-to-pdf=runs/page.pdf "https://target.example.com/"
```

### Frontend Endpoint Collection (Core Reconnaissance)
```bash
# Run JS via chromium and dump the rendered output
$CHROME $FLAGS --dump-dom "https://target.example.com/" 2>/dev/null > runs/page.html
python3 - <<'PY'
import re, json, pathlib
html = pathlib.Path('runs/page.html').read_text(errors='ignore')
paths = set(re.findall(r'["\'](/(?:api|rest|v[0-9]|admin|user|order|upload|file)[A-Za-z0-9_\-/{}.:]{0,80})["\']', html))
print('\n'.join(sorted(paths)))
PY
# Then fetch individual JS assets and extract endpoints:
grep -oE 'src="[^"]+\.js[^"]*"' runs/page.html | sed 's/src="//;s/"$//' | while read u; do
  case "$u" in http*) url="$u";; /*) url="https://target.example.com$u";; *) url="https://target.example.com/$u";; esac
  curl -s "$url" | grep -oE '["\'](/(api|rest|v[0-9])[A-Za-z0-9_\-/{}.:]{0,80})["\']' | tr -d '"'"'" >> runs/interfaces.txt
done
sort -u runs/interfaces.txt
```

## 2. playwright-cli (When Interaction, Waiting, or Multiple Pages Are Needed)
**The browser is already installed on this machine** (`~/.cache/ms-playwright/chromium-1243`; `npx playwright install chromium` has already been run). Note: **Always pass `--browser chromium`**, because the default `chrome` channel fails with `Chromium distribution 'chrome' is not found`.

```bash
PW="npx --yes @playwright/cli@latest"
$PW -s=recon1 open --browser chromium "https://target.example.com/"   # Open page (-s sets session name)
$PW -s=recon1 snapshot                                                # Accessibility tree + @e element refs
$PW -s=recon1 eval "() => document.title"                             # Execute JS
$PW -s=recon1 find "Login"                                            # Search text in snapshot
$PW -s=recon1 click "@e5"                                             # Click element
$PW -s=recon1 fill "@e7" "admin"                                      # Fill form field
$PW -s=recon1 screenshot --path runs/pw.png                           # Take screenshot
$PW -s=recon1 --persistent --profile runs/pw-profile open --browser chromium URL   # Reuse login session
$PW -s=recon1 close                                                   # Close session
```

Session reuse: `--persistent --profile <dir>`; after initial login, the profile retains cookies so subsequent launches with the same profile start already authenticated.
Common subcommands: `open / goto / snapshot / find / eval / click / fill / press / upload / screenshot / resize / reload / go-back / close / list`.

## 3. Selection Guide
| Scenario | Tool to Use |
|---|---|
| Only need page content, screenshots, or endpoint lists | Chromium CLI (dependency-free, fastest) |
| Need clicks, form input, waits, or multiple tabs | `playwright-cli` (`--browser chromium`) |
| Need to reuse the user's real authenticated session | Kimi WebBridge (skill `kimi-webbridge`, requires extension) |

## Notes
- Use `--no-sandbox` only in this machine's exercise environment; do not carry this flag into production.
- Record collected URLs and titles back via `redteam_asset_add` (`url`/`title` fields), and save endpoint lists under `runs/` for reference in attack chains.
- Screenshots and page contents may contain sensitive data; keep them in `runs/` only and do not write them into the asset database.
