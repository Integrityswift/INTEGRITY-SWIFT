# Sprint 0 — Agile Backlog, Acceptance Gates & Founder Approvals

Methodology: **Agile**, one sprint at a time. At the end of each sprint: completed work, outstanding tasks, bugs, executed test results, items requiring founder approval, then wait before major scope changes or production deployment.

---

## Sprint backlog

### Sprint 0 — Discovery & Architecture *(this document — awaiting approval)*
- [x] Confirm concept, brand identity, colour system and service boundaries
- [x] Inspect GitHub repo, Supabase project, Vercel account and Google Drive assets
- [x] Confirm no existing code/data needs preservation
- [x] Produce sitemap, architecture, database schema, design tokens, backlog
- [x] Identify risks, dependencies and missing information
- [ ] **Founder approval gate:** approve architecture + confirm missing information before Sprint 1

### Sprint 1 — Project Foundation
- Initialise Next.js App Router + strict TypeScript + ESLint + Tailwind CSS
- Configure `.env.example`, `.gitignore`, `next.config.ts`, `tsconfig.json`, Vercel project & env vars (production secrets server-only)
- Harden Supabase auth config (disable signup, production `site_url`, redirect allow-list)
- Establish Supabase client utilities (`server`, `client`, `admin`) and generated DB types
- CI checks (`tsc --noEmit`, lint, build) + initial preview deployment on Vercel
- **Exit:** clean build, preview reachable, env vars validated, no secrets in repo

### Sprint 2 — Brand & Design System
- Import official logo & founder portrait from Google Drive into `public/brand/` + Supabase Storage
- Implement CSS design tokens, Manrope + Inter, buttons, containers, header/footer, responsive navigation, focus states, reduced motion
- Build shared primitives (`MediaFrame`, `Breadcrumbs`, `EmptyState`, `StatusPill`) and `next/image` configuration
- **Exit:** responsive visual foundation verified on mobile/tablet/desktop; logo proportions unchanged

### Sprint 3 — Main Website
- `/` homepage (all specified sections with honest placeholders where facts not yet supplied)
- `/about` (founder biography — placeholder slots where unverified), `/experience`, `/services`, `/contact`
- Validated enquiry form → `/api/enquiries` → `enquiries` table
- SEO metadata, canonicals, JSON-LD, `sitemap.ts`, `robots.ts`
- **Exit:** routing, form validation + DB persistence, metadata and mobile/desktop layouts tested

### Sprint 4 — Website Design Experience
- `/design` distinct homepage, platform overview, solutions, industries, process, FAQs, enquiry CTA
- `/design/work` portfolio grid with platform/industry/type filters
- `/design/platforms/[slug]` for the 6 platforms (only where unique approved copy exists)
- Persistent `← Back to Integrity Swift` navigation
- **Exit:** distinct visual identity, filters wired to DB, no fabricated work

### Sprint 5 — Website Development Experience
- `/development` distinct homepage, technical capabilities, solutions, integrations, process, FAQs, CTA
- `/development/work` filters (platform, solution, industry, project type)
- `/development/platforms/[slug]` for the 8 platforms (unique copy gated)
- **Exit:** distinct engineering-led identity, verified claims only, filters tested

### Sprint 6 — Translation Experience
- `/translation` distinct editorial homepage, language pairs (founder-confirmed only), subject areas, activated solutions, workflow, QA, FAQs, enquiry form
- `/translation/samples` (permission-gated samples, confidential data protected)
- **Exit:** visually independent from development experience, no invented language pairs or regulated-specialist claims

### Sprint 7 — Database & Central Portfolio Management
- Apply `0001_initial_schema.sql` (all tables, constraints, indexes, RLS, storage buckets) + `0002_seed_taxonomy.sql`
- Admin portfolio CRUD, relationship assignment, image upload, preview, publish/archive/delete
- Canonical `/work/[slug]` case study pages + dynamic filtering across all experiences
- Automated RLS verification (anon cannot read drafts/pending reviews/enquiries)
- **Exit:** create → edit → assign services/platforms/industry → publish → appears in all relevant views → revalidation verified

### Sprint 8 — Reviews & Enquiry Management
- `/reviews/submit` client submission (pending state, Zod, honeypot, rate limit)
- Admin review moderation (approve/reject/edit/archive), consent enforcement
- Admin enquiry inbox & status workflow; optional email notification if configured
- **Exit:** end-to-end submission + moderation test; no auto-published unverified reviews

