# Sprint 0 — Technical Architecture

## 1. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js (App Router), React | Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess`) |
| Styling | Tailwind CSS + CSS custom-property design tokens | Central tokens in `app/globals.css` / `tokens/`; no per-component hex literals |
| Fonts | Manrope (headings), Inter (body & UI) | Loaded via `next/font/google`, self-hosted at build, `display: swap` |
| Database | PostgreSQL 17 on Supabase (`eu-west-1`) | SQL migrations in `supabase/migrations/` |
| Auth | Supabase Auth (email/password + TOTP MFA) | Public signup disabled before production |
| Storage | Supabase Storage | `public-media` (published assets) + `private-media` (admin/uncpublished/confidential) |
| Validation | Zod | Shared schemas for forms and admin mutations |
| Data access | `@supabase/ssr` + `@supabase/supabase-js` | Typed generated DB types (`Database`) |
| Images | `next/image` + `sharp` pre-upload optimisation | WebP/AVIF, explicit dimensions, descriptive alt text |
| Hosting | Vercel | CDN, ISR, on-demand revalidation |
| CI/QA | `tsc --noEmit`, ESLint, Vitest, Playwright (critical flows) | Run before every production deploy |

---

## 2. How the three service experiences share infrastructure yet stay distinct

**One application, one database, one admin, one domain — four route groups:**

```
app/
  (main)/                    → MainHeader + MainFooter + main-site typography rhythm
  (services)/
    layout.tsx               → Thin shared services shell (back link + service switcher, no duplicate nav chrome)
    design/                  → design/layout.tsx : design visual system, nav, accent tokens, CTA
    development/             → development/layout.tsx : engineering visual system, nav, accent tokens, CTA
    translation/             → translation/layout.tsx : editorial/language visual system, nav, accent tokens, CTA
  (admin)/admin/             → Authenticated dashboard shell (no public header/footer, noindex, no-store)
  api/                       → Route handlers
```

- **Shared data layer (`src/lib/data/`):** typed query functions (`getProjects({services, platform, industry, type, page})`, `getApprovedTestimonials({service})`, `getPublishedPosts()`, `getPlatformContent()`) used by all three experiences. Each service is simply a different filter + presentation configuration over the same central records.
- **Shared UI primitives (`src/components/`):** `PortfolioGrid`, `PortfolioFilters`, `ServiceEnquiryForm`, `TestimonialList`, `FaqAccordion`, `Breadcrumbs`, `MediaFrame`, `StatusPill`, `EmptyState`. Each experience composes them with its own layout and tone of voice — not tabs, not a shared cloned page.
- **Distinct presentation:** each service layout sets its own CSS theme scope (e.g. `--experience-accent`), navigation items, hero composition, section order, copy and CTA. `/translation` uses an editorial, document-like typographic rhythm rather than the technical grid of `/development`; `/design` leads with visual work and art direction.
- **Persistent navigation requirement:** `(services)/layout.tsx` renders a clearly visible `← Back to Integrity Swift` link on every page in all three experiences, plus a compact service switcher.
- **Shared backend:** enquiries from any service write to `enquiries` with `service_id` set; approved reviews tag `service_id`; projects link to services through `project_services`.

---

## 3. Central portfolio & review management architecture

### Portfolio — enter once, display everywhere
A single `projects` row carries all core fields; many-to-many join tables (`project_services`, `project_platforms`, `project_industries`) assign taxonomy. Public views are pure queries:

| View | Query predicate |
| --- | --- |
| Homepage "Selected work" | `status = 'published' AND is_featured = true`, limit 3–4 |
| `/work` | `status = 'published'`, paginated |
| `/design/work` | joins `project_services` where `service.slug = 'website-design'` (+ optional platform/industry/type filters) |
| `/development/work` | joins `project_services` where `service.slug = 'website-development'` (+ optional solution/industry/type filters) |
| `/translation/samples` | joins `project_services` where `service.slug = 'translation'` AND `is_sample = true` (permission-gated, redacted where needed) |
| `/experience` | projects linked to founder role / featured technical work |

