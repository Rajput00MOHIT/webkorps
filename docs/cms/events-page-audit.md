# Webkorps Events Page — Audit Report

## 1. Audited Assets
- **PDF Reference**: `Webkorps Event Page.pdf` (1-page full-scroll layout downloaded from Google Drive).
- **Header (`frontend/src/sections/home/Header/Header.tsx` & `Header.css`)**:
  - Desktop nav currently lists: `About` (`/about-us`), `Insights` (`/insights`), `Blog` (`/blog`), `Case Studies` (`/case-studies`), `Careers` (`/careers`), plus `Contact us` (`/contact-us`).
  - Mobile `< 768px` currently hides `.wk-header__nav` without a mobile header drawer. Adding a lightweight mobile menu toggle ensures `Events` and all header links are accessible on mobile.
- **Footer (`frontend/src/sections/home/Footer/footerData.ts`, `FooterNav.tsx`)**:
  - Already contains an `Events` column (`CES`, `IndiaSoft`, `Inbound`, `Gitex Dubai`, `MWC`), currently hardcoded to `/insights`. Will be updated to dynamically link published CMS events to `/events/[slug]` (and `/events` fallback when no event is published yet).
- **Reusable Sections**: `BrandTrustStrip`, `ClientTestimonials`, `NeedPartnerCallout`, `Header`, `Footer`, `BottomNavigation`.

## 2. PDF Section Mapping & Content Verification
1. **Upcoming Event Hero**: Badge (`Upcoming Event`), Title, Subtitle, Date pill, Location pill, floating tilted event images.
2. **Featured Event Introduction**: 2-column split (Image Left + Heading, Description, `Schedule a Meeting` CTA Right).
3. **About the Event**: 2-column split (Heading, Overview, `Schedule a Meeting` CTA Left + Image Right).
4. **Why Webkorps Is Participating**: Heading + 5 highlight cards (`Smart Solutions`, `Collaborative Innovation`, `Ideas to Impact`, `Global Expertise`, `Tech Excellence`).
5. **What We're Showcasing**: 2-column split (Stacked list of showcased Webkorps services Left + Vertical Event Image Right).
6. **Event CTA Banner**: Full-width blue gradient banner (`Let's Connect at [Event Name]!` + white pill CTA).
7. **Related Solutions**: Heading + `Know more` link + 2-column solution cards (e.g., `Healthcare`, `Banking & Finance`).
8. **Meet Us at the Event & Credibility**: Event meeting row + `10+ Years of Digital Excellence` metrics (`10+`, `250+`, `500+`, `30+`) + `Recognised By Top Organizations` (8 achievement badges) + `BrandTrustStrip`.
9. **Client Testimonials & Final CTA & Footer**: `ClientTestimonials` + `NeedPartnerCallout` + `Footer`.

## 3. Contradictory Data Found in PDF (Corrected)
- The PDF mixes **Barcelona 2027**, **Las Vegas 2025**, **Las Vegas 2027**, **"Barcelona, India"**, **"Meet us at MNC"**, and duplicates **"What We're Showcasing at MWC"** and the testimonials block.
- **Decision**: Do NOT copy contradictory dates/cities or duplicated blocks. Each event in the CMS has its own verified record (`name`, `city`, `country`, `startDate`, `endDate`, `status`), and the duplicated sections are consolidated cleanly.
