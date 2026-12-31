# Webkorps CMS — Technology Detail Pages Audit

**Date:** 2026-12-31  
**Scope:** Existing Technologies route (`/technologies`), components, data structures, CMS persistence, and Admin navigation.

## 1. Existing Routes & Pages
- **Listing Route:** `frontend/src/app/technologies/page.tsx` renders `<TechnologiesPage />` (`frontend/src/views/Technologies/TechnologiesPage.tsx`).
- **Individual Detail Routes:** None exist. There is no `/technologies/[slug]` dynamic route and no individual technology detail pages.
- **Metadata:** `frontend/src/app/technologies/page.tsx` defines static `Metadata` with canonical `/technologies`.

## 2. Existing Components & Assets
- **Hero:** `TechnologiesHero` (`frontend/src/sections/technologies/TechnologiesHero/TechnologiesHero.tsx`) uses `<HeroBackground />` (`@/components/HeroBackground`) — the approved Webkorps architectural hero background. We must reuse `<HeroBackground />` on `/technologies/[slug]` rather than introducing a graph-paper background.
- **Core Technologies Grid:** `CoreTechnologies` (`frontend/src/sections/technologies/CoreTechnologies/CoreTechnologies.tsx`) renders 9 hardcoded cards:
  1. `ROR` (Ruby on Rails) — `Rails.png`
  2. `JAVA` — `Java.png`
  3. `Android` — `Android.png`
  4. `iOS` — `IOS.png`
  5. `Python` — `Python.png`
  6. `.Net` — `dotnet.png`
  7. `React Native` — `React.png`
  8. `PHP` — `Php.png`
  9. `Angular` — `Angularjs.png`
  Currently, these cards have no destination links to individual detail pages.
- **Technology Expertise Tabs:** `TechnologyExpertise` (`frontend/src/sections/technologies/TechnologyExpertise/TechnologyExpertise.tsx`) displays categorized tech stack badges from `technologyData.tsx`.
- **Shared Sections:** `DevelopmentApproach`, `OurOfferings`, `NeedPartnerCallout`, `BrandTrustStrip`, `ClientTestimonials`, `FAQ`, `Header`, `Footer`, `BottomNavigation`.

## 3. Existing CMS & Database
- `frontend/src/lib/cms/db.ts` (SQLite via `node:sqlite`) currently manages:
  - `cms_blogs`
  - `cms_case_studies`
  - `cms_jobs` & `cms_applications`
  - `cms_events` & `cms_event_revisions`
- **Gap:** There is no `cms_technologies` table, no `cms_technology_revisions` table, no `/api/cms/technologies*` endpoints, and no `/admin/technologies*` module in `AdminShell.tsx`.

## 4. Integration Plan
1. Add `CmsTechnology`, `TechnologyHeroConfig`, `TechnologySectionItem`, and `CmsTechnologyRevision` types in `frontend/src/lib/cms/types.ts`.
2. Add `cms_technologies` and `cms_technology_revisions` tables in `frontend/src/lib/cms/db.ts` with `previousSlugsJson` (for automatic 308 redirects when a slug is renamed), `heroConfigJson`, `sectionsJson`, `showOnListing`, `status` (`DRAFT | PUBLISHED | SCHEDULED | ARCHIVED`), `scheduledAt`, and SEO fields.
3. Copy the 9 core technology logos into `frontend/public/images/technologies/` and `frontend/public/uploads/cms/` and seed all 9 technologies (`ruby-on-rails`, `java`, `android`, `ios`, `python`, `dotnet`, `react-native`, `php`, `angular`) as `PUBLISHED` records on first initialization so every core technology immediately has a live `/technologies/[slug]` page and hero section.
4. Build shared `TechnologyHero.tsx` (using `<HeroBackground />`) and `TechnologyPageView.tsx` (reusable preset sections: Overview, Why Choose, Services, Features, Advantages, Process, Tools, Use Cases, Industries, Case Studies, FAQs, Related Technologies, Final CTA).
5. Build `/technologies/[slug]/page.tsx` with `generateMetadata`, JSON-LD (`BreadcrumbList` & `Service`), slug redirect handling, and `notFound()` for missing/unpublished slugs.
6. Integrate published CMS technologies into `CoreTechnologies.tsx` (linking each card to `/technologies/[slug]` and rendering newly published CMS technologies dynamically).
7. Add `Admin → Technologies` (`/admin/technologies`, `/admin/technologies/[id]`, `/api/cms/technologies*`, `/api/cms/public/technologies`) and add `Technologies` to `AdminShell.tsx`.
