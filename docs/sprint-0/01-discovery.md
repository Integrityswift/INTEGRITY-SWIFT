# Sprint 0 — Discovery & Environment Audit

**Brand:** Integrity Swift — Creative Technology Studio
**Founder:** Oluwatobiloba Bolarinwa
**Guiding principle:** Built with Integrity. Designed for Progress.
**Date:** 2026-12-30
**Branch:** `arena/a223bd12-integrity-swift` (from `main` @ `d96f1db`)

---

## 1. Confirmation of the Integrity Swift concept

Integrity Swift is a **founder-led creative technology studio** offering three core services:

1. Website Design
2. Website Development
3. Translation Services

The website is **one primary domain and one unified technical platform** that presents the founder and studio at `/`, then branches into **three distinct, bookmarkable service experiences** (`/design/`, `/development/`, `/translation/`), each with its own navigation, homepage, content hierarchy, portfolio filtering, FAQs and enquiry experience — while sharing the same database, brand system and administration dashboard.

The studio must not be positioned as a generic AI agency, marketing agency or CRM automation company. It is architected to scale from founder-led to a larger team without a rebuild (RBAC, central content models, no hardcoded portfolio or testimonials).

---

## 2. Environment audit (executed, read-only)

### GitHub repository
| Item | Finding |
| --- | --- |
| Remote | `https://github.com/Integrityswift/INTEGRITY-SWIFT.git` |
| Default branch | `main` |
| Working branch | `arena/a223bd12-integrity-swift` |
| Commits | 1 (`d96f1db Initial commit`) |
| Files | `README.md` only (18 bytes: `# INTEGRITY-SWIFT`) |
| Existing codebase to preserve | **None.** No framework, config, assets or application code exist. |

### Supabase
| Item | Finding |
| --- | --- |
| Project | `Integrityswift's Project` (`rsqeajokpntnwpvttuxr`) |
| Region / DB | `eu-west-1`, PostgreSQL 17.12, `ACTIVE_HEALTHY` |
| Migrations | **0** |
| Application tables | **0** (only `extensions.pg_stat_statements`) |
| Storage buckets | **0** |
| Auth | Email enabled, public signup **enabled**, `site_url = http://localhost:3000`, JWT 3600s, MFA TOTP available |
| API keys | Publishable/anon keys exist; secret keys exist (must be injected as server-only env vars, never committed or displayed) |
| Existing data to preserve | **None.** Project is a clean slate. |

> **Security note (Sprint 1/9):** Before launch, set `disable_signup = true`, configure the production `site_url` and redirect allow-list, enable TOTP MFA for the founder account, and rotate legacy keys if unused.

### Vercel
| Item | Finding |
| --- | --- |
| Projects | **0** |
| Domains | None configured |
| Action required | Create/connect the Vercel project only after architecture approval (Sprint 1). |

### Google Drive — official brand assets located
Folder `INTEGRITY SWIFT` (`166ZGeRlXe7EdnGAmN5myTRA-RXZrmZjG`) contains 10 approved-looking source files:

| File | Purpose (provisional) |
| --- | --- |
| `INTEGRITY SWIFT LOGO.webp` | **Official logo reference** — must be preserved unaltered |
| `PROFILE PICTURE.webp` | **Founder portrait** |
| `TRANSLATION.webp`, `UK TRANSLATION.webp` | Translation-experience imagery (confirm meaning/permission) |
| `INTEGRITY 2.webp` … `INTEGRITY 7.webp` | Supporting brand/founder imagery (confirm meaning/permission) |

These will be imported losslessly into `public/brand/` and Supabase Storage in Sprint 2 — **no redesign, no AI substitutes, no invented portfolio imagery**. The founder must confirm which of the supporting images are approved for public display and what each depicts.

### Local toolchain
Node `v22.22.3`, npm `10.9.8`, Python `3.11.2`, GitHub CLI `2.23.0`. No `node_modules` or lockfile present.

---

## 3. Key discovery conclusions

1. **No destructive work is required** — the repository, Supabase project and Vercel account are all clean slates.
2. **Real brand assets already exist** in Drive, so Sprint 2 can use the true logo and founder photograph rather than placeholders or generated imagery.
3. **The Supabase project is already provisioned**; we can build migrations against it in a development branch or a local/staging schema and apply to production only after testing and approval.
4. **Content is the critical path.** Architecture, portfolio model and admin dashboard can be built now, but public launch depends on founder-supplied verified biography, real projects, genuine reviews, confirmed language pairs and legal/contact details. Until then, the site will render clearly labelled, non-fabricated placeholders and empty states — never invented facts.