### Sprint 9 — Private Administration Dashboard
- Supabase Auth login, `requireRole` server-side guard, `noindex`/`no-store`, founder seeded `superadmin`
- Full dashboard modules: overview, portfolio, reviews, services, platforms, industries, insights, enquiries, media, SEO settings, site settings, account
- Media library with validated uploads and previews
- **Exit:** RBAC & auth tests, all modules functional, no admin link in public nav

### Sprint 10 — Quality Assurance & Launch
- Functional, responsive (320px → 2560px), accessibility (keyboard, labels, contrast, screen reader basics), security, SEO and performance audits
- Automated unit + Playwright E2E tests on critical paths (navigation, forms, moderation, portfolio CRUD, uploads)
- Production deployment only after founder approval
- **Exit:** documented test results, zero critical/high issues, founder sign-off

---

## Missing information requiring founder approval

No facts have been invented. The following must be supplied or explicitly approved before the corresponding content goes live:

### Brand & assets
1. Confirm `INTEGRITY SWIFT LOGO.webp` is the final approved logo and may be used at native proportions (no redesign).
2. Confirm `PROFILE PICTURE.webp` is approved for public display with accurate alt text and caption.
3. Identify what `INTEGRITY 2–7.webp`, `TRANSLATION.webp` and `UK TRANSLATION.webp` depict, and which are approved for public use.
4. Confirm preferred contact email, phone (optional), business location/timezone, and social profile URLs.
5. ~~Supply the official domain name for canonical URLs, `site_url`, sitemap and Vercel domain setup.~~ **Confirmed 2026-12-30: `integritybybeing.com`** (see `docs/content/founder-confirmed-content.md`). Remaining: attach domain to Vercel/DNS at launch (Sprint 10).

### Founder biography & experience (`/about`, `/experience`)
6. Approved founder biography, founder story, working philosophy and values.
7. Verified professional background, roles, skills, platforms/technologies actually used, and any certifications (with issuing body/date). **Nothing fabricated.**
8. Additional approved professional photographs if desired.

### Services & claims
9. **Language pairs confirmed (2026-12-30):** Japanese → English, English → Japanese, Thai → English, English → Thai, Japanese → Thai, Thai → Japanese. See `docs/content/founder-confirmed-content.md`. Still confirm the exact list of **activated translation solutions** (document, website localisation, business, marketing, product listings, proofreading, editing, localisation) and any subject-area restrictions.
10. Confirm which **integrations/CRMs/payment/booking providers** have actually been implemented, so only supportable claims appear.
11. Confirm the industries in which genuine specialist expertise/evidence exists (others remain general capabilities or filter tags only).

### Portfolio, reviews & insights
12. Supply real portfolio projects: titles, descriptions, screenshots, platform/industry/type, role, deliverables, live URLs and **verified** outcomes only.
13. Supply genuine client testimonials with permission/consent status and optional rating, OR use the client submission form exclusively until real ones exist.
14. Confirm whether to publish blog/insights at launch and supply initial founder-approved articles (or leave the section with an honest empty state).

### Legal, operations & access
15. Privacy policy and terms of use text (or approve a clearly marked draft for legal review).
16. Founder's admin email address for seeding the `superadmin` account; provide MFA setup at handover.
17. Confirm whether email notifications for new enquiries are required and which SMTP/notification provider to configure.
18. Approve Vercel project creation and Supabase production migration application.

---

## Sprint 0 test / verification log

| Check | Method | Result |
| --- | --- | --- |
| Git branch & commit state | `git status`, `git log` | Pass — clean branch from `d96f1db`, README only |
| Runtime toolchain | `node -v`, `npm -v`, `gh --version` | Pass — Node 22.22.3 / npm 10.9.8 |
| Supabase schema state | `information_schema.tables`, `list_migrations`, `storage.buckets` | Pass — 0 app tables, 0 migrations, 0 buckets |
| Supabase auth config | `get_auth_config` | Reviewed — signup currently enabled; hardening flagged |
| Vercel projects | `list_projects` | Pass — 0 projects |
| Google Drive brand assets | `list_files` | Pass — official logo + portrait + 8 supporting images found |
| Palette contrast | WCAG relative luminance calculation | Pass — documented, cyan small-text caveat identified |

**Application code written in Sprint 0:** none. **Production resources created in Sprint 0:** none.
