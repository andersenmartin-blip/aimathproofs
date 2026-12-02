#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/opt/aimathproofs"
BRANCH="main"
STATE_DIR="/var/lib/aimathproofs"
DEPLOYED_COMMIT_FILE="$STATE_DIR/deployed-commit"

cd "$APP_DIR"

git fetch --quiet origin "$BRANCH"

current_commit="$(git rev-parse HEAD)"
remote_commit="$(git rev-parse "origin/$BRANCH")"

if [[ "$current_commit" != "$remote_commit" ]]; then
  git pull --ff-only origin "$BRANCH"
fi

deployed_commit=""
if [[ -f "$DEPLOYED_COMMIT_FILE" ]]; then
  deployed_commit="$(<"$DEPLOYED_COMMIT_FILE")"
fi

if [[ "$deployed_commit" == "$remote_commit" ]]; then
  exit 0
fi

# Reclaim old, unused build data before compiling. The age filter preserves
# recent layers, while the image filter is limited to this Compose project.
docker builder prune --force --filter "until=24h"
docker image prune --force --filter "label=com.docker.compose.project=aimathproofs"

# Record the commit only after Docker has built and started it successfully.
# If this command fails, the next timer run will retry the same deployment.
export GIT_COMMIT="$(git rev-parse --short HEAD)"
export BUILD_TIME="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
docker compose up -d --build --wait --remove-orphans

install -d -m 0755 "$STATE_DIR"
printf '%s\n' "$remote_commit" > "$DEPLOYED_COMMIT_FILE.tmp"
mv "$DEPLOYED_COMMIT_FILE.tmp" "$DEPLOYED_COMMIT_FILE"
