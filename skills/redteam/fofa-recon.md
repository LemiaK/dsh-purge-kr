---
name: fofa-recon
description: Batch asset reconnaissance (domains/IPs/ports/titles/fingerprints) via FOFA API; includes a rate-limited client with strict single-threading, minimum interval, and backoff retry to avoid triggering 45012
whenToUse: When rapidly mapping the internet-facing asset surface of a target organization or domain during reconnaissance
role: recon
enabled: true
---

# FOFA Asset Reconnaissance (Rate-Limit Safe)

## Credentials
- API Key: read from the `FOFA_KEY` environment variable (**never hardcode any key in the repository**; all scripts in this skill read only from environment variables)
- Endpoint: `GET https://fofa.info/api/v1/search/all`
- Parameters: `key`, `qbase64` (base64-encoded query string), `size`, `page`, `fields`

## Official Limits (fofa.info/vip, verified 2026-09)

| Tier | Query Requests | Data Volume | **Search API Concurrency** |
|---|---|---|---|
| Registered User (Free) | No API (300 web pages/mo) | 3,000 web records/mo | — |
| Personal | 10,000/mo | 100,000/mo | **1 req/sec** |
| Pro | 80,000/mo | 800,000/mo | **1 req/sec** |
| Business | 900,000/mo | 9,000,000/mo | **2 req/sec** |
| Enterprise V2 | 5,000,000/mo | 50,000,000/mo | **5 req/sec** |

## Observed Behavior (Verified Live)
- Rapid back-to-back requests → **HTTP 429**, body `{"error":true,"errmsg":"[45012] rate limit exceeded"}`
- Invalid key → HTTP 200 + `{"error":true,"errmsg":"[-700] invalid account"}`
- Single-page `size` up to 1000 works reliably; consecutive requests spaced >= 1 second apart consistently return HTTP 200
- Takeaway: **Operate conservatively at 1 req/sec and never run concurrent queries**; on 45012, always back off instead of retrying immediately

## Operating Discipline (Critical)
1. **Narrow queries first**: constrain scope with `domain=` / `cert=` / `org=` before considering broad filters like `body=` / `title=`. Broad queries return hundreds of thousands of noisy records and burn quota.
2. **Do not paginate everything**: fetching the first 1–3 pages (100 records/page) is usually sufficient to identify entry points.
3. **Single process, single thread**: run only one collection task at a time; queue multiple queries sequentially.
4. **Disk cache results**: never re-fetch the same query; check `runs/fofa-*.jsonl` first.
5. **Background long jobs**: use `run_in_background` so collection does not block the conversation.
6. If quota is exhausted or rate-limited, pivot to other sources (Certificate Transparency, DNS, search engines) instead of retrying stubbornly.

