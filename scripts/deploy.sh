#!/usr/bin/env bash
set -euo pipefail

REPO="$1"
DEPLOY_DIR="/opt/landing"

echo "── Logging into GHCR ──"
echo "$GHCR_TOKEN" | docker login ghcr.io -u "$GHCR_USER" --password-stdin

echo "── Pulling latest images ──"
export GITHUB_REPO="$REPO"
cd "$DEPLOY_DIR"
docker compose pull

echo "── Restarting services ──"
docker compose up -d --remove-orphans

echo "── Cleaning up old images ──"
docker image prune -f

echo "── Health check ──"
sleep 5
if curl -sf http://localhost:4010/health > /dev/null; then
  echo "Backend: healthy"
else
  echo "Backend: UNHEALTHY" >&2
  docker compose logs --tail=20 backend
  exit 1
fi

if curl -sf http://localhost:3002 > /dev/null; then
  echo "Frontend: healthy"
else
  echo "Frontend: UNHEALTHY" >&2
  docker compose logs --tail=20 frontend
  exit 1
fi

echo "── Deploy complete ──"
