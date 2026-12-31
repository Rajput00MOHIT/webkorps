# Webkorps Events — Content Model

## `CmsEvent` Fields
- **Identity & Classification**: `id`, `name`, `slug`, `eventType` (`Conference` | `Exhibition` | `Trade Show` | `Webinar` | `Workshop` | `Summit` | `Networking Event` | `Other`), `subtitle`, `shortDescription`, `fullDescription`, `organizer`.
- **Schedule & Location**: `location`, `city`, `country`, `venue`, `startDate`, `endDate`, `startTime`, `endTime`, `timezone`.
- **Media**: `heroImage`, `featuredImage`, `gallery: string[]`.
- **Primary CTA**: `ctaLabel`, `ctaUrl`, `ctaType` (`Register Now` | `Schedule a Meeting` | `Book a Meeting` | `Contact Us` | `Learn More` | `External Event Website`), `ctaNewTab`, `contactEmail`.
- **Structured Sections**:
  - `highlights`: `Array<{ id: string; title: string; description: string }>` (Why Webkorps Is Participating)
  - `showcasing`: `Array<{ id: string; title: string; description: string; href: string }>` (What We're Showcasing)
  - `relatedSolutions`: `Array<{ id: string; title: string; description: string; href: string }>`
  - `sections`: `Array<{ key: string; label: string; visible: boolean }>` (controls order & visibility of `hero`, `intro`, `about`, `highlights`, `showcasing`, `cta_banner`, `related`, `meet_us`, `credibility`, `testimonials`)
- **Lifecycle & Visibility**: `status` (`DRAFT` | `PUBLISHED` | `SCHEDULED` | `CANCELLED` | `ARCHIVED`), `scheduledAt`, `isFeatured`, `showOnLanding`, `showInFooter`, `publishedAt`, `updatedAt`.
- **SEO**: `seoTitle`, `seoDescription`, `ogImage`, `canonicalUrl`.
- **Computed Lifecycle State**: Derived from `startDate`/`endDate` relative to today (`UPCOMING`, `ONGOING`, `COMPLETED`) when `status === 'PUBLISHED'`.
