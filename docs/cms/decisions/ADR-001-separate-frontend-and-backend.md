# ADR-001: Top-Level `frontend/` and `backend/` Workspace Separation

- **Date**: 2026-12-29
- **Trigger**: Explicit user direction to separate all frontend code into `frontend/` and all backend code into `backend/` at the top level of `Webkorps website/`.

## Structure
- `frontend/`: Next.js `16.3.7` App Router UI (`src/app`, `src/views`, `src/sections`, `src/components`, `src/styles`, `src/assets`, `src/data`, `src/lib`, `src/types`, `src/utils`, `src/cms`, `public/`, `next.config.mjs`, `tsconfig.json`, `package.json`). Proxies `/api/v1/*` to `BACKEND_URL` (`http://127.0.0.1:4000` locally) so session/CSRF cookies remain same-origin.
- `backend/`: Standalone Node.js + TypeScript (`--experimental-strip-types`) + Prisma `6.19.3` + PostgreSQL + Argon2id API service (`src/server.ts`, `src/{db,auth,rbac,csrf,rate-limit,audit,users,seed-rbac,errors,dto}.ts`, `prisma/schema.prisma`, `prisma/migrations/`).

## Impact on Earlier Baseline
- **Phase 01 Path Prefix**: Inventory paths recorded at `e975b6ecb9e9` under `src/*` and `public/*` now reside under `frontend/src/*` and `frontend/public/*`; `prisma/*` and `src/backend/*` reside under `backend/prisma/*` and `backend/src/*`.
- **Vercel Deployment**: Before deploying `frontend/` to Vercel (`prj_j5bjhSD7Lop3YARj15U1KbmNuHLf`), update Project Root Directory to `frontend` and configure `BACKEND_URL` (plus deploy `backend/` to a persistent Node/PostgreSQL host or serverless adapter).
