# Careers & Jobs CMS Architecture

## 1. Relational Data Model (`backend/prisma/schema.prisma`)
Reuses existing PostgreSQL tables without introducing a second CMS:
- `cms_entries` (`kind: 'JOB'`): Job record, unique `slug`, `publishedRevisionId`, `workingRevisionId`, `lockVersion`, `deletedAt`.
- `cms_revisions`: Immutable job content revisions storing `title`, `status` (`DRAFT`, `SCHEDULED`, `PUBLISHED`, `ARCHIVED`), `checksum`, `authorId`, and structured JSONB `payload` (job metadata, `sections[]`, `applicationForm` config).
- `cms_job_entries`: Operational recruitment metadata (`listingStatus`: `DRAFT` | `OPEN` | `CLOSED` | `ARCHIVED`, `department`, `employmentType`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryVisible`, `opensAt`, `closesAt`).
- `cms_seo_metadata` & `cms_route_bindings`: `/careers/<slug>` routing & metadata.
- `cms_schedules`: Server-side scheduled publication (`processDueJobSchedules()` every 15 seconds).
- `cms_entries` (`kind: 'SITE_SETTINGS'`, `sourceKey: 'careers:settings'`): Configurable **Departments**, **Locations**, **Default Application Form Schema**, and **Saved Job Page Templates**.
- `cms_applications`, `cms_candidate_notes`, `cms_stage_changes`, `cms_private_files`, `cms_recruitment_grants`: Encrypted/structured candidate intake, private resume storage (`backend/.private-resumes/`), stage transition history, recruiter assignment, and internal notes.

## 2. Security & RBAC
- All `/api/v1/admin/careers/**` and `/api/v1/admin/applications/**` routes require valid session + CSRF token + RBAC permissions (`content:*`, `jobs:*`, `applications:*`).
- Candidate resumes are stored outside public media (`backend/.private-resumes/`) and served only via authenticated `GET /api/v1/admin/applications/:id/resume/:fileId` with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.
- Public routes (`/api/v1/public/careers/jobs*` and `/api/v1/public/careers/apply`) never expose candidate data or internal notes.
