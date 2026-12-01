#!/usr/bin/env bash
# recon/run.sh — infra recon for one or more scam domains.
# usage: ./run.sh target.com [target2.com]   |   ./run.sh < targets.txt
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$HERE/../../recon"
OUT="${ROOT}/out"
mkdir -p "$OUT"

targets=("$@")
if [ ${#targets[@]} -eq 0 ]; then
  while read -r t; do [ -n "$t" ] && targets+=("$t"); done
fi

need() { command -v "$1" >/dev/null 2>&1; }

for t in "${targets[@]}"; do
  t="${t#http://}"; t="${t#https://}"; t="${t%%/*}"
  d="$OUT/$t"; mkdir -p "$d"
  echo "=== $t -> $d"

  # 1. certificate transparency (works with curl only)
  curl -s --max-time 30 "https://crt.sh/?q=%25.$t&output=json" \
    | python3 -c 'import sys,json;
try:
  [print(x["name_value"].split("\n")[0]) for x in json.load(sys.stdin)]
except Exception: pass' 2>/dev/null | sort -u > "$d/crt.txt" || true

  # 2. passive subs + live hosts
  if need subfinder; then subfinder -d "$t" -all -silent 2>/dev/null | sort -u >> "$d/subs.txt"; fi
  cat "$d/crt.txt" "$d/subs.txt" 2>/dev/null | sed 's/^\*\.//' | sort -u > "$d/all.txt"

  if need httpx; then
    httpx -l "$d/all.txt" -silent -status-code -title -tech-detect -o "$d/live.txt" 2>/dev/null || true
  else
    while read -r h; do
      code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 8 "https://$h" 2>/dev/null)
      echo "$code https://$h" >> "$d/live.txt"
    done < "$d/all.txt"
  fi

  # 3. exposure probes on every live host
  grep -Eo 'https?://[^ ]+' "$d/live.txt" 2>/dev/null | sort -u | while read -r u; do
    bash "$HERE/probe.sh" "$u" | tee -a "$d/exposures.txt"
  done

  # 4. nuclei exposure templates when available
  if need nuclei; then
    nuclei -l <(grep -Eo 'https?://[^ ]+' "$d/live.txt" | sort -u) \
      -t http/exposures/ -t http/misconfiguration/ -silent -o "$d/nuclei.txt" 2>/dev/null || true
  fi

  # 5. harvest emails / phones / keys from html+js
  bash "$HERE/extract.sh" "$d/live.txt" > "$d/contacts.txt" 2>/dev/null || true

  echo "--- $t done: $(wc -l < "$d/live.txt" 2>/dev/null || echo 0) live hosts"
done
