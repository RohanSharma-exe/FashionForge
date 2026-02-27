#!/usr/bin/env bash
set -euo pipefail

echo "Deploying FashionForge to staging..."
: "${STAGING_HOST:?Need STAGING_HOST}"
: "${STAGING_SSH_KEY:?Need STAGING_SSH_KEY}"

echo "$STAGING_SSH_KEY" > /tmp/staging_key
chmod 600 /tmp/staging_key

ssh -i /tmp/staging_key -o StrictHostKeyChecking=no "$STAGING_HOST" <<'REMOTE'
  cd /srv/fashionforge
  git pull origin main
  docker compose -f docker-compose.yml up -d --build
REMOTE

echo "Staging deploy complete"
