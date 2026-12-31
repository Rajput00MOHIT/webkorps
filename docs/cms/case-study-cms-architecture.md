# Case Study CMS Architecture & Data Model

## 1. Core Architectural Principle
The Case Study CMS reuses the existing Webkorps custom backend (`backend/src/`), PostgreSQL schema (`cms_entries`, `cms_revisions`, `cms_seo_metadata`, `cms_route_bindings`, `cms_schedules`, `cms_publications`, `cms_audit_events`, `cms_media_assets`), cookie+CSRF authentication, and local media storage (`backend/.media-storage/`).

## 2. Database Representation
- **Case Studies (`kind: 'CASE_STUDY'`)**:
  - `cms_entries`: stores `id`, `kind = 'CASE_STUDY'`, `slug` (unique per kind), `publishedRevisionId`, `workingRevisionId`, `lockVersion` (optimistic concurrency), `deletedAt` (soft delete).
  - `cms_revisions`: immutable revision snapshots storing `number`, `status` (`DRAFT`, `SCHEDULED`, `PUBLISHED`, `ARCHIVED`), `title`, `checksum`, `authorId`, and `payload` (structured JSONB).
  - `cms_seo_metadata`: stores `title`, `description`, `canonicalUrl`, `robots`, `ogTitle`, `ogDescription`, `ogImageUrl`.
  - `cms_route_bindings`: maps `/case-studies/<slug>` (and alternative aliases like `safexpress-supply-chain-modernization`, `logistics-safexpress`) to the published revision.
  - `cms_schedules`: stores pending scheduled publication timestamps processed by the 15-second server-side scheduler (`processDueCaseStudySchedules()`).
- **Custom Reusable Section Presets (`kind: 'GLOBAL_SECTION'`)**:
  - Stored independently as `GLOBAL_SECTION` entries with `sourceKey` prefix `cs-preset:` so saving or updating a global preset never mutates existing case study revisions.

## 3. Structured Section Payload
Each Case Study revision payload contains:
- **Metadata**: `client`, `clientLogo`, `clientLogoAlt`, `industry`, `serviceCategory`, `services[]`, `outcomeHeadline`, `subtitle`, `summary`, `featuredImage`, `featuredImageAlt`, `authorName`, `publishedDate`, `templateId`, `alternativeSlugs[]`, `relatedCaseIds[]`.
- **Ordered `sections[]` array**: Each section instance has:
  - `id` (unique per instance)
  - `presetType` (maps to audited Safe Express section or new reusable preset)
  - `title` (human-readable label in Page Structure)
  - `visible` (boolean toggle)
  - `settings` (`background`, `containerWidth`, `columns`, `paddingTop`, `paddingBottom`, `align`)
  - `data` (strictly validated structured fields — no `<script>`, `on*`, `javascript:`, or `style=` injection).
- **`seo`**: `seoTitle`, `metaDescription`, `canonicalUrl`, `ogImageUrl`, `socialTitle`, `socialDescription`.

## 4. API Endpoints (`backend/src/server.ts`)
- **Public**:
  - `GET /api/v1/public/case-studies`
  - `GET /api/v1/public/case-studies/:slug`
- **Admin (Authenticated + RBAC + CSRF)**:
  - `GET /api/v1/admin/case-studies` (search, filter by status/industry/service, sort)
  - `POST /api/v1/admin/case-studies` (`blank` or `safexpress` template)
  - `GET /api/v1/admin/case-studies/:id`
  - `POST /api/v1/admin/case-studies/:id/draft` (optimistic `lockVersion` check)
  - `POST /api/v1/admin/case-studies/:id/duplicate`
  - `POST /api/v1/admin/case-studies/:id/publish`
  - `POST /api/v1/admin/case-studies/:id/unpublish`
  - `POST /api/v1/admin/case-studies/:id/archive`
  - `POST /api/v1/admin/case-studies/:id/schedule`
  - `GET /api/v1/admin/case-studies/:id/preview` (`X-Robots-Tag: noindex, nofollow`)
  - `DELETE /api/v1/admin/case-studies/:id`
  - `GET /api/v1/admin/case-study-presets` & `POST /api/v1/admin/case-study-presets`
