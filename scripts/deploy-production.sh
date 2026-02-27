#!/usr/bin/env bash
set -euo pipefail

echo "Deploying FashionForge to production..."
: "${PROD_HOST:?Need PROD_HOST}"
: "${PROD_SSH_KEY:?Need PROD_SSH_KEY}"

echo "$PROD_SSH_KEY" > /tmp/prod_key
chmod 600 /tmp/prod_key

ssh -i /tmp/prod_key -o StrictHostKeyChecking=no "$PROD_HOST" <<'REMOTE'
  cd /srv/fashionforge
  git fetch --all
  git checkout main
  git pull origin main
  docker compose -f docker-compose.yml up -d --build
REMOTE

echo "Production deploy complete"
