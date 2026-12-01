#!/usr/bin/env bash
# probe.sh — cheap exposure probe against one base URL.
# usage: ./probe.sh https://host
set -u
u="${1%/}"
paths=(
  "/.env" "/.env.local" "/.env.production" "/.git/HEAD" "/.git/config"
  "/config.php.bak" "/backup.zip" "/backup.sql" "/db.sql" "/dump.sql"
  "/phpmyadmin/" "/pma/" "/admin/" "/administrator/" "/api/" "/swagger-ui/"
  "/.well-known/security.txt" "/actuator/env" "/server-status" "/composer.json"
  "/package.json" "/storage/logs/laravel.log" "/wp-config.php.bak"
)

for p in "${paths[@]}"; do
  r=$(curl -sk -o /dev/null --max-time 8 -w '%{http_code} %{size_download}' "$u$p" 2>/dev/null) || continue
  code="${r%% *}"; size="${r##* }"
  case "$code" in
    200|401|403)
      if [ "$size" -gt 8 ]; then echo "$code ${size}b $u$p"; fi ;;
  esac
done
