# Visual Content Editor — Audit of Current Implementation

## 1. Inspected Components & Data Models
- **Editors**: `VisualBuilderWorkspace.tsx`, `VisualBuilderEntityBridge.tsx`, `BlogVisualEditor.tsx`, `CaseStudyVisualEditor.tsx`, `JobVisualEditor.tsx`.
- **Migration & Rendering**: `frontend/src/cms/builder/migrate.ts`, `frontend/src/cms/builder/VisualDocumentRenderer.tsx`, `CaseStudyRenderer.tsx`, `ArticleRenderer.tsx`, `JobRenderer.tsx`.
- **Admin Preview Pages**:
  - `frontend/src/app/admin/blogs/[id]/preview/PreviewClient.tsx`
  - `frontend/src/app/admin/case-studies/[id]/preview/PreviewClient.tsx`
  - `frontend/src/app/admin/careers/jobs/[id]/preview/page.tsx`
- **Backend & Storage**: `backend/src/pages.ts` (`saveVisualDocumentForEntry`), `blogs.ts`, `caseStudies.ts`, `careers.ts`, PostgreSQL `Entry` + `EntryRevision` + `MediaAsset`.

## 2. Root Causes Identified
1. **Opaque `domain_section` Wrapper**: `caseStudyToVisualDocument()` and `jobToVisualDocument()` (plus complex blocks in `blogToVisualDocument()`) wrapped existing sections in `domain_section` nodes. Because `domain_section` delegates to static frontend components (`CaseStudySectionView`, `JobSectionView`, `ArticleBlockView`), users could not click headings, paragraphs, images, cards, stats, or CTA buttons inside those sections to edit them on the canvas.
2. **Admin Preview Mismatch**: The three admin `/preview` routes rendered legacy `ArticleRenderer`, `CaseStudyRenderer`, and `JobRenderer` instead of `VisualDocumentRenderer` when `visualDocument` existed, causing saved visual edits to not appear in private draft previews.
3. **Missing Content-Type Section Presets**: The Left Panel lacked a dedicated **Sections** tab with editable presets tailored for **Blog**, **Case Study**, and **Job**.
4. **Incomplete Element Property Controls**:
   - Text settings lacked `letterSpacing` input.
   - Button settings lacked direct `width`, `height`, `padding`, `backgroundColor`, `color`, `fontSize`, `borderRadius`, and `alignment` controls in the Content tab.
   - Card settings lacked direct `width`, `height`, `backgroundColor`, `padding`, `border`, `borderRadius`, and `boxShadow` controls plus media library upload/picker for card images.
   - Section settings lacked a 1/2/3/4-column layout switcher, margin, alignment, and visibility toggle.
   - Contextual toolbar lacked **Move Up** / **Move Down** quick actions.

## 3. Reusable Code Kept Intact
- PostgreSQL persistence (`EntryRevision.payloadJson.visualDocument`), CSRF + RBAC auth, media upload (`/api/v1/admin/media/upload`) & Media Library (`/api/v1/admin/media`), and public routes (`/insights/[slug]`, `/case-studies/[slug]`, `/careers/[slug]`).
- `VisualDocument` tree model (`VisualNode`, `ResponsiveStyles`, `VisualDocumentRenderer`) and immutable tree helpers (`moveNodeRelative`, `duplicateNodeById`, `removeNodeById`, `updateNodeById`).
