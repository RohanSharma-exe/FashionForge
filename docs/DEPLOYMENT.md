# Deployment Guide

## Staging
- Push to `develop` triggers `.github/workflows/cd-staging.yml`.
- Required GitHub secrets:
  - `STAGING_HOST`
  - `STAGING_SSH_KEY`

## Production
- Create semantic tag `vX.Y.Z` to trigger `.github/workflows/cd-production.yml`.
- Required GitHub secrets:
  - `PROD_HOST`
  - `PROD_SSH_KEY`

## [REQUIRE HUMAN INPUT]
- Provision target hosts (`/srv/fashionforge`) and baseline hardening.
- Install Docker Engine + Compose plugin on hosts.
- Configure TLS certificates and reverse proxy (NGINX/Traefik/Cloud LB).
