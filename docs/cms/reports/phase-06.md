# Phase 06 Report — Case Studies, Insights and Events

## 1. Objective
Implement M03 (Case Studies), M04 (Insights/Articles with rich-text sanitization), and M05 (Events with lifecycle derivation and override states) in `backend/src/editorial.ts`, expose admin APIs, and add `/admin/editorial` in `frontend/`.

## 2. Task Status
- **06.1 Case Studies (`verified`)**: Implemented `upsertCaseStudy` supporting card-only vs full studies, Safexpress-style route aliases, and self-link rejection (`422`).
- **06.2 Insights (`verified`)**: Implemented `upsertArticle` + `sanitizeRichTextHtml` rejecting `<script>`, `<iframe>`, `<style>`, inline `on*` handlers, `javascript:` URLs, and bodyless internal articles.
- **06.3 Events (`verified`)**: Implemented `upsertEvent` + `deriveEventState` deriving `UPCOMING`, `LIVE`, `COMPLETED` from UTC bounds with `CANCELLED` / `POSTPONED` overrides and `end > start` enforcement.

## 3. Exact Checks & Results

| Check | Scope | Result | Details |
| --- | --- | --- | --- |
| Workspace Build (`npm run build`) | `backend` + `frontend` | Pass | `0` errors; `/admin/editorial` included in Next build |
| M03/M04/M05 Live Tests | `127.0.0.1:5433/webkorps_cms` | Pass | `PASS Phase 06` — self-link rejected, card-only published, sanitizer blocked `<script>`/`javascript:`, event states & `end <= start` verified |

## 4. Next Phase Scope
**Phase 07 — Careers and Confidential Recruitment** (`07.1` M09 Careers & Jobs with salary redaction & `JobPosting` markup; `07.2` M10 Public application intake + 5 MB private quarantine; `07.3` Scoped recruiter workspace, encrypted contact/notes, stage matrix & retention purge).

**Awaiting explicit approval to begin Phase 07.**
