# Webkorps CMS — Operating Guide & API Contracts

## 1. Local Workspace Commands
- `npm --workspace=backend run dev:db` — Starts isolated PostgreSQL (`127.0.0.1:5433/webkorps_cms`).
- `npm --workspace=backend run dev` — Starts Node.js backend API server (`http://127.0.0.1:4000`).
- `npm --workspace=frontend run dev` — Starts Next.js frontend & `/admin/*` UI (`http://localhost:3000`, proxying `/api/v1/*` → `:4000`).
- `npm run build` — Runs `backend` `tsc --noEmit` and `frontend` `next build`.
- `npm run lint` — Runs `oxlint` across `frontend/`.

## 2. Migration CLI (`backend/src/migration/cli.ts`)
- `extract` → Builds `docs/cms/mapping/extracted-manifest.json` from Phase 01 inventory.
- `validate` → Verifies `docs/cms/backups/webkorps-baseline-e975b6ecb9e9.tar.gz` SHA-256.
- `dry-run` → Computes planned `insert`/`update`/`skip` counts and editorial conflict checks.
- `import [staging|production]` → Idempotent transactional baseline import (`production` requires `ALLOW_PROD_IMPORT=true`).
- `reconcile` → Writes `docs/cms/reports/phase-04-reconciliation.json`.
- `rollback <runId>` → Reverses an import run without deleting post-import editorial revisions.

## 3. Core HTTP API Contracts (`/api/v1/*`)
| Endpoint | Auth / Permission | Purpose |
| --- | --- | --- |
| `GET /health` | Public | Backend health & DB configuration status |
| `GET /api/v1/public/pages?path=...` | Public | Published page projection (`404` on draft/missing, `503` if DB unavailable) |
| `GET /api/v1/public/jobs` | Public | Active jobs with `salaryVisible` redaction |
| `POST /api/v1/applications` | Public (rate-limited) | Encrypted candidate intake + 5 MB PDF/DOC/DOCX signature check |
| `POST /api/v1/admin/auth/login` | Public (rate-limited) | Argon2id login; sets `HttpOnly` session + CSRF cookies |
| `POST /api/v1/admin/auth/logout` | Session + CSRF | Revokes session & clears cookies |
| `GET /api/v1/admin/auth/session` | Session | Returns authenticated actor, roles & permissions |
| `GET /api/v1/admin/dashboard` | Session | M01 scoped dashboard metrics |
| `GET/POST /api/v1/admin/pages` | `content:read` / `content:create` | List/create page drafts |
| `POST /api/v1/admin/revisions/:id/{submit,review,publish,restore}` | Role + CSRF | Editorial workflow & independent review |
| `GET /api/v1/admin/preview/:revisionId` | `content:preview` | Private `noindex`/`no-store` revision preview |
| `GET/POST/DELETE /api/v1/admin/shared` | `content:*` | Shared collections & placement-safe deletion |
| `GET /api/v1/admin/routes`, `PATCH /api/v1/admin/revisions/:id/seo` | `seo:read` / `seo:edit` | Route reservations & SEO metadata |
| `POST /api/v1/admin/{case-studies,insights,events}` | `content:edit` | M03/M04/M05 editorial upserts |
| `POST /api/v1/admin/jobs`, `GET/POST /api/v1/admin/applications/*` | `job:edit` / `RecruitmentGrant` | Scoped recruitment workspace & file download checks |
| `GET/POST/PATCH /api/v1/admin/users/*` | `user:read` / `user:manage` | M14 user invite, role delegation, optimistic lock & session revocation |
