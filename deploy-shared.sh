#!/usr/bin/env bash
# Existing shared host only. Keep the Compose service key and persistent volumes.
set -euo pipefail
cd "$(dirname "$0")"
env_file=/etc/new-api-container/runtime.env
service=new-api-pro
compose() {
  docker compose -p new-api-shared --env-file "$env_file" -f docker-compose.shared.yml "$@"
}
site() {
  [[ $(curl -sS --max-time 6 --resolve www.xqzn.com.cn:443:127.0.0.1 \
    -o /dev/null -w '%{http_code}' https://www.xqzn.com.cn/) == 200 ]]
}
check() {
  local port
  for port in 3000 8080; do
    curl -fsS --max-time 6 "http://127.0.0.1:$port/api/status" |
      python3 -c 'import json,sys; d=json.load(sys.stdin); assert d["success"] and d["data"]["version"]==sys.argv[1]' "${1:0:12}" || return 1
  done
  site
}
case "${1:-}" in
  build)
    # Run inside a CPU/memory-limited systemd unit. Never build as root.
    sha=${2:?commit required}
    [[ $sha =~ ^[0-9a-f]{40}$ ]]
    [[ $(git get-tar-commit-id < source.tar) == "$sha" ]]
    site
    mkdir src image
    chown new-api-build:new-api-build src
    runuser -u new-api-build -- tar -xf - -C src < source.tar
    runuser -u new-api-build -- env GOMAXPROCS=2 GOWORK=off CGO_ENABLED=0 \
      GOEXPERIMENT=greenteagc GOPROXY="${GOPROXY:-https://goproxy.cn,https://proxy.golang.org,direct}" \
      PATH="/api-work/build-new-api/tools/go/bin:/api-work/build-new-api/tools/bin:$PATH" \
      bash -se -- "${sha:0:12}" <<'BUILD'
set -eu
cd src
printf '%s\n' "$1" > VERSION
bun=/api-work/build-new-api/tools/bin/bun-1.4.4
[[ $("$bun" --version) == "$(sed -n 's|^FROM oven/bun:\([^@]*\)@.*|\1|p' Dockerfile)" ]]
go version
(cd web && "$bun" install --frozen-lockfile --network-concurrency 8 && VITE_REACT_APP_VERSION="$1" "$bun" run build)
go test -p 2 ./setting/operation_setting ./setting/config
go build -p 2 -pgo="$(go list -m -f '{{.Dir}}' github.com/MoeForge/moejs)/default.pgo" \
  -ldflags "-s -w -X github.com/QuantumNous/new-api/common.Version=$1" -o new-api .
BUILD
    site
    # Use the exact runtime stage of the archived Dockerfile. No secrets in context.
    tar -xf source.tar -C image LICENSE NOTICE THIRD-PARTY-LICENSES.md Dockerfile
    [[ -f src/new-api && ! -L src/new-api ]]
    mv src/new-api image/new-api
    sed -i -e 's/\r$//' -e '1,/^FROM debian:/{ /^FROM debian:/!d; }' \
      -e 's|^COPY --from=builder2 /build/new-api /$|COPY new-api /|' image/Dockerfile
    grep -qx 'COPY new-api /' image/Dockerfile
    if [[ -n ${NEW_API_REGISTRY_MIRROR:-} ]]; then
      [[ $NEW_API_REGISTRY_MIRROR =~ ^[a-zA-Z0-9.:-]+$ ]]
      sed -i "s|^FROM debian:|FROM $NEW_API_REGISTRY_MIRROR/library/debian:|" image/Dockerfile
    fi
    docker build --build-arg "APT_MIRROR=${APT_MIRROR:-}" --label "org.opencontainers.image.revision=$sha" \
      -t "new-api:$sha" image
    site
    ;;
  status) compose ps; site ;;
  deploy|rollback)
    image=${2:?image required}
    [[ $image =~ ^new-api(-pro)?:[0-9a-f]{40}$ ]]
    export APP_IMAGE="$image"
    docker image inspect "$image" >/dev/null
    compose config --quiet
    previous=$(docker inspect -f '{{.Config.Image}}' "$(compose ps -q "$service")")
    site
    if compose up -d --no-deps --wait --wait-timeout 120 "$service" && check "${image#*:}"; then
      echo "Active $image; previous $previous"
    else
      echo "Restoring $previous. Verify database compatibility against the pre-deploy backup." >&2
      export APP_IMAGE="$previous"
      compose up -d --no-deps --wait --wait-timeout 120 "$service"
      check "${previous#*:}"
      exit 1
    fi
    ;;
  *) echo "Usage: $0 build SHA | status | deploy IMAGE | rollback IMAGE" >&2; exit 2 ;;
esac
