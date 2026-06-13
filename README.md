# Hotline Gaming Service

Microservice demo project based on the provided Figma frames.

## Stack

- Frontend: Vue 3 Options API, Vue Router, Vite
- Backend: NestJS API gateway + NestJS microservices
- Runtime: Docker Compose

## Services

- `frontend` - Vue application
- `api-gateway` - public HTTP API
- `auth-service` - login and registration mock service
- `catalog-service` - products, services, reviews
- `appointment-service` - callback/appointment requests

## Run

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:5173
- API gateway: http://localhost:3000/api

## Local development

Each app has its own `package.json`.

```bash
cd apps/frontend
npm install
npm run dev
```

```bash
cd apps/api-gateway
npm install
npm run start:dev
```

