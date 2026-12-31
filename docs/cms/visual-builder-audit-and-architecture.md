# Webkorps Visual Website Builder — Audit, Architecture & Migration Strategy

## 1. Current Editor Audit
- **Existing Editors:** `BlogVisualEditor.tsx`, `CaseStudyVisualEditor.tsx`, `JobVisualEditor.tsx`.
- **Limitations Identified:**
  1. Flat single-level `blocks[]` or `sections[]` arrays with no nested `Container` / `Row` / `Column` / `Grid` / `Flex` hierarchy.
  2. No Figma-style recursive Layer Tree, no layer locking, no layer renaming, no parent/child breadcrumb selection.
  3. No canvas zoom/pan, no visual drag-resize handles, no snap-to-grid or smart alignment guides.
  4. No unified design inspector (Layout, Typography, Background, Border & Effects, Independent Desktop/Tablet/Mobile overrides).
  5. No dedicated Pages CMS (`/admin/pages`).
  6. Separate editor UIs per content type instead of one shared Visual Editing Engine.

## 2. Unified Visual Document Model (`VisualNode`)
Every editable document (`PAGE`, `CASE_STUDY`, `ARTICLE`, `JOB`) shares a single recursive JSONB tree stored in `cms_revisions.payload.visualDocument`:
- `id`: stable UUID/short ID
- `type`: `page` | `section` | `container` | `row` | `column` | `grid` | `flex` | `heading` | `paragraph` | `rich_text` | `list` | `quote` | `divider` | `spacer` | `button` | `image` | `video` | `icon` | `card` | `stat_card` | `stats_row` | `testimonial` | `accordion` | `tabs` | `gallery` | `cta_banner` | `form_embed` | `domain_section`
- `name`, `visible`, `locked`
- `props`: validated content properties
- `styles`: `{ base, tablet?, mobile? }` supporting Layout, Typography, Background, Border & Effects
- `children?: VisualNode[]`

## 3. Non-Destructive Migration Strategy
- Existing `blogs` (`blocks[]`), `caseStudies` (`sections[]`), and `jobs` (`sections[]`) remain 100% intact.
- `migrateToVisualDocument()` converts legacy records on load into `VisualNode` trees, preserving every heading, paragraph, metric, image, and section order.
- Public routes (`/p/[slug]`, `/insights/[slug]`, `/case-studies/[slug]`, `/careers/[slug]`) render `VisualDocumentRenderer` whenever `visualDocument` is saved, ensuring 1:1 parity between the visual canvas, preview, and live website.
