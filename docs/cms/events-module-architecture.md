# Webkorps Events Module — Architecture

## 1. Database & Persistence (`frontend/src/lib/cms/db.ts`)
- Added `cms_events` table to `frontend/data/webkorps-cms.db` (`node:sqlite` `DatabaseSync`), with automatic `ALTER TABLE` / `CREATE TABLE IF NOT EXISTS` initialization.
- Supports `id`, `name`, `slug`, `eventType`, `subtitle`, `shortDescription`, `fullDescription`, `organizer`, `location`, `city`, `country`, `venue`, `startDate`, `endDate`, `startTime`, `endTime`, `timezone`, `heroImage`, `featuredImage`, `galleryJson`, `ctaLabel`, `ctaUrl`, `ctaType`, `ctaNewTab`, `contactEmail`, `highlightsJson`, `showcasingJson`, `relatedSolutionsJson`, `sectionsConfigJson`, `isFeatured`, `showOnLanding`, `showInFooter`, `status` (`DRAFT` | `PUBLISHED` | `SCHEDULED` | `CANCELLED` | `ARCHIVED`), `scheduledAt`, `seoTitle`, `seoDescription`, `ogImage`, `canonicalUrl`, `publishedAt`, `updatedAt`.
- Added `cms_event_revisions` table recording JSON snapshots whenever an event is saved or published.
- Enforces single primary featured event: setting `isFeatured = true` on an event automatically unsets `isFeatured` on other events.

## 2. API Endpoints (`frontend/src/app/api/cms/events/`)
- `GET /api/cms/events`: List all events (authenticated).
- `POST /api/cms/events`: Create new event (authenticated).
- `GET /api/cms/events/[id]`: Fetch single event + revision history (authenticated).
- `PATCH /api/cms/events/[id]`: Update event fields/sections/status, save revision snapshot, revalidate `/events`, `/events/[slug]`, and `/` (authenticated).
- `DELETE /api/cms/events/[id]`: Delete event and revalidate caches (authenticated).
- `POST /api/cms/events/[id]/duplicate`: Clone event into a new `DRAFT` with unique slug (authenticated).
- `GET /api/cms/public/events`: Public endpoint returning published events for footer/client consumption.

## 3. Admin & Public Routes
- **Admin**: `/admin/events` (dashboard with status tabs `ALL`, `DRAFT`, `UPCOMING`, `ONGOING`, `COMPLETED`, `CANCELLED`, `ARCHIVED`, search & type/location filters) and `/admin/events/[id]` (Split-Pane Live Visual Event Editor with section ordering, visibility toggles, highlights/showcasing/related-solutions builders, CTA & SEO settings, and live Desktop/Mobile preview).
- **Public**: `/events` (Events Landing Page displaying the featured upcoming event + configurable sections + Upcoming & Past Events grid) and `/events/[slug]` (Dynamic Event Detail Page).
