# Sprint 2 — Brand & Design System Report

**Date:** 2026-12-30 · **Branch:** `arena/a223bd12-integrity-swift`

## Completed work

- **Official brand assets imported** from Google Drive into `public/brand/`, byte-for-byte unaltered:
  - `logo.webp` — official Integrity Swift shield-and-wing logo lockup (700×500)
  - `founder-portrait.webp` — founder portrait (896×1120)
  - Both visually inspected and verified serving over HTTP 200 with correct sizes.
- **Design tokens finalised** in `app/globals.css` (Tailwind v4 theme): official palette
  (`#5916BB`, `#0082D6`, `#00D5E6`, `#0A1128`, `#8A64FF`, `#F8FAFC`), accessible
  cyan-ink `#0065A6` for small text, Manrope display / Inter body (self-hosted),
  `:focus-visible` rings, `::selection`, and full `prefers-reduced-motion` support.
- **Site shell:** `MainHeader` (sticky, blurred light surface, skip-to-content link,
  responsive mobile menu with `aria-expanded`) and `MainFooter` (Midnight Navy,
  WCAG-safe white/teal text) in a new `app/(main)/` route group — future admin
  routes will use their own shell.
- **Shared UI primitives** in `components/ui/`: `Button` (purple/outline/teal,
  44px targets), `Container`, `SectionHeading`, `MediaFrame` (hairline frame,
  `next/image`, descriptive alt text), `StatusPill`, `EmptyState` (honest
  placeholders), plus `Breadcrumbs` and a `Logo` component that preserves the
  official artwork at native proportions.
- **Foundation homepage rebuilt** on the design system: hero with the official
  logo, the three services, founder section with the real portrait (no invented
  biography), and the founder-confirmed translation pairs
  (Japanese ↔ English, Thai ↔ English, Japanese ↔ Thai, both directions).
  Contact section uses an honest `EmptyState` until Sprint 3.

## Bug found & fixed during Sprint 2

Moving `/` into the `(main)` route group left stale generated route types
referencing the deleted `app/page.tsx`, failing `tsc`. A production build
regenerated the types; typecheck then passed clean.

## Test results (executed)

| Check | Result |
| --- | --- |
| `npm run typecheck` (strict + `noUncheckedIndexedAccess`) | ✅ Pass after regenerating route types |
| `npm run lint` | ✅ Pass (no findings) |
| `npm run build` | ✅ Pass — `/` static |
| Production server smoke test + asset checks | ✅ HTTP 200; logo/portrait assets serve at exact byte sizes; hero, founder name, all six language pairs and skip link present in HTML |

## Outstanding tasks

- **Transparent logo variant:** the supplied logo file has a white background and
  thin border, so it is presented at large size in a media frame and the header
  uses a typographic wordmark. Founder to supply a transparent-background
  PNG/SVG (same artwork, native proportions) if a compact header logo is wanted.
- Sprint 3 routes (`/about`, `/experience`, `/services`, `/work`, `/insights`,
  `/contact`, enquiry form) — nav currently anchors to homepage sections.
- Supabase Storage buckets/media library land in Sprint 7; brand assets are
  served from `public/brand/` until then.
- Vercel ↔ GitHub connection still pending founder authorization (from Sprint 1).

## Items needing founder approval

1. Approve Sprint 2 design system to proceed to **Sprint 3 — Main Website**.
2. Confirm the logo/portrait files now in `public/brand/` are the final approved versions.
3. Supply any additional founder details for `/about` (bio, experience, skills) when ready — nothing will be invented meanwhile.
