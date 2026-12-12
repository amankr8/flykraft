# Flykraft

Flykraft is a web application for a 3D printing service. The initial version provides a marketing landing page and email/password signup and login; customer quotes, file uploads, and Google sign-in are planned for later.

## Repository layout

- `frontend/` — React single-page application built with Vite.
- `backend/` — Spring Boot REST API, Spring Security authentication, and PostgreSQL migrations.
- `docker-compose.yml` — local PostgreSQL for development only.

## Run locally

Requirements: Node.js 20.19+ (or 22.12+), Java 21, Maven 3.6.3+, and Docker Compose.

1. Start PostgreSQL: `docker compose up -d db`
2. Start the API: `cd backend && mvn spring-boot:run`
3. In another terminal, install frontend dependencies and start the UI: `cd frontend && npm ci && npm run dev`
4. Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

The Vite dev server proxies `/api` requests to Spring Boot on port 8080. Local database defaults are in `backend/src/main/resources/application.properties`; set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` to override them. Change the development-only database password before using any shared or deployed database.

## Checks

- Frontend production build: `cd frontend && npm run build`
- Frontend tests: `cd frontend && npm test`
- Frontend lint and formatting checks: `cd frontend && npm run lint && npm run format:check`
- Backend unit and PostgreSQL integration tests: `cd backend && mvn test` (integration tests use Testcontainers and require Docker)
- Backend package: `cd backend && mvn package`

## Production configuration

The backend `prod` profile forces secure cookies and defaults SameSite to `None` for a cross-origin frontend. Set `SPRING_PROFILES_ACTIVE=prod`, `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `CORS_ALLOWED_ORIGINS` in the API service. Use an explicit comma-separated list of trusted frontend origins; wildcards are not allowed with credentialed requests. Set `VITE_API_BASE_URL` when building the frontend for a separately hosted API. `frontend/vercel.json` rewrites all non-API requests to the SPA entry point, so newly added client routes work on direct navigation; configure equivalent history fallback on other static hosts. Keep these choices in hosting configuration, not source-controlled secrets.

Do not put credentials in source control. Production secrets belong in the hosting provider's environment settings.
