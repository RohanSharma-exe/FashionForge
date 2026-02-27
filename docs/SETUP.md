# Setup Guide

## Prerequisites
- Node.js 22+
- PostgreSQL 15+
- Docker (optional, recommended)

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy API env:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Start DB and load schema:
   ```bash
   docker compose up -d db
   psql postgres://postgres:postgres@localhost:5432/fashionforge -f database/schema.sql
   ```
4. Run both apps:
   ```bash
   npm run dev
   ```

## Security setup checklist
- Set a 32+ char random `JWT_SECRET`.
- Configure strict `CORS_ORIGIN`.
- Set `COOKIE_SECURE=true` behind HTTPS.
- Add a WAF/CDN and secret manager for non-local envs.
