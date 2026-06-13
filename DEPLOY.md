# Car Service deployment

## Stack

- Frontend: Vue 3 + Vue Router + Vite
- Backend: NestJS API gateway + 3 internal NestJS services
- Runtime: Docker Compose

## Server layout

Project path on the server:

```bash
/web/car-service
```

Recommended external ports:

```bash
frontend: 3004
backend: 3104
```

Internal-only services in Docker network:

```bash
auth-service: 3001
catalog-service: 3002
appointment-service: 3003
```

## Server launch

Create `.env` from the example:

```bash
cp .env.example .env
```

Then start the stack:

```bash
docker-compose -f docker-compose.server.yml up -d --build
```

## Checks

```bash
docker-compose -f docker-compose.server.yml ps
docker-compose -f docker-compose.server.yml logs -f frontend
docker-compose -f docker-compose.server.yml logs -f api-gateway
curl -I http://127.0.0.1:${FRONTEND_PORT}
curl -I http://127.0.0.1:${BACKEND_PORT}/api/health
```
