# Sprint 1 — Project Foundation Report

**Date:** 2026-12-30 · **Branch:** `arena/a223bd12-integrity-swift` · **Commit:** `8f97fcd` (+ this report)

## Completed work

- **Next.js 16 (App Router) + React 19** scaffolded with strict TypeScript (`strict` + `noUncheckedIndexedAccess`), ESLint, and Tailwind CSS v4 (`@tailwindcss/turbopack`). Package renamed to `integrity-swift`; scripts: `dev`, `build`, `start`, `lint`, `typecheck`.
- **Dependencies installed:** `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `server-only`, `@fontsource-variable/manrope`, `@fontsource-variable/inter` (self-hosted fonts — no runtime Google Fonts requests, faster and privacy-friendly).
- **Design-token foundation** in `app/globals.css`: official palette as Tailwind v4 theme tokens (`brand-purple #5916BB`, `brand-cyan #0082D6`, `brand-teal #00D5E6`, `brand-navy #0A1128`, `brand-violet #8A64FF`, `brand-ice #F8FAFC`), plus accessible `--brand-cyan-ink #0065A6` for small text; Manrope display / Inter body; visible `:focus-visible` outlines; `prefers-reduced-motion` support.
- **Supabase wiring:** `lib/supabase/client.ts` (browser, publishable key), `lib/supabase/server.ts` (`@supabase/ssr` cookie client), `lib/supabase/admin.ts` (service-role, `server-only` guarded). Public env validated with Zod in `lib/env.ts` (invalid/missing vars produce a clear error naming variables only — never values). `types/database.ts` placeholder until generated types in Sprint 7.
- **Environment:** `.env.example` committed (names + public URL only); `.env.local` created locally and gitignored (verified with `git check-ignore`); no secret committed.
- **Supabase Auth hardened:** public signup **disabled**, redirect allow-list set to `http://localhost:3000/**`, JWT expiry 3600s, refresh-token rotation on. (Production `site_url` will be updated when the domain is confirmed.)
- **Vercel project created:** `integrity-swift` (`prj_HDtxGSx4v5dnXkGqwlYQKxhGcT5P`, Next.js preset) with env vars for production/preview/development: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` stored as a **sensitive** server-only variable.
- **Minimal foundation homepage:** honest, branded placeholder (studio name, founder name, three services, status note) — no fabricated content. Correct title/metadata, security headers (`nosniff`, referrer policy, permissions policy), Supabase image remote pattern.

## Bugs found & fixed during Sprint 1

1. `create-next-app` refused the uppercase directory name — scaffolded to a temp dir and copied in.
2. First production build failed: scaffold's Cache Components mode rejects `new Date()` at prerender. Removed `cacheComponents`/`partialPrefetching` — rendering stays classic ISR (`revalidate` + on-demand) per Sprint 0 architecture. Build then passed.
3. A parallel edit to `package.json` dropped the `typecheck` script — detected by verification run, re-applied, re-verified.

## Test results (executed)

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`, strict + noUncheckedIndexedAccess) | ✅ Pass (exit 0) |
| `npm run lint` (ESLint, next config) | ✅ Pass (no findings) |
| `npm run build` (Next 16 Turbopack) | ✅ Pass — `/` and `/_not-found` prerendered static |
| Production server smoke test (`next start` on 0.0.0.0:3000) | ✅ HTTP 200; correct `<title>` and hero content served |
| `.env.local` ignored by git | ✅ `git check-ignore` confirms; not in commit |
| Supabase Auth config re-read after update | ✅ `disable_signup: true`, allow-list applied |

Not yet executed (later sprints): unit/E2E tests, accessibility audit, RLS verification, Lighthouse.

## Outstanding tasks / blocked items

- **Vercel preview deployment — pending founder authorization (1 minute):** the Vercel project and env vars exist, but API/git deployment returned "repository can't be found" because the Vercel GitHub App is not yet authorized for `Integrityswift/INTEGRITY-SWIFT`. Founder action: open the Vercel project → Settings → Git → Connect Repository (or connect at vercel.com/new). After that, every push to the branch deploys a preview automatically. A files-upload deployment attempt was also rejected by a connector schema issue, so no deployment was forced.
- **Production domain still unknown** — `NEXT_PUBLIC_SITE_URL` and Supabase `site_url` remain `http://localhost:3000`; update both at domain confirmation (before Sprint 10 launch).
- **Legacy service-role key in use** as the Vercel sensitive var; migrate to the new `sb_secret_…` key and delete legacy keys in Sprint 9/10 hardening.
- Google Drive brand assets (official logo, founder portrait) import is **Sprint 2**, per founder selection.
- Founder content items from Sprint 0 (bio, real projects, reviews, contact details, legal text, admin email) remain outstanding — placeholders stay honest until supplied. Confirmed translation language pairs were supplied after this sprint report and recorded in `docs/content/founder-confirmed-content.md`.

## Items needing founder approval

1. Approve Sprint 1 foundation (this report) to proceed to **Sprint 2 — Brand & Design System**.
2. Authorize Vercel ↔ GitHub connection for `integrity-swift` (dashboard step above).
3. Confirm official logo + profile picture files in Drive are the approved final versions for Sprint 2 import.
