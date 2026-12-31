# Careers & Jobs CMS — Implementation Report

## 1. Existing Careers Website Audit
- **Careers Landing (`/careers`):** Audited 10 existing sections (`CareersHero`, `WhatWeValueMost`, `InsightsQuote`, `OurHiringProcess`, `WhyWebkorps`, `WomenInLeadership`, `OurInsights`, `BrandTrustStrip`, `ClientTestimonials`, `FAQ`). All existing sections, copy, and assets remain intact.
- **Individual Job Pages:** None existed previously; implemented `/careers/[slug]` and the **Open Positions** directory (`OpenPositions.tsx`) using Webkorps design tokens (`#1887C9`, `#0F172A`, `Plus Jakarta Sans`, `Inter`).
- **Audit Document:** `docs/cms/careers-jobs-audit.md`.

## 2. Job Page Templates & Presets
- **6 Complete Job Page Templates (`frontend/src/cms/careers/templates.ts`):**
  1. Standard Job Opening
  2. Technical Job
  3. Design & Creative Job
  4. Sales & Marketing Job
  5. Internship
  6. Leadership / Management Position
  *(Plus ability to save any configured job page as a reusable custom template.)*
- **16 Reusable Section Presets (`frontend/src/cms/careers/types.ts`):**
  - Hero (`job_hero_info`, `job_hero_image`)
  - Overview (`job_summary`, `job_info_grid`)
  - Description (`job_description_rich`, `job_description_image`, `job_description_highlights`)
  - Responsibilities (`job_resp_bullets`, `job_resp_cards`)
  - Requirements (`job_req_qualifications`, `job_req_skills_grid`)
  - Benefits (`job_benefits_cards`)
  - Additional (`job_hiring_process`, `job_culture_gallery`, `job_faq`, `job_apply_cta`)

## 3. Database, Backend & Security (`backend/src/`)
- **`backend/src/careers.ts`:** Reuses `cms_entries` (`kind: 'JOB'`), `cms_revisions`, `cms_seo_metadata`, `cms_route_bindings`, `cms_schedules`, `cms_job_entries`, `cms_applications`, `cms_candidate_notes`, `cms_stage_changes`, `cms_private_files`, and `cms_audit_events`.
- **`backend/src/rbac.ts`:** Granted `job:*` and `application:*` permissions to `super_admin` and `recruiter`.
- **Private Resume Storage:** Candidate resumes are stored in `backend/.private-resumes/` (gitignored, never public) and served only via authenticated `GET /api/v1/admin/careers/applications/:id/resume/:fileId` with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.
- **Server-Side Scheduler:** `processDueJobSchedules()` runs every 15 seconds and via `/api/v1/admin/scheduler/run`.

## 4. Admin Routes & Public Integration
- **Admin Routes:**
  - `/admin/careers`: Jobs dashboard with 6 recruitment metrics, status tabs (`All`, `Drafts`, `Published`, `Scheduled`, `Open`, `Closed`, `Archived`), filters, configurable Departments & Locations settings, Create Job modal, and lifecycle actions.
  - `/admin/careers/jobs/[id]`: 3-pane Visual Job Page Editor + **Job Info & SEO** + **Application Form Builder** (custom questions, required/enabled toggles, resume limits).
  - `/admin/careers/jobs/[id]/preview`: Private authorized preview (`noindex, nofollow`).
  - `/admin/careers/applications` & `/admin/careers/applications/[id]`: Applications dashboard & Candidate Detail view (resume download, stage pipeline transitions with history, recruiter assignment, private internal notes).
- **Public Integration:**
  - `/careers` renders published open roles in `OpenPositions.tsx` with live search & filters.
  - `/careers/[slug]` renders the job page using `JobRenderer.tsx` + `JobPosting` JSON-LD + `JobApplicationForm` (or `"Position Closed"` state when closed).

## 5. Verification Results
- `npm run build` (`backend` `tsc --noEmit` + `frontend` `next build`): passed.
- `node backend/scripts/test-careers.mjs`: all automated acceptance tests passed.

## 6. Known Limitations
- Private resumes are stored on local disk (`backend/.private-resumes/`) for single-host deployment; multi-instance production deployments should use private object storage (S3/R2).
