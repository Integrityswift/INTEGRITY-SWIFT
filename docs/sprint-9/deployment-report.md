# Sprint 9 — Deployment Report

**Goal:** take the website live — merge PR #1, deploy on Vercel, verify
the enquiry flow and admin end-to-end on the live URL, and migrate the
legacy Supabase service-role key to the new `sb_secret_…` format.

## Completed this sprint

### ✅ PR #1 merged to `main`

- PR #1 (`arena/a223bd12-integrity-swift` → `main`) was **MERGEABLE /
  CLEAN** with no required checks, and was merged on
  **2026-12-30 19:01 UTC** (merge commit `806bb69`).
- `main` now contains Sprints 1–8, the design revisions, the Drive
  picture placements, and the admin foundation.

### ✅ Vercel project verified and configured

Project `integrity-swift` (`prj_HDtxGSx4v5dnXkGqwlYQKxhGcT5P`, framework
Next.js, region iad1) confirmed with all four env vars for production,
preview and development:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | project URL ✓ |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | publishable key ✓ |
| `SUPABASE_SERVICE_ROLE_KEY` | sensitive/secret ✓ (legacy key — see below) |
| `NEXT_PUBLIC_SITE_URL` | **updated this sprint** `http://localhost:3000` → `https://integrity-swift.vercel.app` |

The site URL is the interim Vercel domain because the **official domain
is still outstanding** (unapproved label erased earlier). When a domain
is approved, update this env var + Supabase Auth `site_url` (below) to
the real domain — no code changes needed.

### ✅ Supabase Auth redirects updated

`site_url`: `https://integrity-swift.vercel.app`
`uri_allow_list`: `http://localhost:3000/**` (kept) **+**
`https://integrity-swift.vercel.app/**`
(signup still disabled, JWT expiry 3600 s unchanged). Admin sign-in
will work from both local preview origins and the deployed origin.

## Blocked on one founder-only step: connecting GitHub to Vercel

Production deployment was attempted from both the feature branch and
`main` via the Vercel API. Vercel rejected both with:

> *"The provided GitHub repository can't be found."*

Cause: `INTEGRITY-SWIFT` is a **private** repository and the Vercel
project has **no Git repository connected** (no `link`, zero
deployments). Vercel can only fetch the code after the founder
authorises the **Vercel GitHub App** — an OAuth consent only the GitHub
account owner can grant; it cannot be done from the agent sandbox.

**To finish deployment (≈2 minutes):**

1. Open the Vercel dashboard → project **integrity-swift** →
   **Settings → Git → Connect Git Repository**.
2. Choose **GitHub**, install/authorise the Vercel GitHub App for
   `Integrityswift/INTEGRITY-SWIFT`, and connect it.
   (Equivalent path: vercel.com → **Add New → Project** → Import
   `Integrityswift/INTEGRITY-SWIFT` → select the existing
   **integrity-swift** project.)
3. Vercel immediately builds `main` → production at
   **https://integrity-swift.vercel.app** (~2–3 minutes).

> ⚠️ The project currently has Deployment Protection (`ssoProtection`)
> enabled. If the live link asks visitors to log in to Vercel, disable
> it: **Settings → Deployment Protection → Production: Off** (the
> public website has its own `/admin/login` for the studio area).

Then, to verify end-to-end (and create your admin login):

4. Supabase dashboard → **Authentication → Users → Add user** → your
   email + a strong password → tick **Auto Confirm User**.
5. Open the live site, submit a test enquiry on `/contact`, then sign
   in at `/admin/login` and confirm the enquiry appears in the inbox.
6. Tell the agent **"connected"** — live verification (pages, sitemap,
   enquiry API, admin) will be run against the production URL.

## Service-role key migration — attempted, deferred safely

The connector was used to create a new `sb_secret_…` service-role key
as the first step of migration, but the connector **redacts secret key
values** (creation and retrieval both return masked values), so the
full secret cannot be transferred into Vercel's env var from here. The
unused key created for the attempt was **deleted immediately** (no
orphan credentials left active).

Current state is safe and functional:

- Vercel's `SUPABASE_SERVICE_ROLE_KEY` still holds the working legacy
  key; nothing was changed. (A `sb_secret_…` key named "default" also
  exists in Supabase from Sprint 1, but its value was only shown at
  creation time and is not recorded anywhere we can retrieve.)

**To complete the migration in the dashboards:**

1. Supabase → **Settings → API Keys** → create a new **secret** key
   with the `service_role` template (copy the value when shown —
   it's shown only once).
2. Vercel → project **Settings → Environment Variables** → set
   `SUPABASE_SERVICE_ROLE_KEY` to the new `sb_secret_…` value.
3. Redeploy (push any commit to `main`, or **Deployments → ⋯ →
   Redeploy**), confirm enquiries/admin work, then delete the legacy
   `service_role` key in Supabase. The agent can do the deletion and
   live verification once the env swap is confirmed.

## Notes

- This Sprint 9 report is committed on the feature branch after the
  merge (the branch survived the merge and remains the working
  branch); land it on `main` with a tiny follow-up PR, or fold it into
  Sprint 10.
- Official domain remains **outstanding** — nothing in this sprint
  treats any domain other than the interim `*.vercel.app` deployment
  URL as approved.
- Once connected, every future push to `main` auto-deploys to
  production, and branch pushes get preview URLs automatically.

## Update — deployed live, 30 December 2026 (later)

Production deployment succeeded via the Vercel connector (`create_deployment`, git_source `main` @ `f118546`, PR #13 merge):

- Deployment `dpl_FbN9bcx612KFhy48Lmmt41n6kqRZ` — READY/PROMOTED (~47s build); aliases assigned including `https://integrity-swift.vercel.app`.
- Note: Vercel now sees the repository as **public** (`githubRepoVisibility: public`), which is what allowed the git-source deploy to succeed without a dashboard GitHub-App connection. Visibility is the founder's choice (flagged to founder).
- Verified live by fetching production pages: homepage (hero, services, founder section, contact band with email, both phones, both WhatsApp links), `/contact` (contact cards, studio photo, WhatsApp QR), `/portfolio` (featured "This website" card, client-work empty state, governance, browse) — all rendering with images.
- Still open: project `ssoProtection` is `all_except_custom_domains` (`public: false`). If public browsers hit a Vercel login wall, the founder disables Deployment Protection for Production (Settings → Deployment Protection) — not exposed by the connector. End-to-end enquiry POST on production remains to be verified.
