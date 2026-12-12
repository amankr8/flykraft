# Architecture & Engineering Standards

**Status:** Initial proposal based on the current starter. Use these boundaries as the application grows; avoid broad refactors until a feature needs them.

## System Shape

Keep one product monorepo with independent `frontend/` and `backend/` applications. The React client owns presentation and browser interaction. The Spring Boot API owns authentication, validation, domain rules, and persistence. PostgreSQL is the system of record; Flyway migrations are the only way to evolve its schema. Keep this a modular monolith until separate services solve a demonstrated operational need.

## Code Boundaries

Use a shape like this when the code warrants those seams:

```text
frontend/src/{app,features/auth/{pages,components,api},shared,lib}
backend/src/main/java/com/flykraft/auth/{web,service,persistence}
backend/src/main/resources/db/migration/
```

- Organize by feature first (`auth`, later `quotes`, `orders`, `uploads`). Within a feature, separate HTTP controllers, request/response DTOs, services, repositories, and persistence entities where those responsibilities exist.
- Controllers translate HTTP input/output; services own use-case rules and transactions; repositories own database access. Do not expose JPA entities as API responses or make controllers coordinate persistence directly.
- Keep React routes/pages, reusable UI, feature logic, and API calls separate. Put shared HTTP behavior in one client module. Add a router or state library only when the app needs its capabilities.
- Keep configuration externalized. Local defaults must be clearly development-only; production secrets and origins come from environment configuration.

## Data, API & Security

Validate requests at API boundaries and return a consistent error shape. Keep database constraints aligned with domain rules, index measured query paths, and add append-only Flyway migrations. Use Spring Security for authentication, password hashing, sessions, CSRF, and future Google OIDC; associate external identities with the same internal account. Production must use secure session cookies, explicit trusted origins, and protection against repeated login attempts. Store uploaded model files in object storage and keep their keys and metadata in PostgreSQL.

## Quality Bar

Add focused unit and integration tests for backend behavior and PostgreSQL migrations, frontend component tests for important interactions, and end-to-end coverage for signup/login flows. Establish formatters, linters, and CI checks before the application grows; keep dependency versions locked with `package-lock.json` and Maven dependency management. Update documentation and tests with behavior changes.

## Current Readiness

The repository has the monorepo foundation, a landing page, auth endpoints, an initial database migration, backend unit/integration tests, and frontend lint/format/test tooling. Production configuration now supports secure cookies, explicit allowed origins, and a frontend API base URL; the hosting provider still needs those values and SPA route rewrites configured. Login throttling, account recovery, and broader application tests remain future production-readiness work. Treat it as a development starter until those gaps are addressed.
