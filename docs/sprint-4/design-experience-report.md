# Sprint 4 — Website Design Experience Report

**Date:** 2026-12-30 · **Branch:** `arena/a223bd12-integrity-swift`

## Completed work

- **Shared services shell** (`app/(services)/layout.tsx`): persistent **“← Back to Integrity Swift”** link plus Design / Development / Translation switcher on every service page.
- **Design sub-navigation & identity** (`/design` layout): gallery-led presentation, Integrity Purple lead, own header/footer — visibly distinct from the main site while sharing the same backend.
- **`/design` homepage:** typographic hero with “at a glance” panel, supported-platforms overview (all 6), eight design solutions, industries served (general capability only — explicitly no specialist claims), five-step process, accessible FAQ accordion, and enquiry CTA (`/contact?service=website-design`).
- **Platform pages** `/design/platforms/[slug]` for Wix, Wix Studio, Squarespace, WordPress, Shopify and GoDaddy Website Builder — statically generated with differentiated, factual copy (strengths + honest considerations), cross-links, and unknown slugs return 404. No certification/partnership/project claims.
- **`/design/work` portfolio:** reusable `PortfolioFilters` / `ProjectCard` components (platform, industry, project-type filters with result counts and clear-filters), driven by the typed `lib/data/projects.ts` contract. Data is intentionally empty until real projects are published via the Sprint 7/9 admin — honest empty state, zero fabricated work.
- **Holding pages** for `/development` and `/translation` so the service switcher never dead-ends; each is `noindex` and will be replaced by its full Sprint 5/6 experience.
- **Sitemap** extended with `/design`, `/design/work` and all six platform pages; `/services` now links into the Design experience.

## Bugs found during Sprint 4

- None in code. (Marshalled from Sprint 3: parallel-edit race on the header was already fixed and re-verified.)

## Test results (executed)

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✅ Pass |
| `npm run lint` | ✅ Pass |
| `npm run build` | ✅ Pass — `/design`, `/design/work`, 6 platform SSG pages, `/development`, `/translation` generated |
| Live route checks | ✅ HTTP 200 for all design routes; unknown platform correctly 404 |
| Content checks | ✅ Back-link, platform names, FAQs, industries and CTA present in served HTML |

## Outstanding tasks

- Design portfolio entries publish in Sprint 7/9 (filters already wired to the data contract).
- Development experience (Sprint 5) replaces its holding page; Translation (Sprint 6) likewise.
- Platform-page copy review by founder welcome — factual copy is in place; founder can refine tone/emphasis anytime via the future admin (Sprint 9 `platforms` records are designed to hold this content).

## Items needing founder approval

1. Approve Sprint 4 to proceed to **Sprint 5 — Website Development Experience** (`/development`).
2. Optional: review the six platform-page descriptions for tone accuracy.