## Rate-Limited Client (Use This Instead of Raw `curl` Loops)
```bash
cat > runs/fofa_client.py <<'PY'
#!/usr/bin/env python3
"""Rate-limit-safe FOFA collector: single-threaded + minimum interval + exponential backoff + disk cache.

Usage:
  python3 runs/fofa_client.py 'domain="example.com"' --pages 2 --size 100 --interval 2.0
Output:
  runs/fofa-<slug>.jsonl   one asset per line: {host,ip,port,title,domain,server,protocol}
"""
import argparse, base64, hashlib, json, os, sys, time, urllib.error, urllib.parse, urllib.request

KEY = os.environ["FOFA_KEY"]
API = "https://fofa.info/api/v1/search/all"
FIELDS = "host,ip,port,title,domain,server,protocol"
RETRY_BACKOFF = [5, 15, 45]          # Backoff intervals (seconds) on 45012
HARD_BUDGET = 30                      # Max requests per invocation


def fetch(query, page, size, timeout=30):
    qs = urllib.parse.urlencode({
        "key": KEY, "qbase64": base64.b64encode(query.encode()).decode(),
        "size": size, "page": page, "fields": FIELDS,
    })
    req = urllib.request.Request(API + "?" + qs, headers={"User-Agent": "redteam-recon/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "ignore")
        try:
            return e.code, json.loads(body)
        except Exception:
            return e.code, {"error": True, "errmsg": body[:200]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("query")
    ap.add_argument("--pages", type=int, default=2, help="Max pages to fetch (default: 2)")
    ap.add_argument("--size", type=int, default=100, help="Results per page (default: 100, do not increase)")
    ap.add_argument("--interval", type=float, default=2.0, help="Minimum interval between requests in seconds (default: 2.0)")
    ap.add_argument("--out", default=None)
    args = ap.parse_args()

    slug = hashlib.md5(args.query.encode()).hexdigest()[:8]
    out = args.out or f"runs/fofa-{slug}.jsonl"
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)

    if os.path.exists(out) and os.path.getsize(out) > 0:
        print(f"[cache] {out} already exists ({os.path.getsize(out)} bytes); delete it first to re-fetch", file=sys.stderr)
        return 0

    seen, rows, requests_made, last_ts = set(), [], 0, 0.0
    for page in range(1, args.pages + 1):
        # ---- Rate limit: enforce at least interval seconds between requests ----
        wait = args.interval - (time.time() - last_ts)
        if wait > 0:
            time.sleep(wait)

        status, data = None, None
        for attempt, backoff in enumerate([0] + RETRY_BACKOFF):
            if attempt:
                print(f"[backoff] retrying after {backoff}s (page={page})", file=sys.stderr)
                time.sleep(backoff)
            last_ts = time.time()
            requests_made += 1
            if requests_made > HARD_BUDGET:
                print(f"[stop] reached request budget {HARD_BUDGET}", file=sys.stderr)
                break
            status, data = fetch(args.query, page, args.size)
            if status == 200 and not data.get("error"):
                break
            errmsg = str(data.get("errmsg", ""))
            if "45012" in errmsg or status == 429:
                continue                      # Rate-limited -> backoff and retry
            print(f"[stop] non-retryable error http={status} {errmsg}", file=sys.stderr)
            data = None
            break
        if data is None:
            break

        results = data.get("results") or []
        print(f"[page {page}] {len(results)} records (size={data.get('size')}, consumed_fpoint={data.get('consumed_fpoint')})", file=sys.stderr)
        for item in results:
            if isinstance(item, str):
                item = [item]
            host = item[0] if len(item) > 0 else ""
            ip = item[1] if len(item) > 1 else ""
            port = item[2] if len(item) > 2 else ""
            key = (host, ip, port)
            if key in seen:
                continue
            seen.add(key)
            rows.append({
                "host": host, "ip": ip, "port": port,
                "title": item[3] if len(item) > 3 else "",
                "domain": item[4] if len(item) > 4 else "",
                "server": item[5] if len(item) > 5 else "",
                "protocol": item[6] if len(item) > 6 else "",
            })
        if len(results) < args.size:
            break                              # Reached final page

    with open(out, "w", encoding="utf-8") as f:
        for row in rows:
            f.write(json.dumps(row, ensure_ascii=False) + "\n")
    print(f"[done] {len(rows)} assets -> {out} ({requests_made} requests total)", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
PY
```

### Usage
```bash
mkdir -p runs
python3 runs/fofa_client.py 'domain="example.com"' --pages 2 --size 100 --interval 2.0
python3 runs/fofa_client.py 'cert="example.com"' --pages 3 --interval 2.0
python3 runs/fofa_client.py 'org="<ORG_NAME>"' --pages 2 --interval 2.0
```

### Ingestion
Read `runs/fofa-*.jsonl` and call `redteam_asset_add` for each record: set `provenance="passive"`, `tool="fofa"`, populate port fields with `url=host`, `title`, and `product=server`, and store the domain in `names`.

## Common Queries
| Purpose | Query |
|---|---|
| All assets for a domain | `domain="example.com"` |
| Certificates containing domain | `cert="example.com"` |
| Specific /24 subnet | `ip="203.0.113.0/24"` |
| Organization name | `org="<ORG_NAME>"` |
| Find admin panels by title | `title="Login" && domain="example.com"` |
| Match body fingerprint | `body="/seeyon/"` |
| Specific port in subnet | `ip="203.0.113.0/24" && port="3306"` |

> Broad queries (standalone `body=` / `title=`) produce large result sets and burn quota rapidly; always combine them with a domain or IP constraint.
