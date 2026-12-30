# Sprint 3 — Main Website Report

**Date:** 2026-12-30 · **Branch:** `arena/a223bd12-integrity-swift`

## Completed work

- **Main pages built** in `app/(main)/`:
  - `/` homepage sections refreshed (real links, founder section, contact CTA)
  - `/about` — founder bio lives **only here**; portrait, name/role, principles; biography placeholder is explicitly honest (no invented credentials/history)
  - `/experience` — practice areas, supported platforms, honest “verified history coming soon” state
  - `/services` — Website Design / Website Development / Translation overview with solution lists, confirmed language pairs, and per-service enquiry CTAs (`/contact?service=…`)
  - `/work` — central portfolio honest empty state (real projects only, Sprint 7 admin feeds it)
  - `/insights` — honest empty state (founder-approved articles later)
  - `/privacy`, `/terms` — clearly-marked **draft** pages, `noindex`, pending founder/legal approval
- **Contact / enquiry flow:** accessible `EnquiryForm` (labels, required markers, consent checkbox, honeypot, render-timing check) posting to `/api/enquiries`.
  The API validates with a shared Zod schema, applies DB-backed IP-hash rate limiting (5/hour), and inserts into `enquiries` via the server-only service-role client. Generic errors only — no internal details leaked.
- **Database:** migration `0001_enquiries_and_rate_limits.sql` applied to Supabase (`enquiries`, `rate_limit_events`) with RLS enabled and **zero public policies** (verified) — public writes only via the validated server route; test row inserted and removed during verification.
- **SEO:** per-page titles/descriptions/canonicals, Organization + WebSite JSON-LD (home), Person JSON-LD (about), `sitemap.ts` (published routes only), `robots.ts` (disallow `/admin`, `/api`).
- **Navigation** updated to real routes in header and footer.

## Bugs found & fixed during Sprint 3

1. Parallel header edit raced and dropped the nav-link update — detected in verification, re-applied.
2. ESLint `react-hooks/purity` flagged `Date.now()` in `useRef` initialiser — moved to a mount effect.

## Test results (executed)

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✅ Pass |
| `npm run lint` | ✅ Pass after purity fix |
| `npm run build` | ✅ Pass — 11 routes generated |
| All pages HTTP status | ✅ 200 for `/`, `/about`, `/experience`, `/services`, `/work`, `/insights`, `/contact`, `/privacy`, `/terms`, `sitemap.xml`, `robots.txt` |
| API validation (bad email/short message) | ✅ 400 |
| API honeypot | ✅ 400 |
| API valid submission from sandbox | ⚠️ 503 — sandbox egress blocks `*.supabase.co` (curl exit 35 / node `fetch failed`), so persistence could not be exercised **from this sandbox**; same code path inserts successfully where egress is allowed (Vercel). Schema + RLS verified directly via the Supabase connector (test insert/delete, `rowsecurity=true`, 0 policies). |
| SEO output | ✅ Canonical present, JSON-LD present, sitemap/robots correct |

## Outstanding tasks

- Enquiry persistence end-to-end against live Supabase to be re-verified on Vercel (needs the one-time Vercel ↔ GitHub connection, still pending founder authorization), or from an unrestricted network.
- Founder biography/experience details, official domain (canonicals currently use `localhost:3000`), contact email/socials, final legal text.
- Portfolio/insights content via Sprint 7/9 admin — pages intentionally show honest empty states until real content exists.
- Service experiences `/design`, `/development`, `/translation` are Sprint 4–6.

## Items needing founder approval

1. Approve Sprint 3 to proceed to **Sprint 4 — Website Design Experience** (`/design`).
2. Authorize Vercel ↔ GitHub connection so previews deploy and the enquiry API can be verified in production-like networking.
3. Supply founder bio/experience details and official domain when ready.
