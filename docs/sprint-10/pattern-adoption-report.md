# Sprint 10 — Pattern adoption report

**Status: live on `main`** (follow-up PR)
**Date:** 30 December 2026
**Framing:** patterns only. Nothing from the reference portfolios' content,
client names, metrics, or claims was reused. All motion is CSS/JS-light,
progressively enhanced, respects `prefers-reduced-motion`, and is invisible
on touch devices.

## Patterns adopted

### 1. Rotating word in the homepage hero chip (Hello Monday / AQuest pattern)
The translation chip formerly read static `EN · JA · TH`. It now cycles the
full language names **English → Japanese → Thai → (loop)** vertically.
- `app/(main)/page.tsx` — chip markup: `sr-only` text label ("English,
  Japanese, Thai —") for screen readers; visual rotator is `aria-hidden`.
- `app/globals.css` — `.word-rotator` / `.word-rotator-track` with a 9s
  `word-cycle` keyframe animation, easing between words, first word
  duplicated at the end so the loop is seamless (~2.7s per word).
- Reduced motion: the global Sprint 6 rule collapses the animation to
  instant; the first word ("English") remains — and the sr-only label
  still names all three languages, so no information is lost.
- Only the three founder-confirmed languages rotate; nothing new claimed.

### 2. Letter-roll hover on navigation links (Cuberto pattern)
Nav labels roll vertically by one line on hover/focus, revealing a duplicate
of the same label — a signature award-site micro-interaction.
- `components/layout/MainHeader.tsx` — all five primary links (About,
  Experience, Services, Portfolio, Insights), both the desktop inline row
  and the always-visible mobile scrollable row.
- `app/(services)/layout.tsx` — the three experience-switcher links
  (Website Design / Website Development / Translation Services).
- `app/globals.css` — `.roll-link` (fixed-height overflow window) /
  `.roll-inner` (0.35s cubic-bezier roll). The duplicate is `aria-hidden`;
  each link carries an `sr-only` label, so assistive tech hears the label
  once. Keyboard focus rolls too (`:focus-visible`).
- Reduced motion: the global rule makes the roll instant.

### 3. Diamond cursor follower (Cuberto / Immersive Garden pattern)
A small 12px diamond (brand-purple border, turquoise fill on interactive
elements, rotating 45°) trails the pointer with eased lag (rAF loop, 0.18
lerp), expanding to 1.9× over links, buttons, and form fields.
- `components/ui/CursorFollower.tsx` — client component mounted once in
  `app/layout.tsx`. The **native cursor is never hidden or replaced**
  (matches all 19 award sites probed in the reference research).
- Gating: only `(pointer: fine)` (mouse/trackpad), only when
  `prefers-reduced-motion: no-preference`, via `useSyncExternalStore` over
  `matchMedia` change listeners. Disabled entirely on `/admin`.
- Purely decorative: `aria-hidden`, `pointer-events: none`, fixed-position
  transform only (no layout thrash, no reflows). Absent from SSR HTML;
  appears after hydration when the gates pass.

## Verification
- `npm run typecheck`, `npm run lint`, `npm run build` — all pass.
- Preview smoke: `/` and `/design` 200; homepage contains the rotator words
  (English ×2 incl. loop duplicate, Japanese, Thai) + sr-only label; 20
  `roll-inner` spans (5 desktop + 5 mobile links × 2 lines); cursor follower
  absent from SSR HTML; `/design` switcher carries 6 `roll-inner` spans;
  `/admin` still guards 307 → `/admin/login`.

## What was deliberately NOT adopted
- No WebGL/3D worlds, video, preloader gates, or sound (page-weight and
  usability risk; mid-range phone performance comes first).
- No native-cursor hiding (accessibility + 19/19 reference norm keeps it).
- No reference content, metrics, client names, or claims — patterns only,
  per the founder's research-pause instruction.

## Still pending (unchanged from Sprint 9)
- Founder connects the Vercel GitHub App to
  `Integrityswift/INTEGRITY-SWIFT` so `main` can deploy to production.
- Founder creates the Supabase Auth admin user.
