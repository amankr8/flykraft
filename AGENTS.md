# Repository Guidelines

Read [ARCHITECTURE.md](ARCHITECTURE.md) before adding features or changing project boundaries. It records the agreed feature-first structure, application responsibilities, security expectations, and current production-readiness gaps.

## Project Structure & Module Organization

This is a React and Spring Boot monorepo. Keep browser code in `frontend/` and the API, persistence, and migrations in `backend/`. Organize backend and frontend by feature as they grow. PostgreSQL schema changes belong in `backend/src/main/resources/db/migration/` as ordered Flyway scripts. Keep deployment-specific files and shared documentation at the root. Do not commit generated builds or local secrets.

## Build, Test, and Development Commands

Use `docker compose up -d db` for local PostgreSQL, `cd backend && mvn spring-boot:run` for the API, and `cd frontend && npm run dev` for the UI. Use `cd frontend && npm ci` for reproducible frontend dependency installation. Run `npm test`, `npm run lint`, `npm run format:check`, and `npm run build` in `frontend/`; run `mvn test` in `backend/` (PostgreSQL integration tests use Testcontainers). Keep setup commands and required environment variables documented in `README.md`.

## Coding Style & Naming Conventions

Use two spaces in frontend JSON, JavaScript, and CSS; use standard Java formatting with four-space indentation. Name React components in PascalCase and Java types in PascalCase; use camelCase for methods and variables. Keep API routes under `/api`; validate request data at the boundary and use DTOs for API contracts. Add format/lint tools consistently when establishing them; do not introduce competing tools.

## Testing Guidelines

Backend tests use JUnit through Maven and should end in `Test.java`; PostgreSQL integration tests use Testcontainers. Frontend tests use Vitest and should live beside the feature with a `.test.js` suffix. Add coverage for new behavior and regressions, and document any new test command.

## Commit & Pull Request Guidelines

The available Git history contains only the initial README commit, so no established commit-message convention can be inferred. Use concise, imperative commit subjects (for example, `Add signup form`). Pull requests should summarize the change, explain checks run, and link related issues when applicable. Include screenshots for visual changes.

## Security & Configuration

Never commit credentials, tokens, or production database URLs. Local database defaults are for development only. Store deployed secrets in environment variables and document variable names without real values. Authentication changes should use Spring Security and password hashing; never store raw passwords.
