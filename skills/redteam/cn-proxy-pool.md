---
name: cn-proxy-pool
description: Free China HTTP/SOCKS5 proxy pool: scraping, liveness verification, and on-demand rotation; uses per-command proxy flags only and never modifies local network or proxy settings
whenToUse: When targets pose WAF/IP-ban risks or require high-frequency requests (endpoint brute-forcing, directory scanning, password spraying)
role: vuln-scan
enabled: true
---

# Free China IP Proxy Pool

Free proxies are unstable; their purpose is to **reduce IP-ban risk**, not to provide anonymity. For high-value targets, prefer a dedicated egress IP or a `suo5` tunnel.

## ⛔ Hard Rule: Never Touch Local Network or Proxy Settings

Proxies may only be passed **temporarily per command**; never alter local machine configuration under any circumstances. The following actions are strictly forbidden:

| Forbidden | Details |
|---|---|
| System proxy settings | GNOME/KDE network settings, `gsettings set org.gnome.system.proxy …`, `networksetup -setwebproxy`, Windows `netsh winhttp set proxy` |
| Global environment variables | Editing `http_proxy` / `https_proxy` / `all_proxy` / `no_proxy` in `/etc/environment`, `/etc/profile`, `/etc/profile.d/*`, `~/.bashrc`, `~/.bash_profile`, `~/.profile`, `~/.zshrc` |
| Global tool configs | Proxy entries in `~/.curlrc`, `~/.wgetrc`, `~/.npmrc`, `/etc/apt/apt.conf.d/*proxy*`, `/etc/pip.conf`, `~/.docker/config.json`, `~/.gitconfig` |
| Global proxychains config | Do not edit `/etc/proxychains4.conf` or `~/.proxychains/proxychains.conf`; if needed, point `-f` to a temporary config under `runs/` and delete it afterward |
| System networking changes | iptables/nftables rules, routing tables, DNS (`/etc/resolv.conf`), NetworkManager, starting/stopping VPN or `tun` devices |
| Persisted `export` | Do not run `export http_proxy=…` in the shell session; if env vars are needed, prefix them **inline** on the single command |

**Correct usage** (all per-command, one-shot):

```bash
P=$(shuf -n1 runs/live-proxies.txt)

# Method 1: Tool-native proxy flag (preferred)
curl -s --proxy "http://$P" --max-time 15 -I "https://target.example.com/"
nuclei -u https://target.example.com/ -proxy "http://$P" -rate-limit 20
sqlmap -u "https://target.example.com/item?id=1" --proxy="http://$P" --batch --random-agent
ffuf -u https://target.example.com/api/FUZZ -w wordlist.txt -x "http://$P" -rate 20

# Method 2: Inline env vars scoped to this single command (no export; gone when process exits)
http_proxy="http://$P" https_proxy="http://$P" curl -s --max-time 15 "https://target.example.com/"

# Method 3: Raw-TCP-only tools -> use a suo5 SOCKS5 tunnel (skill suo5-tunnel);
#           never modify system proxy for this; pass a temp config file to proxychains:
proxychains4 -f runs/proxychains.tmp.conf -q nmap -sT -Pn -p 80,443 10.0.0.5
```

## 1. Collection (Merge Multiple Sources)
```bash
mkdir -p runs && cd runs
curl -s --max-time 20 "https://www.89ip.cn/tqdl.html?api=1&num=50&port=&address=%E4%B8%AD%E5%9B%BD&isp=" \
  | grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]{2,5}' >> raw-proxies.txt
curl -s --max-time 20 "http://www.ip3366.net/free/?stype=1" \
  | grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}</td>[[:space:]]*<td>[0-9]{2,5}' \
  | sed -E 's#</td>[[:space:]]*<td>#:#' >> raw-proxies.txt
curl -s --max-time 20 "https://raw.githubusercontent.com/proxifly/free-proxy-list/main/proxies/countries/CN/data.txt" \
  | grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]{2,5}' >> raw-proxies.txt
sort -u raw-proxies.txt -o raw-proxies.txt && wc -l raw-proxies.txt
```

## 2. Verification (Concurrent Liveness Check — Keep Working Proxies Only)
```bash
cat > runs/check_proxy.py <<'PY'
import concurrent.futures, sys, urllib.request
TARGET = "http://www.baidu.com"   # Example connectivity probe only; never carries sensitive data
def ok(proxy):
    try:
        op = urllib.request.build_opener(urllib.request.ProxyHandler({"http": "http://" + proxy, "https": "http://" + proxy}))
        with op.open(TARGET, timeout=6) as r:
            return proxy if r.status == 200 else None
    except Exception:
        return None
with open(sys.argv[1]) as f:
    cands = [l.strip() for l in f if l.strip()]
with concurrent.futures.ThreadPoolExecutor(max_workers=50) as ex:
    for res in ex.map(ok, cands):
        if res: print(res, flush=True)
PY
python3 runs/check_proxy.py runs/raw-proxies.txt > runs/live-proxies.txt
wc -l runs/live-proxies.txt
```

## 3. Rotation and Rate Limiting
- Select a random proxy per request; automatically drop failed proxies and switch to the next.
- Target-side rate limiting is still required (`-rate-limit` / `--delay`); proxies only rotate egress IPs and are not accelerators.
- Track success/failure per egress IP; if blocked 3 consecutive times on the same target, **abandon that target** per the vulnerability-scanning rules.

## 4. Notes
- **Never transmit credentials, cookies, or uploaded shells through free proxies** — free proxies may log traffic.
- Liveness checks verify basic connectivity only; never validate proxies using real business requests.
- Before high-frequency brute-forcing, check whether the target enforces account lockout policies; stop before triggering lockouts.
- Remove temporary config files under `runs/` (such as `proxychains.tmp.conf`) after use, leaving zero proxy traces on the system.
- Use strictly within authorized exercise scope.
