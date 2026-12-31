# M01–M16 Traceability Matrix (Phase 10.1)

| Module | Backend Implementation | Admin UI | DB Tables | Verified Evidence |
| --- | --- | --- | --- | --- |
| **M01 Dashboard** | `backend/src/dashboard.ts`, `GET /api/v1/admin/dashboard` | `frontend/src/app/admin/page.tsx` | `cms_entries`, `cms_revisions`, `cms_job_entries`, `cms_applications`, `cms_publications` | `PASS 08.1` (non-recruiter redaction + SQL counts) |
| **M02 Pages & Sections** | `backend/src/pages.ts`, `backend/src/contracts.ts` | `frontend/src/app/admin/pages/` | `cms_entries`, `cms_revisions`, `cms_sections`, `cms_route_bindings` | `PASS Phase 05` & `PASS 10.1` |
| **M03 Case Studies** | `backend/src/editorial.ts` (`upsertCaseStudy`) | `frontend/src/app/admin/editorial/` | `cms_entries`, `cms_revisions`, `cms_route_bindings` | `PASS Phase 06` (card-only, aliases, self-link guard) |
| **M04 Insights & Blogs** | `backend/src/editorial.ts` (`upsertArticle`, `sanitizeRichTextHtml`) | `frontend/src/app/admin/editorial/` | `cms_entries`, `cms_revisions` | `PASS Phase 06` (XSS/script/javascript: blocked) |
| **M05 Events** | `backend/src/editorial.ts` (`upsertEvent`, `deriveEventState`) | `frontend/src/app/admin/editorial/` | `cms_entries`, `cms_revisions` | `PASS Phase 06` (`UPCOMING`/`LIVE`/`COMPLETED`/`POSTPONED`) |
| **M06 Testimonials** | `backend/src/shared.ts` | `frontend/src/app/admin/shared/` | `cms_entries`, `cms_placements` | `PASS Phase 05` (upsert + placement delete guard) |
| **M07 Clients & Partners** | `backend/src/shared.ts` | `frontend/src/app/admin/shared/` | `cms_entries`, `cms_placements` | `PASS Phase 05` |
| **M08 Team & Leadership** | `backend/src/shared.ts` | `frontend/src/app/admin/shared/` | `cms_entries`, `cms_placements` | `PASS Phase 05` |
| **M09 Careers & Jobs** | `backend/src/recruitment.ts` (`upsertJobListing`, `listPublicJobs`) | `frontend/src/app/admin/recruitment/` | `cms_job_entries`, `cms_entries`, `cms_revisions` | `PASS Phase 07` (`salaryVisible: false` redaction) |
| **M10 Candidate Applications** | `backend/src/recruitment.ts` | `frontend/src/app/admin/recruitment/` | `cms_applications`, `cms_private_files`, `cms_stage_changes`, `cms_recruitment_grants` | `PASS Phase 07` (AES-256-GCM, 5 MB check, `RecruitmentGrant` scoping, scan gate, purge) |
| **M11 Media Library** | `backend/src/media.ts` | API + Migration CLI | `cms_media_assets`, `cms_media_versions`, `cms_media_usages` | `PASS 03.2` (SHA-256 dedup, signature check, `409` delete guard) |
| **M12 SEO** | `backend/src/pages.ts` (`updateSeoForRevision`, `listRouteBindings`) | `frontend/src/app/admin/seo/` | `cms_seo_metadata`, `cms_route_bindings` | `PASS Phase 04` & `PASS Phase 05` |
| **M13 Navigation & Footer** | `backend/src/shared.ts` (`MENU`) | `frontend/src/app/admin/shared/` | `cms_entries`, `cms_revisions`, `cms_placements` | `PASS Phase 05` |
| **M14 Users & Permissions** | `backend/src/users.ts`, `backend/src/rbac.ts`, `backend/src/auth.ts` | `frontend/src/app/admin/users/` | `cms_users`, `cms_roles`, `cms_permissions`, `cms_sessions` | `PASS Phase 02` & `PASS 10.1` |
| **M15 Publishing** | `backend/src/revisions.ts`, `backend/src/scheduler.ts` | `frontend/src/app/admin/pages/` | `cms_revisions`, `cms_reviews`, `cms_schedules`, `cms_publications`, `cms_outbox_events` | `PASS 03.1` & `PASS 10.1` |
| **M16 History & Audit** | `backend/src/revisions.ts`, `backend/src/audit.ts` | `frontend/src/app/admin/pages/` | `cms_revisions`, `cms_audit_events` | `PASS Phase 02` (`trg_cms_audit_immutable`), `PASS 03.1` & `PASS 10.1` |

**Incomplete / Gated Items Requiring External Provisioning Before Live Production**:
1. **09.3 Production Deployment** (`pending` explicit production authorization + managed PostgreSQL/object storage/AV scanner provisioning).
2. **External Malware Scanner Hook** (`scanStatus` transitions from `PENDING` → `CLEAN`/`INFECTED` await live ClamAV/object-scanner integration in staging/production).
3. **Live `CONTACT_WEBHOOK_URL`** (Vercel currently has `0` env vars; `/api/contact` brief forwarding awaits business webhook configuration).
