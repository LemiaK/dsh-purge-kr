---
name: kimi-webbridge
description: "Drive the user's real Chrome/Chromium via Moonshot's Kimi browser extension (WebBridge): navigate, read pages, click, fill forms, run JS, and capture screenshots"
whenToUse: When accessing back-office portals with an existing browser login session, handling JS-rendered pages, or needing a real browser fingerprint
role: recon
enabled: true
---

# Kimi WebBridge (Browser Extension + Local Daemon)

Installed and running: daemon **v2.0.8** (systemd service `kimi-webbridge`, auto-starts on boot), listening on `127.0.0.1:10086`, binary at `~/.kimi-webbridge/bin/kimi-webbridge`.

## Current Status (Verified 2026-09)
- Daemon: **managed by systemd** (`/etc/systemd/system/kimi-webbridge.service`, `enabled` + `active`, `Restart=on-failure`).
  Check status: `systemctl status kimi-webbridge`; restart with `sudo systemctl restart kimi-webbridge`.
  **Do not run `kimi-webbridge start`/`upgrade` manually**, as that spawns stray processes and causes systemd to show inactive; upgrade using:
  `sudo systemctl stop kimi-webbridge && ~/.kimi-webbridge/bin/kimi-webbridge upgrade && sudo systemctl start kimi-webbridge`.
- Extension: **Kimi WebBridge v2.0.8, auto-installed from the Chrome Web Store via enterprise policy** (extension ID `fldmhceldgbpfpkbgopacenieobmligc`).
  Both `/etc/opt/chrome/policies/managed/kimi-webbridge.json` and `/etc/chromium/policies/managed/kimi-webbridge.json`
  set `ExtensionSettings.force_installed` + `ExtensionInstallForcelist`, so **any Chrome / Chromium profile automatically includes, updates, and keeps the extension enabled**.
- Chrome 137+ ignores `--load-extension` (even with `--disable-features=…` workarounds), so **do not revert to unpacked extension loading**.
- If `status` shows `extension_connected: false`: 99% of the time **no browser is running**; launch any browser (`kimi-chrome` or click the Chrome/Chromium icon) and it connects automatically within 5 seconds.
- Prefer the `browser-automation` skill for plain page scraping (faster and does not depend on a visible browser window); **always use this skill when reusing real login sessions**.

## Prerequisites
1. The daemon must be running: `~/.kimi-webbridge/bin/kimi-webbridge status` must show `"running": true` (auto-starts on boot; normally requires no intervention).
2. **At least one browser instance must be running** (the extension stays connected only while the browser process is alive). Launcher `~/.local/bin/kimi-chrome`:
   - Launches Chrome's **default profile** by default (contains real login sessions, which is the main value of the bridge);
   - Use `KIMI_BROWSER=chromium kimi-chrome` for Chromium; use `KIMI_PROFILE=/path kimi-chrome` for a separate profile (without login sessions).
3. Verify connectivity:
```bash
curl -s http://127.0.0.1:10086/status | python3 -m json.tool
# Must show "extension_connected": true, otherwise subsequent commands will fail
```

## Invocation
```bash
WB=http://127.0.0.1:10086/command
call() { printf '%s' "$2" > /tmp/wb.json; curl -s -X POST $WB -H 'Content-Type: application/json' --data-binary @/tmp/wb.json; }
```
> Always send JSON containing non-ASCII Unicode via a temp file + `--data-binary`; never inline it via echo/heredoc.

### Common Actions
```bash
# Open a page (new tab)
call navigate '{"action":"navigate","args":{"url":"https://target.example.com/login","newTab":true,"group_title":"recon"},"session":"recon1"}'

# Read plain page text (most commonly used)
call evaluate '{"action":"evaluate","args":{"code":"(() => document.body.innerText.slice(0,6000))()"},"session":"recon1"}'

# Fetch accessibility tree (includes @e element refs for subsequent click/fill)
call snapshot '{"action":"snapshot","args":{},"session":"recon1"}'

# Run arbitrary JS: collect frontend endpoint list (key for recon/endpoint discovery)
call evaluate '{"action":"evaluate","args":{"code":"(() => {const s=new Set();for(const e of performance.getEntriesByType(\"resource\"))s.add(e.name);const m=document.documentElement.innerHTML.match(/[\\\"\\x27]\\/(api|v[0-9])\\/[a-zA-Z0-9_\\-\\/{}]+/g)||[];m.forEach(x=>s.add(x));return [...s].slice(0,200).join(\"\\n\")})()"},"session":"recon1"}'

# Click / fill form inputs
call click '{"action":"click","args":{"ref":"@e12"},"session":"recon1"}'
call fill  '{"action":"fill","args":{"ref":"@e15","value":"admin"},"session":"recon1"}'

# Screenshot (returns a file path, not base64)
call screenshot '{"action":"screenshot","args":{"path":"$DSH_HOME/redteam/engagements/<TARGET>/runs/shot.png"},"session":"recon1"}'

# Capture network requests (endpoint discovery)
call network '{"action":"network","args":{},"session":"recon1"}'

# List / close tabs
call list_tabs '{"action":"list_tabs","args":{},"session":"recon1"}'
call close_session '{"action":"close_session","args":{},"session":"recon1"}'
```
Raw CDP passthrough (advanced): `{"action":"cdp","args":{"method":"Network.getAllCookies"}}`.

## Usage in Red Team Workflow
- **Endpoint discovery**: open the site -> run `evaluate` to extract resource timing entries and inline JS endpoint paths -> hand the endpoint list to the vuln-scan role for auth bypass / unauthorized access testing.
- **Authenticated pages**: for back-office portals where the user is already signed in, use `navigate` + `evaluate` to read content directly without re-authenticating.
- **JS-rendered sites**: closer to real browser behavior than curl and captures the post-render SPA DOM.
- Record discovered URLs/titles via `redteam_asset_add` as usual (`tool="kimi-webbridge"`).

## Limitations (Must Know)
- **No headless mode**: requires a graphical session (`DISPLAY=:10.0` is available on this host).
- Supports Chrome/Edge only; does not support cross-origin iframes; `click`/`fill` dispatch synthetic events and will not bypass CAPTCHAs or banking security controls.
- Extension and daemon versions are tightly coupled: if `update_available` in `status` is non-empty, upgrade the daemon via the systemd stop -> `upgrade` -> start sequence above; the extension auto-updates via policy.
- Linux is outside the official support matrix (works, but not guaranteed).

## Fallback When Extension Is Unavailable
See the `browser-automation` skill (dependency-free headless Chromium approach).
