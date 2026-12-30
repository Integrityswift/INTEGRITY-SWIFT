# Sprint 7 — Insights Experience + Portfolio Completion Report

**Date:** 2026-12-30
**Status:** Implemented and verified locally (typecheck, lint, production build, HTTP smoke tests). Committed on branch `arena/a223bd12-integrity-swift` (updates PR #1).
**Authorised by:** founder “proceed” (following Sprint 6 proposal).

## Scope delivered

### 1. Insights experience (`/insights`)

Transformed the placeholder page into a structured, data-driven Insights section:

- **Category index** — three practice shelves (Design / Development / Translation) as numbered rows with honest descriptions and the topics each will cover (platform choice & redesigns; integrations, performance & migrations; EN↔JA↔TH localisation & QA). Categories with no published articles are labelled **“In preparation”**; counts appear automatically once articles exist.
- **Articles index** — server-rendered from `lib/data/insights.ts` (`ARTICLES`). Currently empty, so the page shows the honest *“First articles coming soon”* empty state. The moment the founder adds entries, cards appear here with category tags and links — no code change needed.
- **Article template** (`/insights/[slug]`) — complete data-driven article page: breadcrumbs, category/tag pills, title, standfirst, byline (founder), conditional publish date + computed reading time, optional hero image, body paragraphs, related articles in the same category, service-aware enquiry CTA, and Article JSON-LD (author/publisher/authorship dates rendered only from real data fields). Static params + `dynamicParams = false`: unknown slugs 404 cleanly until articles exist.

### 2. Portfolio completion pass

- **Case-study template** (`/work/[slug]`) — completes the contract that `ProjectCard` already links to. Renders, only when genuine data supplies them: overview paragraphs, challenge / approach / outcome sections, hero image, solution/platform/industry tags, a details panel (service, platforms, industry, type, year, live site) and CreativeWork JSON-LD. Verified-outcome copy is an optional field that stays absent until evidenced — never invented.
- **Data layer** (`lib/data/projects.ts`) — additive optional fields (`description`, `challenge`, `approach`, `outcome`, `year`, `liveUrl`) plus `getAllProjects()` / `getProjectBySlug()`. The portfolio remains honestly empty (typed contract only) until real, founder-approved projects are entered (Supabase admin in Sprint 9).
- The main-website **Portfolio page** (`/portfolio`, added by founder direction before this sprint) already provides the central landing with governance notes and browse-by-service rows into `/design/work`, `/development/work`, `/translation/samples`.

### 3. Wiring

- Sitemap: article routes are mapped from `ARTICLES` (none today); `/insights` and `/portfolio` included.
- No fabricated content anywhere: no articles, metrics, testimonials or projects were invented to fill templates.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm run build` — pass (SSG; no article/project routes generated while data is empty, by design).
- Smoke tests on the production build: `/insights` 200 (category rows + “In preparation” + empty state present); `/insights/unknown-slug` 404; `/work/unknown-project` 404; `/work` → 307 → `/portfolio`; `/portfolio`, `/design`, `/development`, `/translation` 200.

## Outstanding (unchanged)

- Approved official domain — still outstanding (`http://localhost:3000` locally).
- Vercel deployment — blocked until the Vercel GitHub App is authorised for `Integrityswift/INTEGRITY-SWIFT`.
- Real content to populate the new systems: founder articles for Insights; real projects (with permission) for the portfolio; biography, contact/legal details; translation samples.
- Legacy Supabase service-role key migration to `sb_secret_…` (Sprint 9/10).

## Next sprint (proposed, pending founder “proceed”)

**Sprint 8 — Admin foundation**: authenticated admin area (sign-in, protected routes) wired to the Supabase `projects`/`articles` tables so portfolio entries and Insights articles can be managed without code changes — including the content-governance workflow from the Service Catalogue §04 (reviews pending until verified).
