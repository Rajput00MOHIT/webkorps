# Phase 03 Report — Editorial Services, Media and Scheduling

## 1. Objective
Implement and verify the editorial revision workflow (M15/M16), durable UTC/IANA scheduling, media library & private quarantine intents (M11), and typed rendering contracts behind disabled feature flags (`CMS_READ_ENABLED = false`).

## 2. Task Status
- **03.1 Revision Engine & Scheduler (`verified`)**: Implemented `backend/src/revisions.ts` and `backend/src/scheduler.ts`. Verified draft creation, successor versioning without mutating `publishedRevisionId`, independent reviewer enforcement, atomic `Publication` + `OutboxEvent` creation, concurrent `FOR UPDATE SKIP LOCKED` schedule execution (exactly 1 execution across parallel workers), `restoreRevisionToDraft()`, and `diffRevisionPayloads()`.
- **03.2 Media Storage (`verified`)**: Implemented `backend/src/media.ts`. Verified SHA-256 deduplication, PNG/JPEG/WebP/PDF/DOC/DOCX magic-byte signature verification, 5 MB private quarantine upload intents, and dependency-safe deletion (`409 CONFLICT` when referenced in `cms_media_usages`).
- **03.3 Rendering Contracts (`verified`)**: Implemented `backend/src/contracts.ts`, `frontend/src/cms/contracts.ts`, and `frontend/src/cms/flags.ts`. Verified schema version validation, duplicate section/position rejection, and `isCmsReadEnabled() === false` (public static rendering untouched).

## 3. Exact Checks & Results

| Check | Scope | Result | Details |
| --- | --- | --- | --- |
| Workspace Build | `npm run build` | Pass | `backend` `tsc --noEmit` (`0` errors) + `frontend` `next build` (`43/43` static/SSG pages) |
| Revision & Scheduler (`03.1`) | Real PostgreSQL (`127.0.0.1:5433`) | Pass | `PASS 03.1` — Draft -> Review -> Approve -> Publish -> Schedule (`Asia/Kolkata`) -> Concurrent workers (`1` exec) -> Restore to Draft (`#4`) -> Diff (`2` fields) |
| Media Storage (`03.2`) | Real PostgreSQL (`127.0.0.1:5433`) | Pass | `PASS 03.2` — Deduplication, bad signature rejected (`415`), >5 MB intent rejected (`413`), referenced delete blocked (`409`), unreferenced delete succeeded |
| Contracts & Flags (`03.3`) | `backend` + `frontend` | Pass | `PASS 03.3` — Valid contract accepted; unknown `schemaVersion: 99` & duplicate `position` rejected; `CMS_READ_ENABLED === false` |

## 4. Next Phase Scope
**Phase 04 — Import and Prove Completeness** (`04.1` Build migration tooling: extract, validate, dry-run, import, reconcile, rollback; `04.2` Rehearse & import into staging; `04.3` Reconcile extracted values vs. database projections by key and field).

**Awaiting explicit approval to begin Phase 04.**
