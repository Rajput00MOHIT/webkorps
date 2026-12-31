# Webkorps Careers & Jobs Website Audit

**Audited Routes:**
- `/careers` (`frontend/src/app/careers/page.tsx` -> `frontend/src/views/Careers/CareersPage.tsx`)
- `/contact-us` (`Apply for a Job` flow in `frontend/src/sections/contact/ContactForms/ContactForms.tsx`)

**Key Finding on Individual Job Detail Pages:**
- No individual `/careers/[slug]` job detail route or dynamic job-listing section exists yet in the static codebase.
- Therefore, the Careers CMS introduces `/careers/[slug]` using the exact Webkorps design system (`#1887C9` brand blue, `#0F172A` Slate 900, `#F8FAFC` subtle surfaces, `Plus Jakarta Sans` & `Inter`) and mounts an **Open Positions** section inside `/careers` without altering any existing approved sections.

---

## Existing `/careers` Landing Page Section Order

| Order | Section Name | Purpose | Source Component | Layout & Visuals |
|---|---|---|---|---|
| **01** | **Careers Hero** | Brand eyebrow (`Careers`), 3-line display heading with briefcase & cursor SVGs, subtitle, and `Explore Opportunities` CTA | `CareersHero.tsx` | Full-width hero with `HeroBackground` architectural grid & GSAP entrance |
| **02** | **What We Value Most** | Company values (`01`, `02`, `03` cards with decorative numbers) | `WhatWeValueMost.tsx` | 3-column card grid |
| **03** | **Careers Quote** | Highlighted editorial quote (`Join a team where your ideas matter...`) | `InsightsQuote.tsx` | Centered editorial quote block |
| **04** | **Our Hiring Process** | 5-step interactive hiring accordion + 3D illustration | `OurHiringProcess.tsx` | 2-column split (illustration + accordion) |
| **05** | **Why Webkorps** | 5 employee value proposition cards with wireframe SVGs | `WhyWebkorps.tsx` | Multi-column card grid |
| **06** | **Be Part of Something Bigger** | Culture & growth narrative + handshake photo (`assets/careers/busniess.png`) | `WomenInLeadership.tsx` | 2-column image + narrative split |
| **07** | **Our Insights** | 4-card editorial insights grid | `OurInsights.tsx` | 4-column card grid |
| **08** | **Brand Trust Strip** | Client logos trust bar | `BrandTrustStrip.tsx` | Horizontal logo strip |
| **09** | **Client Testimonials** | Client testimonial carousel/cards | `ClientTestimonials.tsx` | Testimonial cards |
| **10** | **Careers FAQ & CTA** | 4 company FAQs (`founded`, `locations`, `mission`, `team-size`) + talent CTA (`/contact-us`) | `FAQ.tsx` + `FAQCTA` | Accordion + CTA banner |

## Existing Application Intake (`/contact-us`)
- `ContactForms.tsx` exposes a `"Apply for a Job"` tab using a `mailto:` fallback and client-side validation accepting `.pdf`, `.doc`, `.docx` up to 5 MB.
- The new CMS upgrades job applications to a real, database-backed, private submission flow (`POST /api/v1/public/careers/apply`) with private resume storage (`backend/.private-resumes/`), strict MIME/size validation, and authenticated recruiter review—while preserving `/contact-us`.
