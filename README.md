# FashionForge E-commerce Platform

Production-focused starter modeled after premium streetwear e-commerce experiences.

## Stack
- React storefront (`frontend/react-app`)
- Angular fallback UI components (`frontend/angular-fallback`)
- Node.js + Express REST API (`backend`)
- PostgreSQL schema (`database/schema.sql`)
- Dockerized local/prod runtime (`docker-compose.yml`)
- CI/CD workflows for staging + production (`.github/workflows`)

## Quick Start
```bash
npm install
cp backend/.env.example backend/.env
docker compose up -d db
psql postgres://postgres:postgres@localhost:5432/fashionforge -f database/schema.sql
npm run dev
```

See full docs under `docs/`.
