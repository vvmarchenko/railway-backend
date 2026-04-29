# railway-backend

Simple Node.js backend example for Railway tests with PostgreSQL support.

## Run locally

```bash
npm install
npm start
```

By default app reads `DATABASE_URL` from env.

## Docker

```bash
docker build -t railway-backend .
docker run --rm -p 8080:8080 -e DATABASE_URL="postgresql://postgres:postgres@host.docker.internal:5432/app_db" railway-backend
```

## Docker Compose (backend + postgres)

```bash
docker compose up --build
```
