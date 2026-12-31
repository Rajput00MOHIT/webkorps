# Phase 00 Report — Authoritative Baseline

## 1. Objective
Establish the authoritative baseline for `Rajput00MOHIT/webkorps` at reference SHA `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241` across repository structure, toolchain, build/lint health, Vercel hosting configuration, live vs. local route/metadata parity, and architectural/policy decisions before any CMS schema or application code changes.

## 2. Task Status
- **Completed & Verified**: `00.1` (Repository audit), `00.2` (Deployment & live audit), `00.3` (Decisions & ADR).
- **Blocked / Deferred**: None within Phase 00. Business/security/legal policy decisions listed in Section 6 are documented as Phase 02–10 gates.

## 3. Dependencies
- Phase 00 had no prior phase dependencies.
- **Phase 01 (`01.1`, `01.2`, `01.3`)** depends on explicit user approval of this Phase 00 report.

## 4. Changes & Migrations
- **Application / Schema / Public Code Changes**: None (read-only audit phase).
- **Documentation Created**:
  - `docs/cms/STATUS.md`
  - `docs/cms/decisions/ADR-000-phase-00-baseline-and-decisions.md`
  - `docs/cms/reports/phase-00.md`
- **Preserved Unrelated Working Changes**: `D IMPLEMENTATION_LOG.md`, `M src/components/ServiceOutcomes/ServiceOutcomes.css`, `M tsconfig.tsbuildinfo`. (`next-env.d.ts` was restored via `git checkout -- next-env.d.ts` after `next build` generated-file drift.)

## 5. Exact Checks & Results

| Check | Command / Tool | Result | Counts |
| --- | --- | --- | --- |
| Git & Toolchain | `git rev-parse HEAD`, `git ls-files \| wc -l`, `node -v`, `npm -v` | Pass | SHA `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241`; `1,075` tracked files; Node `v24.22.1`, npm `11.19.1` |
| Linter | `npm run lint` (`oxlint`) | Pass (0 errors) | `293` files, `0` errors, `57` warnings |
| TypeScript | `npx tsc --noEmit` | Pass | `0` errors |
| Production Build | `npm run build` (`next build`) | Pass | `42/42` static/SSG routes + `1` dynamic `/api/contact` |
| Local `next start` Crawl | `npx next start -p 3010` + 40-URL probe + unknown slug | Pass | `40/40` final HTTP `200`; `/ai-ml` `308 -> 200`; unknown slug `404` |
| Live Vercel Crawl | `https://webkorps.vercel.app` 40-URL probe | Pass | `40/40` final HTTP `200`; `/ai-ml` `308 -> 200` |
| Vercel Project Audit | `get_project`, `list_deployments`, `list_project_domains`, `filter_project_envs` | Pass | Project `prj_j5bjhSD7Lop3YARj15U1KbmNuHLf`; live `dpl_E2V4bUtZ7j8rZVUBK3LVU2dSpFpD` (`e975b6ecb9e9`); `0` env vars |

## 6. Key Findings, Comparisons & Open Decisions
- **Deployment Parity**: Live `webkorps.vercel.app` is serving exact commit `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241` (`Node 24.x`, Fluid Compute, `iad1`, `300s` timeout, `ssoProtection` enabled on non-custom domains).
- **Raw SSR vs. Hydrated Metadata**: Raw SSR HTML on `/ai-solutions`, `/industries/retail`, `/industries/banking-finance`, and `/` declares self-canonicals/root metadata, whereas client `useEffect` (`updateSEOMetadata`) overwrites them after hydration. Both are recorded in `ADR-000` for preservation until Phase 05.3.
- **Contact Delivery Gap**: `0` environment variables are configured on Vercel (`CONTACT_WEBHOOK_URL` is absent), so `POST /api/contact` returns `200 { ok: true }` without external forwarding.
- **Open Policy Decisions**: Domain canonical consolidation, Vite consumer status, PostgreSQL & object storage providers, MFA/bootstrap policy, candidate privacy/retention/`DOC`-`DOCX` policy, sales webhook/email delivery, and new route prefixes (see `ADR-000` Section 4).

## 7. Security & Privacy Impact
- No secrets, credentials, or PII were written or transmitted. No forms were submitted.
- Confirmed `src/app/api/contact/route.ts` has no rate limiting or webhook configured, and `ContactForms.tsx` currently uses `mailto:` (manual attachment for résumés).

## 8. Unresolved Issues & Rollback Instructions
- **Unresolved**: Decisions in `ADR-000` Section 4 require owner confirmation before their respective blocking phases (Phase 02+).
- **Rollback**: Remove `docs/cms/` if reverting Phase 00 documentation (`rm -rf docs/cms`). No application or database state was altered.

## 9. Next Phase Scope
**Phase 01 — Inventory, Contracts and Recovery** (`01.1` Content census → `content.jsonl` & `routes.csv`; `01.2` Asset census → `assets.jsonl` & reverse usage graph; `01.3` Field-level `mapping.csv` & verified source/asset backup).

**Awaiting explicit approval to begin Phase 01.**
