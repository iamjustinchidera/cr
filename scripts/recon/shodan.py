#!/usr/bin/env python3
"""shodan.py — find scam call-centre stacks (ViciDial, FreePBX, Asterisk, RDP, phpMyAdmin).

usage:
  SHODAN_KEY=xxx ./shodan.py vicidial
  SHODAN_KEY=xxx ./shodan.py --org "Some Scam Ltd" --out out/org.json
"""
import argparse, json, os, sys, time

try:
    import requests
except ImportError:
    sys.exit("pip install requests")

DORKS = {
    "vicidial": ['http.title:"ViciDial"', 'http.html:"vicidial"', '"VIciDial Group"'],
    "freepbx": ['http.title:"FreePBX"', 'product:"FreePBX"'],
    "asterisk": ['product:"Asterisk"', 'port:5038 "Asterisk Manager"'],
    "rdp": ['port:3389 product:"Microsoft Terminal Services"'],
    "phpmyadmin": ['http.title:"phpMyAdmin"'],
    "webmin": ['http.title:"Webmin"', 'port:10000 "Webmin"'],
    "webrtc": ['http.title:"WebRTC"', '"sipml5"'],
}

API = "https://api.shodan.io"


def get(path, **params):
    params["key"] = os.environ["SHODAN_KEY"]
    r = requests.get(API + path, params=params, timeout=40)
    if r.status_code == 429:
        time.sleep(2)
        r = requests.get(API + path, params=params, timeout=40)
    r.raise_for_status()
    return r.json()


def flatten(m, source):
    return {
        "dork": source,
        "ip": m.get("ip_str"),
        "port": m.get("port"),
        "org": m.get("org"),
        "product": m.get("product"),
        "title": (m.get("http") or {}).get("title"),
        "hostnames": m.get("hostnames", []),
        "country": m.get("location", {}).get("country_code"),
        "seen": m.get("timestamp"),
    }


def main():
    if not os.environ.get("SHODAN_KEY"):
        sys.exit("set SHODAN_KEY")
    ap = argparse.ArgumentParser()
    ap.add_argument("kind", nargs="?", default="vicidial", choices=list(DORKS) + ["all"])
    ap.add_argument("--org")
    ap.add_argument("--limit", type=int, default=100)
    ap.add_argument("--out")
    a = ap.parse_args()

    kinds = list(DORKS) if a.kind == "all" else [a.kind]
    rows, seen = [], set()

    for k in kinds:
        for q in DORKS[k]:
            query = f'org:"{a.org}" {q}' if a.org else q
            try:
                data = get("/shodan/host/search", query=query, limit=a.limit)
            except Exception as e:
                print(f"! {query}: {e}", file=sys.stderr)
                continue
            for m in data.get("matches", []):
                key = (m.get("ip_str"), m.get("port"))
                if key in seen:
                    continue
                seen.add(key)
                rows.append(flatten(m, q))

    rows.sort(key=lambda r: (r["product"] or "", r["ip"] or ""))
    for r in rows:
        print(f'{r["ip"]:>15}:{str(r["port"]):<5} {str(r["product"])[:18]:<18} {str(r["org"])[:26]:<26} {r["title"] or ""}')

    if a.out:
        json.dump(rows, open(a.out, "w"), indent=1)
        print(f"\n{len(rows)} hosts -> {a.out}")


if __name__ == "__main__":
    main()
