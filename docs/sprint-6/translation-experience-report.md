# Sprint 6 — Translation Experience Report

**Date:** 2026-12-30
**Status:** Implemented and verified locally (typecheck, lint, production build, HTTP smoke tests). Committed on branch `arena/a223bd12-integrity-swift`.
**Predecessor:** Sprint 5 — Website Development Experience (`b2e1992`), palette application (`e464508`).

## Scope delivered

Founder flow implemented at `/translation`: **Languages and Industries → Translation Solutions and Samples → Translation Enquiry**, with a distinct calm editorial identity (white/Ice surfaces, Integrity Purple lead, Midnight Navy text) inside the shared services shell with persistent “← Back to Integrity Swift”.

### Routes

| Route | Purpose |
| --- | --- |
| `/translation` | Translation Services overview |
| `/translation/language-pairs` | The six confirmed directions with notes |
| `/translation/samples` | Filtered samples gallery (honest empty state) |

All three are static; added to `app/sitemap.ts`. The Services overview now links into the experience (“Enter the Translation experience”) alongside the direct enquiry.

### Overview page (`/translation`)

- **Hero** — “Clear, careful translation between English, Japanese and Thai.” with the six confirmed directions as pills (Japanese ↔ English, Thai ↔ English, Japanese ↔ Thai), “Enquire about a translation” (→ `/contact?service=translation`) and “View samples” actions.
- **Languages & industries** (`#languages`) — three language notes (English, Japanese, Thai) in both directions; seven subject areas (Business communications, Websites & digital content, Personal documents, Education, Tourism & hospitality, Software & apps, Media & creative) framed as areas handled, not regulated specialisations.
- **Translation solutions** — Document & content translation; Website localisation; Business & professional documents; Personal documents; Software & app localisation; Media & creative translation; Rush & short-turnaround translation (scoping language — no turnaround promised).
- **Samples callout** — permission-only publishing stated plainly; confidential material never shown.
- **Workflow & FAQs** (`#workflow`) — five steps (Enquire & scope → Quotation & agreement → Translation → Review & QA → Delivery); four FAQs covering pairs, confidentiality, legal/medical honesty (“We do not present ourselves as regulated-domain specialists… discussed openly, or referred”), and pricing (“scoped and quoted per project — no invented rates or turnaround promises”).
- **Enquiry CTA** to `/contact?service=translation`.

### Language pairs page (`/translation/language-pairs`)

All six confirmed directions listed with per-direction notes. Honest notes: Japanese ↔ Thai offered directly (not via English); scope confirmed per project; confidentiality by default. CTAs to enquiry and samples.

### Samples page (`/translation/samples`)

Uses the shared `PortfolioFilters` with translation labels (Language pair / Subject area / Sample type) over the typed project contract — currently an honest “Samples coming soon” empty state: *“Permission-cleared translation samples will be published here — each one genuine, approved by the client…”* No sample, client or testimonial is fabricated.

### Data layer — `lib/data/translation.ts`

Typed constants: `LANGUAGE_PAIRS` (6 directions from the founder-confirmed register), `LANGUAGES` (3, with honest notes), `SUBJECT_AREAS` (7), `TRANSLATION_SOLUTIONS` (7), `SAMPLE_SUBJECTS`, `SAMPLE_TYPES`. File header records the constraint: only English/Japanese/Thai pairs; no regulated-specialist (legal/medical) competence claimed.

### Component reuse

`PortfolioFilters` gained optional label props (`platformLabel`, `industryLabel`, `typeLabel`, `solutionLabel`) defaulting to the design/development wording, so the design and development experiences render unchanged while translation reuses the same accessible filter behaviour with its own vocabulary.

## Content integrity

- Only the six founder-confirmed directions appear anywhere (hero pills, pair page, sample filters). No other languages are offered or implied.
- No translations are invented: no sample text, no “translated by”, no testimonials, no rates, no turnaround times.
- Samples are permission-only; confidential material is explicitly never shown.
- Legal/medical material is handled honestly via FAQ — discussed openly or referred, never claimed as a specialisation.
- Colours follow the founder’s palette decisions: Purple lead with Navy text on Ice/white; Swift Cyan `#00B2D6` used only as accent/decoration on light surfaces, accessible cyan-ink `#0065A6` for small text.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm run build` — pass; `/translation`, `/translation/language-pairs`, `/translation/samples` prerendered static.
- Live smoke tests (production server): all three routes HTTP 200 with correct titles; hero pairs, subject areas, permission-only and confidentiality statements present in HTML; `#languages` and `#workflow` anchors resolve; Services overview links to `/translation`; “medical translation” occurs only inside the honest FAQ, not as a claimed competence.

## Outstanding (unchanged)

- Approved official domain — still outstanding; URLs remain `http://localhost:3000` (`NEXT_PUBLIC_SITE_URL`). Do not treat any diagram label as approved.
- Vercel deployment blocked until the Vercel GitHub App is authorised for `Integrityswift/INTEGRITY-SWIFT`.
- Genuine translation samples with client permission; verified biography/experience; real portfolio projects; contact/social details; legal text.
- Legacy Supabase service-role key migration to `sb_secret_…` (Sprint 9/10).

## Next sprint (proposed, pending founder “proceed”)

**Sprint 7 — Insights / knowledge experience + portfolio completion pass**, or founder-directed alternative. Translation samples can be dropped into the typed contract at `/translation/samples` whenever permission-cleared material is supplied — no code change required beyond the data.
