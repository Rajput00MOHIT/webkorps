# Phase 01 Extraction, Mapping & Import Specification

- **Source SHA**: `e975b6ecb9e9d135a00b0582b5a5fb2ac80df241`
- **Artifacts**:
  - `docs/cms/inventory/routes.csv` (`85` routes/redirects/API)
  - `docs/cms/inventory/content.jsonl` (`1,988` scanned records across `283` TS/TSX files)
  - `docs/cms/inventory/assets.jsonl` (`542` files, `441` unique SHA-256 blobs, `0` missing references)
  - `docs/cms/inventory/asset-usage.json` (reverse static/CSS/public usage graph)
  - `docs/cms/mapping/mapping.csv` (field-to-CMS-target mapping with checksums and verification test IDs)

## Duplicate Detection & Placement Preservation Rules
1. **Separate Identity from Placement**: Repeated cards/items (e.g., `insightsData.ts` 4 placements for 2 post summaries; `CaseStudiesGrid` 9 cards vs. Home `caseStudiesData.ts` 6 placements; `BrandTrustStrip` / `ClientTestimonials` across pages) are modeled as distinct `Placement` rows referencing shared or page-overridden `Entry` records.
2. **Hash-Based Asset Deduplication**: Binary assets in `src/assets/` (`542` files → `441` unique SHA-256 blobs, including identical dual `logo-reveal.mp4` paths) are deduplicated by `sha256` in `MediaVersion` while preserving every `path` alias and per-context `alt` text in `MediaUsage`.
3. **Import Order (Phase 04)**:
   - Step 1: `SiteSettings`, `MediaAsset` + `MediaVersion`, `AuthorEntry`, `Term`.
   - Step 2: Core `Entry` + baseline `Revision` (`Page`, `CaseStudy`, `Article`, `Event`, `Testimonial`, `ClientPartner`, `TeamMember`, `FAQ`, `Menu`).
   - Step 3: `Section` + `Placement` + `MediaUsage` + `RelatedCase` + `Byline`.
   - Step 4: `RouteBinding`, `SEO`, and protected `next.config.mjs` redirect reservations.
4. **Safety Guards**: Abort on unexpected production target, manifest checksum mismatch, missing Phase 01 backup verification, or any attempt to overwrite post-import editorial revisions.