Editing a project's service/platform/industry assignments in `/admin/portfolio/[id]` immediately updates every relevant view after revalidation. **No portfolio content is hardcoded in components.**

### Reviews — never auto-published
Two intake paths converge on one `testimonials` table with `status = 'pending'`:

1. **Admin-managed:** founder enters a genuine testimonial with `source = 'admin'`, consent status and optional rating; can publish directly only when `consent_status = 'granted'`.
2. **Client-submitted:** `/reviews/submit` writes `source = 'client'`, `status = 'pending'`, `consent_status` captured from the form. Admin must explicitly approve before `status = 'approved'`.

Display queries require `status = 'approved' AND consent_status = 'granted'`. Client email is private and never exposed publicly. Spam prevention: Zod validation, honeypot, minimum completion time, DB-backed IP-hash rate limiting, optional hCaptcha later.

---

## 4. Rendering, caching & performance

| Route type | Strategy |
| --- | --- |
| Static marketing copy (`/`, `/about`, `/services`, service homepages) | Static generation + ISR (`revalidate = 3600`) |
| Portfolio, case studies, insights, platform pages | ISR (`revalidate = 600`) + on-demand `revalidatePath`/`revalidateTag` from admin mutations |
| `/admin/*` | Dynamic, `no-store`, `noindex`, server-side session verification |
| API form handlers | Dynamic, `no-store`, rate limited |

Additional measures: indexed foreign keys and filter columns; server-side pagination (12 items/page); `next/image` responsive sizes + Supabase Storage transforms; `next/font` (no render-blocking external fonts); minimal client JS (server components by default, client components only for menus, filters, forms, admin); JSON-LD structured data; canonical URLs; Open Graph metadata.

Capacity note: infrastructure is designed to scale (Vercel CDN + Supabase connection pooling), not to promise unlimited traffic. Rate limits and query bounds protect the origin.

---

## 5. Security model

- **Least-privilege keys:** `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` client-side; `SUPABASE_SERVICE_ROLE_KEY` only in server-only modules, never imported into client components.
- **RLS enabled on every app table.** Public anon role can only SELECT published/approved records. Public form writes go through Next.js route handlers (service role after validation/rate limiting), so anon has no direct write grants on `enquiries` or `testimonials`.
- **Admin authorisation:** server-side `requireRole(['superadmin','editor'])` on every admin page and API handler; `user_roles` table + `SECURITY DEFINER` helper `is_admin()` to avoid recursive RLS; founder seeded as sole `superadmin`.
- **Auth hardening:** disable signup, enforce email verification + TOTP MFA for admin, secure cookie flags, short JWT expiry, `no-store` on admin responses.
- **Uploads:** allow-listed MIME types, max 8 MB images / 15 MB documents, magic-byte verification, filename sanitisation, server-side `sharp` re-encode (strips EXIF), private bucket for confidential/confidential client assets.
- **Forms:** server-side Zod validation, generic safe error messages, no sensitive data in logs, honeypot + rate limit.
- **Secrets:** `.env.local` gitignored; `.env.example` documents variable names only; Vercel encrypted env vars for deployment.

---

## 6. Proposed folder structure

