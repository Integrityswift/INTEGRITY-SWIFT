# Sprint 0 — Proposed Sitemap & Route Architecture

One domain, one Next.js App Router application, four route groups. Clean, lowercase, hyphen-free slug URLs; trailing-slash policy set once in `next.config.ts` (default: no trailing slash, canonical enforced).

```
/                                 Main homepage
/about                            About Me — Oluwatobiloba Bolarinwa (single canonical bio)
/experience                       Professional experience, skills, technologies, selected work
/services                         Overview of the three services + links into experiences
/work                             Central portfolio index (all published projects)
/work/[slug]                      Canonical project case study (design, development OR translation)
/insights                         Articles / guides (paginated)
/insights/[slug]                  Article detail
/insights/category/[slug]         Category archive (only when category has published articles)
/insights/tag/[slug]              Tag archive (only when tag has published articles)
/contact                          General enquiry form (service pre-select via ?service=)
/reviews/submit                   Client-submitted review form (pending moderation)
/privacy                          Privacy policy (content pending founder approval)
/terms                            Terms of use (content pending founder approval)
```

## Design experience — `/design`
```
/design                           Design homepage (distinct visual presentation)
/design/work                      Design portfolio — filters: platform, industry, project type
/design/platforms/[slug]          wix, wix-studio, squarespace, wordpress, shopify, godaddy-builder
/design/industries/[slug]         ONLY created where genuine, differentiated content + evidence exist
```
On-page sections (not thin separate URLs): design capabilities, supported platforms overview, design solutions (business websites, landing pages, e-commerce, booking/appointment, portfolio, membership, courses, redesign, responsive), industries served, design process, FAQs, project enquiry CTA.

## Development experience — `/development`
```
/development                      Development homepage (technical, engineering-led presentation)
/development/work                 Development portfolio — filters: platform, solution, industry, project type
/development/platforms/[slug]     nextjs, react, wordpress, wix, wix-studio, shopify, squarespace, godaddy-builder
```
On-page sections: technical capabilities, supported platforms, development solutions (custom functionality, CMS, e-commerce, payments, booking, APIs, verified CRM integrations, forms/lead capture, email/notification, troubleshooting, maintenance, technical SEO, performance), integration capabilities, development process, FAQs, project enquiry CTA.

## Translation experience — `/translation`
```
/translation                      Translation homepage (distinct editorial / language-led presentation)
/translation/language-pairs       ONLY founder-confirmed language pairs
/translation/samples              Translation samples & case studies — filters: subject, language pair
```
On-page sections: introduction, supported language pairs, subject areas, translation solutions (activated only on founder confirmation), workflow, QA process, FAQs, translation enquiry form.

## Private administration — `/admin` (never in public navigation, `noindex`)
```
/admin/login                      Supabase Auth sign-in
/admin                            Overview (counts: published/draft projects, pending/approved reviews, new enquiries, published posts)
/admin/portfolio                  List, filter, publish, archive, delete
/admin/portfolio/new              Create project
/admin/portfolio/[id]             Edit project, relationships, media, SEO, preview
/admin/reviews                    Approve / reject / edit / archive reviews
/admin/insights                   Blog posts & categories/tags
/admin/enquiries                  Enquiry inbox & status workflow
/admin/services                   Service records (labels, copy blocks, active state)
/admin/platforms                  Platform records + differentiated page content
/admin/industries                 Industry records (filter taxonomy)
/admin/media                      Supabase Storage library + upload validation
/admin/seo                        Global SEO defaults & per-record overrides preview
/admin/settings                   Site settings, contact details, feature flags
/admin/account                    Profile, role, MFA instructions
```

## API route handlers — `/api`
```
POST /api/enquiries               Public contact/service enquiry submission
POST /api/reviews                 Public client review submission (always pending)
POST /api/admin/*                 Privileged mutations (session + role checked server-side)
POST /api/revalidate              Internal on-demand cache invalidation (admin-only)
```
Public form POSTs are validated with Zod, honeypot + timing checks, and DB-backed IP-hash rate limiting. Privileged mutations use `@supabase/ssr` session cookies verified on the server; service-role key stays server-only.

## URL & SEO governance rules
- **One canonical URL per project:** `/work/[slug]`. Service portfolio grids link to it with an optional `?from=design` context parameter for the back link; canonical tag and sitemap always point to `/work/[slug]`. This eliminates duplicate content across `/design`, `/development`, `/translation` and `/`.
- **No empty platform/industry pages:** a route is generated only when its database record has substantive, unique copy (and, for industry pages, real project evidence).
- **No duplicated About Me:** the founder biography exists only at `/about`; service pages link to it.
- **XML sitemap** (`app/sitemap.ts`) includes only published, indexable routes; `robots.ts` disallows `/admin` and `/api`.
