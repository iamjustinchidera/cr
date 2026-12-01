#!/usr/bin/env bash
# extract.sh — pull contacts + config hints out of live pages and their JS.
# usage: ./extract.sh live.txt
set -u
while read -r line; do
  u=$(echo "$line" | grep -Eo 'https?://[^ ]+' || true)
  [ -z "$u" ] && continue
  html=$(curl -sk --max-time 10 "$u" 2>/dev/null) || continue
  echo "$html" | grep -Eo '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' | sort -u
  echo "$html" | grep -Eo '\+?[0-9][0-9 ()-]{8,16}' | grep -E '[0-9]{7,}' | sed 's/ //g' | sort -u | head -20
  # js bundles -> api hosts, keys
  for js in $(echo "$html" | grep -Eo 'src="[^"]+\.js[^"]*"' | sed 's/src="//;s/"$//' | head -8); do
    case "$js" in http*) j="$js" ;; /*) j="${u%%/*}$js" ;; *) j="$u/$js" ;; esac
    curl -sk --max-time 10 "$j" 2>/dev/null \
      | grep -Eo '(https?://[a-z0-9.-]+|sk_live_[A-Za-z0-9]+|pk_live_[A-Za-z0-9]+|AIza[0-9A-Za-z_-]{30,})' | sort -u
  done
done < "$1"
