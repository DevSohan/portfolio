#!/usr/bin/env bash
set -Eeuo pipefail

# Run from the deployment directory; Compose uses a dedicated project name.
image=${1:?image required}
port=${2:?port required}
[[ "$image" =~ ^ghcr\.io/[a-z0-9._/-]+:[a-f0-9]{40}$ ]] || { echo 'Invalid commit-tagged image' >&2; exit 1; }
[[ "$port" =~ ^[0-9]+$ ]] && (( port >= 1 && port <= 65535 )) || { echo 'Invalid port' >&2; exit 1; }
cd "$(dirname "$0")"
export PORTFOLIO_PORT="$port" PORTFOLIO_IMAGE="$image"
project=portfolio-v2
if ! docker network inspect devsohan >/dev/null 2>&1; then
  echo 'Required Caddy network devsohan does not exist or is inaccessible.' >&2
  exit 1
fi
old_container=$(docker compose -p "$project" ps -q web)
old_image=''
if [[ -n "$old_container" ]]; then old_image=$(docker inspect --format '{{.Config.Image}}' "$old_container"); fi
# Pull before touching the running container.
docker compose -p "$project" pull web
rollback() {
  echo 'Deployment failed; attempting to restore the previous image.' >&2
  if [[ -n "$old_image" && "$old_image" != "$image" ]]; then
    PORTFOLIO_IMAGE="$old_image" docker compose -p "$project" up -d --no-deps web || true
  fi
}
trap rollback ERR
docker compose -p "$project" up -d --no-deps web
container=$(docker compose -p "$project" ps -q web)
for ((i=0; i<30; i++)); do
  state=$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$container")
  if [[ "$state" == healthy ]] && curl --fail --silent --show-error --max-time 5 "http://127.0.0.1:${port}/" >/dev/null; then
    trap - ERR
    printf 'Deployment healthy: %s\n' "$image"
    exit 0
  fi
  if [[ "$state" == unhealthy || "$state" == exited || "$state" == dead ]]; then break; fi
  sleep 2
done
echo 'New container did not become healthy.' >&2
false
