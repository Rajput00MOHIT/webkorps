# ADR-000: Phase 00 Baseline, Discrepancy Register & Open Decisions

- **Date**: 2026-12-29
- **Reference SHA**: `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241`
- **Status**: Proposed (Phase 00 Gate)

## 1. Confirmed Architecture & Toolchain Baseline

1. **Primary Runtime Target**: Next.js `16.3.7` App Router (`next dev`, `next build`, `next start`) with Node `24.x` (`v24.22.1` locally, `24.x` on Vercel, Fluid Compute enabled, `iad1` default region, `300s` function timeout).
2. **Route & API Surface**:
   - **36 fixed App Router `page.tsx` files**, **1 dynamic `case-studies/[slug]/page.tsx`** (SSG for `safexpress`, `safexpress-supply-chain-modernization`, `logistics-safexpress`), **1 dynamic Route Handler** (`src/app/api/contact/route.ts`), and **47 permanent (`308`) redirects** in `next.config.mjs`.
   - **Vite Dual Entry**: `index.html`, `src/main.tsx`, `src/App.tsx`, `vite.config.ts` directly render `HomePage`. Retained untouched until consumers are confirmed.
3. **Database, ORM & Object Storage Plan (To Validate in Phase 02.1)**:
   - Single Next.js App Router codebase with `src/app/admin`, `src/app/api/v1/admin`, `src/app/api/v1/applications`, and an authenticated scheduler endpoint.
   - Server-only domain/repository/auth/storage layer under `src/server/*`, shared safe DTOs/schemas in `src/cms/*`.
   - PostgreSQL + pinned Prisma (to be runtime-tested against Next `16.3.7` Turbopack / Node `24.x` bundling and pooling in Phase 02.1; fallback to parameterized `pg` + versioned SQL migrations if Prisma fails any gate).
   - Object storage with private quarantine for candidate résumés and public/staged media separation.
4. **Contact & AI Boundaries**:
   - `POST /api/contact` (used by `HowWeWork.tsx` project brief): **No `CONTACT_WEBHOOK_URL` is configured on Vercel (`envs: []`)**, meaning live submissions currently return `200 { ok: true }` without external delivery. Recorded as a sales delivery gap; keep separate from job applications.
   - `ContactForms.tsx` (sales + job tabs) and home `ContactForm.tsx` currently use `mailto:` flows.
   - `AIAssistantModal` uses local `mockAiResponse` (`scripts/test_ai_assistant.mjs`); no production AI backend exists.

## 2. Metadata & Live Parity Discrepancy Register

| Route | Raw SSR HTML (`<title>` / `canonical`) | Hydrated / Client Effect Behavior | Cause & Disposition |
| --- | --- | --- | --- |
| `/` | Root `layout.tsx` title & `https://www.webkorps.com` | `HomePage.tsx` calls `updateSEOMetadata` in `useEffect` with different title/description | Preserve both until Phase 05.3 single-owner metadata consolidation |
| `/ai-solutions` | `Production-Ready AI Solutions & Engineering \| Webkorps` / `https://www.webkorps.com/ai-solutions` | Shared `AIMLDevelopmentPage` mutates canonical to `/services/ai-ml-development` in `useEffect` | Keep distinct route identity; resolve canonical ownership in Phase 05.3 |
| `/industries/retail` | `Retail & Digital Commerce Software Development \| Webkorps` / `https://www.webkorps.com/industries/retail` | Shared `RetailEcommercePage` mutates canonical to `/industries/retail-ecommerce` in `useEffect` | Keep distinct route identity; resolve canonical ownership in Phase 05.3 |
| `/industries/banking-finance` | `Banking & Financial Software Development \| Webkorps` / `https://www.webkorps.com/industries/banking-finance` | Shared `FintechPage` mutates canonical to `/industries/fintech` in `useEffect` | Keep distinct route identity; resolve canonical ownership in Phase 05.3 |
| `/contact` | `Contact Us \| Webkorps - Connect With Our Experts` / `https://www.webkorps.com/contact-us` | Same (`ContactUsPage`) | Included in `public/sitemap.xml`; keep `/contact-us` canonical |
| `/industries/warehouse` | `Warehouse Management Software Development \| Webkorps` | Matches `e975b6ecb9e9` on both local and live Vercel | Confirmed aligned; do not reintroduce earlier title |
| `public/sitemap.xml` | Lists 5 static URLs (`/`, `/services`, `/case-studies`, `/insights`, `/contact`) | Misses 31+ active pages and includes non-canonical `/contact` | Retain until Phase 05.3 / M12 dynamic sitemap cutover |

## 3. Risk Register

| ID | Risk | Severity | Mitigation |
| --- | --- | --- | --- |
| R01 | `CONTACT_WEBHOOK_URL` unset in Vercel (`0` env vars) — project briefs silently succeed without forwarding | High | Escalate to business owner; preserve existing `/api/contact` contract and add durable/verified delivery decision before cutover |
| R02 | `ssoProtection.enabled: true` (`all_except_custom_domains`) on Vercel preview URLs | Medium | Ensure staging domain / automated verification uses authorized bypass or custom staging domain |
| R03 | Client-side `useEffect` metadata overrides SSR metadata on shared views | Medium | Inventory both raw and hydrated values in Phase 01; unify to server-side `generateMetadata` only after Phase 05.3 sign-off |
| R04 | `strict: false` in root `tsconfig.json` (only `strictNullChecks: true`) | Low | Enforce strict TypeScript in new `src/server/*`, `src/cms/*`, and `src/app/admin/*` without rewriting unrelated public files |
| R05 | No test runner, ORM, or object storage currently installed | Medium | Validate Prisma/PostgreSQL/storage compatibility in Phase 02.1 before schema implementation |

## 4. Open Business, Security & Legal Decisions Required (Do Not Silently Pick)

1. **Authoritative Canonical Domain & Consolidation Policy** (Blocks Phase 05.3 / M12): Confirm `https://www.webkorps.com` as production canonical, and confirm whether `/ai-solutions`, `/industries/retail`, and `/industries/banking-finance` should remain self-canonical or consolidate to `/services/ai-ml-development`, `/industries/retail-ecommerce`, and `/industries/fintech`.
2. **Vite Entry Consumers** (Blocks Phase 10.2): Confirm whether any external consumer relies on `dev:vite` / `build:vite` (`index.html`, `src/main.tsx`, `src/App.tsx`).
3. **Database & Object Storage Provider Selection** (Blocks Phase 02.1 / 03.2): Confirm managed PostgreSQL provider, S3-compatible private/public object storage provider, malware scanning service, and data residency region.
4. **Authentication, MFA & First-Admin Bootstrap** (Blocks Phase 02.2): Confirm MFA requirement for privileged roles (`Super Admin`, `Admin`), password/session lifetime policy, and bootstrap owner email.
5. **Recruitment & Candidate Privacy Governance** (Blocks Phase 07.2 / 07.3): Confirm whether general-interest applications are enabled, lawful basis/privacy notice text, résumé retention period, purge/legal-hold policy, and whether `DOC`/`DOCX` (in addition to `PDF`) remain permitted given macro/parser risk.
6. **Sales Brief & Notification Delivery** (Blocks Phase 05.3 / 09.1): Confirm recipient/webhook for `POST /api/contact` (`CONTACT_WEBHOOK_URL`), email provider for CMS invites/resets/notifications, and backup/RPO/RTO budget.
7. **New Content Route Reservations & Languages** (Blocks Phase 05.1 / 06): Confirm route prefixes for new dynamic pages/articles/events/jobs and confirm English-only scope.
