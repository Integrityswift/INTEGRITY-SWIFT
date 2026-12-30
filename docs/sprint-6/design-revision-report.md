# Design Revision Report — Purple & Turquoise Lead, Anti-Generic Layout

**Date:** 2026-12-30
**Driver:** Founder direction — *"use purple and turquoise blue the most and avoid all this ai layout that are generic"*
**Status:** Implemented site-wide, verified locally (typecheck, lint, production build, HTTP smoke tests).
**Supersedes:** the same-day Navy-40% rebalance (`e464508`). Board ratios remain in the token docs as historical record; the founder's later instruction governs the website.

## What "generic AI layout" meant in the previous build

- The same eyebrow + title + description block repeated on every section.
- Equal 3-column grids with a small coloured top-border tick on nearly every list (services, platforms, solutions, process steps, languages…).
- Rounded corners on everything (cards, buttons, pills, panels).
- Navy doing most of the colour work; purple/turquoise reduced to thin accents.

## New design language

**Colour leadership**
- Integrity Purple `#5916BB` and the turquoise family (Swift Cyan `#00B2D6`, Electric Teal `#00D5E6`) now carry the large surfaces: purple header/footer/heroes with white + teal type; turquoise bands/sections with Navy type. Navy is demoted to ink and hairlines; Ice/white remain as breathing room between colour blocks.
- WCAG-safe pairings throughout: white on Purple 9.30:1; Navy on Cyan 7.42:1; Navy on Teal ~10:1; small turquoise-family text on light still uses cyan-ink `#0065A6`. Turquoise is never used as small text on white.

**Geometry & motif (the "swift wing" system)**
- Sharp corners everywhere — rounded utilities removed from buttons, pills, panels, inputs and cards.
- Wing-cut chamfer on buttons (`clip-path`), large chamfered feature panels.
- Diagonal purple/turquoise stripe band (`swift-stripes`) as the recurring edge motif under headers, heroes, panels and the footer.
- Split turquoise/purple wing rule under headings; oversized outlined ghost words ("SWIFT", "DESIGN", "BUILD", "EN·JA·TH") as decorative background type.
- Offset colour blocks behind imagery (MediaFrame accent layer) instead of plain framed photos.

**Layout patterns (replacing card grids)**
- Numbered index rows: giant numerals, full-width divided rows, solid wing-bar on the left edge — services (home, /services), design/development platforms, language pairs, principles, practice areas.
- Diamond-node vertical timelines for every process/workflow (no more 5-column step grids).
- Alternating full-bleed colour fields per section (purple → white → turquoise → purple…) instead of uniform white stacks.
- Turquoise service-index strip under the homepage hero; oversized outlined wordmark in the footer.
- SectionHeading redesigned: index numeral + turquoise square bullet + wing rule, larger display sizes, light/dark tones.

**Per-experience identity (palette-led, still distinct)**
- Main site: purple header/footer, turquoise accents.
- Design: purple lead (hero, header, footer) with turquoise solutions band.
- Development: turquoise lead (header, hero, CTA) with purple matrix/integrations band.
- Translation: Ice editorial base with purple/teal accents, purple solutions band, turquoise samples/CTA panels and footer.
- Services shell bar is now turquoise with Navy type.

## Scope of change

Foundations (`app/globals.css`, `Button`, `SectionHeading`, `StatusPill`, `EmptyState`, `MediaFrame`, `Container`, `Breadcrumbs` tones), chrome (`MainHeader`, `MainFooter`, services + 3 experience layouts), pages (home, services, about, experience, work, insights, contact, design, development, translation, language-pairs, samples/work pages, platform pages), and components (`PortfolioFilters`, `ProjectCard`, `FaqAccordion`, `EnquiryForm`). No routes, copy facts, data contracts, or backend behaviour changed; footer service links now point directly at the experiences (`/design`, `/development`, `/translation`).

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass (0 errors, 0 warnings).
- `npm run build` — pass; all routes prerender (14 platform SSG pages included).
- Live smoke tests on the production build: all key routes HTTP 200; purple/turquoise surfaces, stripe bands and row layouts present in rendered HTML; no `rounded-*` utilities remain in components (comments only); Navy appears only as ink/accent, never as a section surface.

## Outstanding (unchanged)

- Approved official domain — still outstanding (`http://localhost:3000` locally).
- Vercel deployment blocked until the Vercel GitHub App is authorised for `Integrityswift/INTEGRITY-SWIFT`.
- Genuine portfolio content, samples, biography, contact/legal details.

## Next step (pending founder “proceed”)

**Sprint 7** as proposed after Sprint 6 (Insights experience + portfolio completion pass), or founder-directed alternative.

## Addendum — Official logo in the header (founder, 2026-12-30)

The founder supplied the official logo lockup (`IntegritySwift` shield mark) and directed that it be placed in the header, replacing the typographic wordmark.

- Source file saved unaltered as `public/brand/logo-header-source.png` (584×239 PNG, SHA-256 `1c86c00fce8ab330d25b36793d29ad849f8890ed6c1fb2a6be3fe1c8a24df928`). It has an opaque near-white background, not transparency.
- A transparent derivative was produced by removing only the background (`public/brand/logo-transparent.png`, 484×169 after trimming padding). Artwork pixels, colours and proportions are untouched — no recolouring, redrawing or stretching.
- Placement: the mark is purple + turquoise, so placed directly on the purple header the purple half (“Integrity”, shield outline) disappears into the background (verified visually). The logo therefore sits in a sharp white panel in the header (and matching panel in the footer brand block), preserving the mark exactly as supplied.
- The official logo now appears in the main site header and footer, and as a small chip beside the experience name in each service sub-header (Design, Development, Translation), so the mark is present in every page header.
