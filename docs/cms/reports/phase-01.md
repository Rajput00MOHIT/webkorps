# Phase 01 Report — Inventory, Contracts and Recovery

## 1. Objective
Complete an exhaustive, machine-readable census of all routes, content exports, JSX copy/attributes, and binary/public assets at `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241`, produce field-to-CMS mappings with checksums, and create a hash-verified baseline backup of all original sources and assets.

## 2. Task Status
- **Completed & Verified**: `01.1` (Content census), `01.2` (Asset census), `01.3` (Mapping & verified backup).
- **Blocked / Deferred**: None within Phase 01. Phase 02 (`02.1` Database) awaits explicit approval of Phase 01 and confirmation of PostgreSQL/object storage/auth policy decisions in `ADR-000`.

## 3. Dependencies
- Depended on Phase 00 approval (granted).
- **Phase 02 (`02.1`, `02.2`, `02.3`)** depends on explicit user approval of this Phase 01 report.

## 4. Changes & Migrations
- **Application / Schema / Public Code Changes**: None.
- **Inventory, Mapping & Backup Artifacts Created**:
  - `docs/cms/inventory/routes.csv` (`85` routes/redirects/API)
  - `docs/cms/inventory/content.jsonl` (`1,988` items across `283` TS/TSX files)
  - `docs/cms/inventory/assets.jsonl` (`542` asset/public files, `441` unique blobs)
  - `docs/cms/inventory/asset-usage.json` (reverse static/CSS/public usage graph)
  - `docs/cms/mapping/mapping.csv` (`1,797` field/placement mappings)
  - `docs/cms/mapping/import-spec.md`
  - `docs/cms/backups/webkorps-baseline-e975b6ecb9e9.tar.gz` (`SHA-256: b2948339fe1b287e60b7b041af04db400a4b54b3985a4e6a7285507af7c5807b`)
  - `docs/cms/backups/webkorps-baseline-e975b6ecb9e9.sha256`

## 5. Exact Checks & Results

| Check | Command / Scope | Result | Counts |
| --- | --- | --- | --- |
| Repo Drift Check | `git rev-parse HEAD` | Pass | `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241` (unchanged) |
| Route Census (`01.1`) | App Router + `next.config.mjs` | Pass | `85` rows (`36` static pages, `1` dynamic SSG, `1` API handler, `47` `308` redirects) |
| Content Census (`01.1`) | TS AST scan of `src/{app,data,views,sections,components,lib,types}` | Pass | `283` files scanned, `1,988` items with dispositions & checksums |
| Asset Census (`01.2`) | `src/assets/` + `public/` + static/CSS/public ref graph | Pass | `542` files (`507` PNG, `11` JPG, `14` SVG, `2` MP4, etc.), `441` unique SHA-256 blobs, `0` missing references |
| Field Mapping (`01.3`) | `mapping.csv` generation + `STATS_DATA` canonical row | Pass | `1,797` mapped rows |
| Backup & Restore Verification (`01.3`) | `tar -czf` + extract to `/tmp` + full SHA-256 comparison | Pass | `967/967` restored files matched original SHA-256 hashes (`0` mismatches) |

## 6. Key Findings & Comparisons
- **Deduplication**: `542` files in `src/assets/` + `public/` collapse to `441` unique SHA-256 blobs (confirming duplicate binaries such as both `logo-reveal.mp4` paths can share one `MediaVersion` blob while preserving all original path aliases and alt text).
- **Zero Broken Asset References**: All static `import`, CSS `url(...)`, and `public/` string references resolved to existing files (`missing_count: 0`).
- **Dispositions**: Every item in `content.jsonl` and `assets.jsonl` carries an explicit disposition (`migrate_to_cms`, `migrate_link_or_route`, `evaluate_ui_or_cms`, `retain_code`, `preserve_public_asset`, `migrate_to_media_library`, `preserve_in_registry_verify_before_retire`).

## 7. Security & Privacy Impact
- Backup archive contains only repository source/assets (`src/`, `public/`, `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json`) — zero `.env` files, secrets, or PII.

## 8. Unresolved Issues & Rollback Instructions
- **Unresolved**: Phase 02+ policy decisions in `docs/cms/decisions/ADR-000-phase-00-baseline-and-decisions.md` Section 4 (PostgreSQL provider, object storage/AV provider, MFA/bootstrap policy).
- **Rollback**: Remove `docs/cms/inventory`, `docs/cms/mapping`, `docs/cms/backups`, and `docs/cms/reports/phase-01.md`. No application or database state was modified.

## 9. Next Phase Scope
**Phase 02 — Persistence, Backend and Private Access** (`02.1` Database schema, ORM validation against Next `16.3.7` / Node `24.x`, migrations, ERD & data dictionary; `02.2` Security, Argon2id auth, revocable sessions, CSRF, RBAC & M14; `02.3` Isolated responsive Admin shell).

**Awaiting explicit approval to begin Phase 02 (and confirmation of local/target PostgreSQL connection string or Docker PostgreSQL availability for 02.1 testing).**
