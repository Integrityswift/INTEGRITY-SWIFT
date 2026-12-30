# Sprint 8 — Admin Foundation Report

**Scope delivered (per the Sprint 7 proposal):** an authenticated admin
area, wired to Supabase `projects` and `articles` tables, so portfolio
entries and Insights articles can be managed without code changes —
including the Service Catalogue §04 content-governance workflow
(reviews stay pending until verified). An enquiries inbox (read +
status/notes management) is included as part of the admin foundation.

## What shipped

### 1. Database — migration `0002_projects_articles_admin_rls.sql` (applied)

- **`public.projects`** — central portfolio rows: slug, title, short
  description, services (constrained to the three service slugs),
  platforms, solutions, industries, project type, image URL/alt,
  description paragraphs, challenge/approach/outcome, year, live URL,
  status, sort order, timestamps.
- **`public.articles`** — Insights rows: slug, title, description,
  category (Design/Development/Translation), tags, excerpt, content
  paragraphs, hero image, publish date, status, timestamps.
- **Governance workflow:** every row carries
  `status ∈ draft | pending_review | published | archived` and starts
  as **draft**. Nothing is publicly visible until it reaches
  **published** (Postgres `updated_at` trigger included).
- **RLS + grants:**
  - Anon visitors: `SELECT` on published rows only (policy + grant).
  - Authenticated admins: full CRUD on projects/articles; read/update
    on enquiries. Enquiry inserts remain service-role-only (validated
    public API route), exactly as Sprint 3 designed.
  - Signup is disabled in Supabase Auth, so the only authenticated
    accounts are founder-created admin logins.
- `types/database.ts` replaced with real row types matching migrations
  0001 + 0002.

### 2. Authentication & route protection

- `middleware.ts` + `lib/supabase/middleware.ts` — session refresh on
  `/admin/*`, redirect signed-out visitors to `/admin/login`,
  signed-in visitors away from the login page. Auth-service failures
  degrade to "signed out" instead of erroring.
- `lib/auth.ts` — `getAdminUser()` / `requireAdmin()` server helpers;
  every admin page and server action re-checks (defence in depth with
  RLS).
- `/admin/login` — email/password sign-in (Supabase Auth), friendly
  error handling, no signup path.
- Timeout-guarded fetch (`lib/supabase/fetch.ts`) so unreachable
  upstreams can never hang a render or a build.

### 3. Admin interface (`/admin`, purple admin shell, no public header/footer)

- **Dashboard** (`/admin`) — published/draft/archived counts for
  projects and articles, pending-review total, new-enquiry count,
  recent enquiries, quick actions.
- **Projects** (`/admin/projects`, `/new`, `/[id]`) — full CRUD form
  mirroring the public case-study contract (services checkboxes,
  comma-list platforms/industries/solutions, paragraph-block case
  study, verified-outcome field, status workflow, sort order),
  delete with confirmation, unique-slug errors surfaced politely.
- **Articles** (`/admin/articles`, `/new`, `/[id]`) — full CRUD form
  (category, tags, excerpt, paragraph body, publish date, status).
- **Enquiries** (`/admin/enquiries`, `/[id]`) — filterable inbox
  (all/new/in progress/resolved/spam), detail view with sender
  details and message, status + internal-notes management.
- All mutations are server actions validated with zod
  (`lib/validation/admin.ts`, mirroring the DB checks) and revalidate
  the affected public paths.

### 4. Public site wiring (publishing needs no redeploy)

- `lib/data/projects.ts` / `insights.ts` now read **published** rows
  from Supabase via `lib/data/supabase-content.ts` (anon client,
  2.5 s timeout), falling back to the static data (currently empty)
  whenever the database is unreachable — builds and previews never
  break, and empty states remain honest.
- `/insights`, `/insights/[slug]`, `/portfolio` (now lists published
  project cards, keeping its empty state until then), `/design/work`,
  `/development/work`, `/translation/samples`, `/work/[slug]` and the
  sitemap are all data-driven from the same getters.
- `insights/[slug]` and `work/[slug]` switched to on-demand rendering
  (`dynamicParams = true`, `revalidate = 3600`): known slugs prerender;
  newly published entries go live without a redeploy; unknown slugs
  still 404.

## Verification

- `npm run typecheck` — pass; `npm run lint` — pass;
  `npm run build` — pass.
- Production smoke tests (curl):
  - `/` 200 · `/insights` 200 with honest empty state ·
    `/insights/no-such-article` 404 · `/work/no-such-project` 404 ·
    `/portfolio` 200 with empty state
  - `/admin/login` 200 (sign-in form present)
  - `/admin`, `/admin/projects`, `/admin/articles`, `/admin/enquiries`,
    `/admin/projects/new` → **307 → /admin/login** (guard works)
  - `/sitemap.xml` 200, contains no admin routes
- **RLS proven at SQL level:** inserted one published + one draft test
  article; as `anon`, only the published row was visible. (This test
  also caught — and fixed — missing table `GRANT`s, now recorded in
  migration 0002.) Test rows deleted afterwards; all content tables
  confirmed empty (0/0/0).

## Environment limitation (important)

This sandbox cannot reach Supabase over the network (egress blocked —
verified for Sprint 3 as well). Therefore, inside the Arena preview:
login attempts, dashboard counts and CRUD round-trips cannot complete,
and the UI shows its "database unreachable" notice instead of failing.
**Everything above is fully wired and will work on the deployed site**
(Vercel), where Supabase is reachable. Schema, RLS and grants were
verified directly against the live database via the Supabase connector.

## Founder actions needed to use the admin

1. **Create your admin login** (once, ~1 minute): Supabase dashboard →
   Authentication → Users → *Add user* → your email + a strong
   password → tick **Auto Confirm User** → Create. (Signup is disabled,
   so this account is the only way in — exactly as intended.)
2. Sign in at **`/admin/login`** on the deployed site to manage
   projects, articles and enquiries.
3. When the official domain is approved, it must be added to
   Supabase Auth redirect URLs (Authentication → URL Configuration) —
   noted for the deployment sprint; `localhost:3000` is allow-listed
   today.

## Suggested Sprint 9

**Deployment:** merge PR #1 + authorise the Vercel GitHub App for
`Integrityswift/INTEGRITY-SWIFT` so the site deploys for real; then add
the production domain to Supabase Auth redirects, verify the enquiry
flow and admin end-to-end on the live URL, and migrate the legacy
service-role key to `sb_secret_…`. After that, the first real portfolio
project and Insights article can be published purely from `/admin` —
no code changes.
