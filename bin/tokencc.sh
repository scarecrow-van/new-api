#!/usr/bin/env bash
# The vhost stays loaded so ACME and the closed-site 404 work independently.
set -euo pipefail
domain=api.tokencc.me
flag=/etc/tokencc/enabled
app=new-api-shared-new-api-pro-1
cert=/etc/letsencrypt/live/$domain/fullchain.pem
exec 9>/run/lock/tokencc.lock
flock -w 10 9
https() {
  curl --noproxy '*' -sS --max-time 5 --resolve "$domain:443:127.0.0.1" "$@" "https://$domain/"
}
state() {
  if test -f "$flag"; then echo ON; else echo OFF; fi
}
case "${1:-}" in
  off)
    if test -f "$flag"; then unlink "$flag"; fi
    echo "OFF - new public requests blocked"
    ;;
  on)
    openssl x509 -in "$cert" -noout -checkend 300
    https -o /dev/null
    test "$(docker inspect -f '{{.State.Health.Status}}' "$app")" = healthy
    gateway=$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.Gateway}}{{end}}' "$app")
    test -n "$gateway"
    docker exec "$app" sh -ec 'test "$SESSION_COOKIE_SECURE" = true &&
      test "$SESSION_COOKIE_TRUSTED_URL" = "https://api.tokencc.me" &&
      test "$TRUSTED_PROXIES" = "$1"' check "$gateway"
    curl -fsS --max-time 5 http://127.0.0.1:3000/api/status |
      python3 -c 'import json,sys
d=json.load(sys.stdin)["data"]
if not (d["setup"] is True and d["register_enabled"] is False and d["server_address"]=="https://api.tokencc.me"):
    sys.exit("Check initialization, public registration and server address")'
    touch "$flag"
    if ! curl --noproxy '*' -fsS --max-time 5 --resolve "$domain:443:127.0.0.1" "https://$domain/api/status" |
      python3 -c 'import json,sys;sys.exit(0 if json.load(sys.stdin)["success"] is True else 1)'; then
      unlink "$flag"
      echo 'HTTPS health check failed. Site closed.' >&2
      exit 1
    fi
    echo "ON - https://$domain/"
    ;;
  status)
    echo "$domain $(state)"
    openssl x509 -in "$cert" -noout -enddate
    docker inspect -f 'backend={{.State.Health.Status}}' "$app"
    https -o /dev/null -w 'HTTPS %{http_code}\n'
    ;;
  *) echo 'Usage: tokencc on|off|status' >&2; exit 2 ;;
esac