```
integrity-swift/
├── app/
│   ├── globals.css                       # design tokens, base styles, reduced-motion
│   ├── layout.tsx                        # root html, fonts, default metadata
│   ├── sitemap.ts  |  robots.ts  |  not-found.tsx
│   ├── (main)/
│   │   ├── layout.tsx                    # MainHeader + MainFooter
│   │   ├── page.tsx                      # Homepage
│   │   ├── about/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── services/page.tsx
│   │   ├── work/page.tsx                 # central portfolio index
│   │   ├── work/[slug]/page.tsx          # canonical case study
│   │   ├── insights/page.tsx  | insights/[slug]/page.tsx
│   │   ├── insights/category/[slug]/page.tsx  | insights/tag/[slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── reviews/submit/page.tsx
│   │   └── privacy/page.tsx  | terms/page.tsx
│   ├── (services)/
│   │   ├── layout.tsx                    # "← Back to Integrity Swift" + service switcher
│   │   ├── design/{layout,page}.tsx  | design/work/page.tsx  | design/platforms/[slug]/page.tsx
│   │   ├── development/{layout,page}.tsx | development/work/page.tsx | development/platforms/[slug]/page.tsx
│   │   └── translation/{layout,page}.tsx | translation/language-pairs/page.tsx | translation/samples/page.tsx
│   ├── (admin)/admin/
│   │   ├── layout.tsx  |  login/page.tsx  |  page.tsx
│   │   ├── portfolio/{page,new/page,[id]/page}.tsx
│   │   ├── reviews/page.tsx  |  enquiries/page.tsx  |  insights/page.tsx
│   │   ├── services/page.tsx | platforms/page.tsx | industries/page.tsx
│   │   ├── media/page.tsx | seo/page.tsx | settings/page.tsx | account/page.tsx
│   │   └── _components/                  # admin tables, forms, uploader
│   └── api/
│       ├── enquiries/route.ts | reviews/route.ts
│       └── admin/.../route.ts
├── components/
│   ├── brand/{Logo,Wordmark}.tsx         # official logo asset, locked proportions
│   ├── layout/{MainHeader,MainFooter,ServiceNav,Breadcrumbs}.tsx
│   ├── sections/{Hero,SectionHeading,FaqAccordion,EmptyState}.tsx
│   ├── portfolio/{PortfolioGrid,PortfolioFilters,ProjectCard,CaseStudyBody}.tsx
│   ├── forms/{EnquiryForm,ReviewSubmissionForm,Field,FormFeedback}.tsx
│   ├── reviews/TestimonialList.tsx
│   └── ui/{Button,Container,MediaFrame,StatusPill}.tsx
├── lib/
│   ├── supabase/{server.ts,client.ts,admin.ts,middleware.ts}
│   ├── data/{projects.ts,testimonials.ts,enquiries.ts,insights.ts,taxonomy.ts,settings.ts}
│   ├── auth/{require-role.ts,permissions.ts}
│   ├── validation/{enquiry.ts,review.ts,project.ts,insight.ts,media.ts}
│   ├── security/{rate-limit.ts,spam.ts,upload.ts}
│   ├── seo/{metadata.ts,json-ld.ts}
│   └── utils/{cn.ts,slug.ts,dates.ts}
├── types/{database.ts,domain.ts}
├── supabase/migrations/0001_initial_schema.sql ...
├── public/brand/                          # official logo + approved photos (from Drive)
├── docs/sprint-0/                         # this planning pack
├── tests/{unit,e2e}/
├── .env.example  |  .gitignore  |  next.config.ts  |  tailwind.config.ts  |  tsconfig.json
└── README.md
```

---

## 7. Technical risks & dependencies

| Risk | Mitigation |
| --- | --- |
| Content vacuum (no verified bio, projects, reviews, language pairs yet) | Clearly labelled placeholders + empty states; never fabricate; launch gated on founder content |
| Supabase project currently has public signup enabled and `localhost` site_url | Harden auth config in Sprint 1/9 before exposing `/admin` |
| `#0082D6` contrast slightly below 4.5:1 on light backgrounds | Use as large-text/UI/accent colour only; body text uses Navy / Purple (see design tokens) |
| RLS misconfiguration exposing private enquiries or pending reviews | Automated RLS check queries in Sprint 7 & 10; service-role confined to server modules |
| Duplicate SEO content across service experiences | Single canonical `/work/[slug]`; platform/industry pages gated on unique content |
| Storage abuse / large uploads | Server-side validation, re-encoding, size caps, private bucket, rate limits |
| Vercel project & env vars not yet created | Create in Sprint 1 after approval; document every variable in `.env.example` |
| Founder account takeover | TOTP MFA, strong password, disabled public signup, role checks on every admin request |
