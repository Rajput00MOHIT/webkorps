# Webkorps Website — Clean Removal, Content Audit & Competitor Research

## 1. Complete Removal of Previous Admin, CMS & Backend
All previous over-engineered CMS/admin/backend code has been removed:
- Deleted `backend/` (separate Express/Prisma/embedded-postgres server)
- Deleted `frontend/src/app/admin/`
- Deleted `frontend/src/cms/`
- Deleted `frontend/src/lib/backend/`
- Deleted `frontend/src/app/p/`
- Decoupled public pages (`/insights`, `/blog`, `/case-studies`, `/careers`) and removed the `/api/v1` proxy rewrite from `frontend/next.config.mjs`.

## 2. Website Content Audit (What Webkorps Actually Needs)
Inspecting the public Webkorps website shows 4 core dynamic content areas:
1. **Insights / Blogs** (`/insights`, `/insights/[slug]`):
   - Title, slug, category, author, read time, excerpt, featured image, structured body sections (headings, paragraphs, bullet lists, callouts, images, quotes), SEO title & description, Draft/Published status.
2. **Case Studies** (`/case-studies`, `/case-studies/[slug]`):
   - Title, slug, client name, industry, app type, summary, thumbnail image, Challenge–Solution–Results blocks, key metrics (e.g. `42% faster turnaround`), tech stack tags, client testimonial, SEO.
3. **Careers & Jobs** (`/careers`, `/careers/[slug]`):
   - Role title, slug, department, employment type, work mode (On-site/Hybrid/Remote), location, experience, summary, responsibilities, requirements, benefits, Open/Closed/Draft status.
4. **Job Applications** (submitted from `/careers/[slug]`):
   - Candidate name, email, phone, experience, LinkedIn/portfolio, resume file upload, status (`New`, `Shortlisted`, `Interview`, `Hired`, `Rejected`), internal notes.

## 3. Competitor Research (How Top Software Agencies Build CMSs)
Researching modern software agency websites (Simform, Appinventiv, Netguru, Thoughtworks) and Next.js-native CMS patterns (Payload 3.0, Sanity Presentation):
1. **Why Full Figma Clones Fail Content Teams**: Non-technical editors waste time fighting CSS padding/grids and accidentally break mobile responsiveness.
2. **Why Raw Text Forms Fail**: Editors cannot see how their headline, metrics, or image will look on the live site before publishing.
3. **The Winning Pattern — Structured Split-Pane Live CMS**:
   - **Left Pane**: Clean, structured sections & fields (add/reorder/remove content blocks, upload images, edit metrics, set SEO).
   - **Right Pane**: Real-time **Live Preview** rendering the exact Webkorps public component (Desktop / Mobile toggle) as you type.
   - **Single-Repo Next.js Native Architecture**: API routes live inside Next.js (`/api/cms/...`) using **Node 24's built-in `node:sqlite`** (`DatabaseSync`), eliminating separate backend servers, CORS issues, and complex database setup while keeping real relational persistence, authentication, and instant publishing.

## 4. Proposed Clean CMS Architecture (From Scratch)
- **Database**: `frontend/data/webkorps-cms.db` via Node 24 `node:sqlite` (zero external DB dependencies, ACID transactions, persists across restarts).
- **Auth**: Clean HTTP-only signed session cookie (`/admin/login`) with env-configurable credentials (`CMS_ADMIN_EMAIL` / `CMS_ADMIN_PASSWORD`, default dev credentials documented).
- **Media Uploads**: Local `/api/cms/media` saving validated images/resumes cleanly.
- **Admin Routes (`/admin`)**:
  - `/admin` — Clean overview dashboard (counts of Blogs, Case Studies, Open Jobs, New Applications + quick create).
  - `/admin/blogs` & `/admin/blogs/[id]` — Split-pane Blog Editor with live preview + publish.
  - `/admin/case-studies` & `/admin/case-studies/[id]` — Split-pane Case Study Editor (Challenge/Solution/Metrics/Tech Stack) with live preview + publish.
  - `/admin/careers` & `/admin/careers/[id]` — Split-pane Job Editor + Applications inbox (`/admin/applications`).
