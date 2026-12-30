# Founder-Confirmed Content Register

This register records content facts explicitly supplied by the founder. Items listed here may be used in the website copy/data model. Anything not listed here must remain a clearly labelled placeholder until the founder confirms it.

## Translation language pairs

**Source:** founder-supplied image received 2026-12-30 (`language-pairs-source.png`).

| Source language | Target language | Display form |
| --- | --- | --- |
| Japanese | English | Japanese → English |
| English | Japanese | English → Japanese |
| Thai | English | Thai → English |
| English | Thai | English → Thai |
| Japanese | Thai | Japanese → Thai |
| Thai | Japanese | Thai → Japanese |

**Languages covered:** English, Japanese, Thai.

**Scope note:** These are the only language pairs authorised for the translation experience until the founder confirms additional pairs. The image confirms directions/pairs only; it does not by itself confirm subject-area specialisms, regulated-document competence, certifications, or which translation solutions are activated.

## Site flow (founder-supplied structure)

Source: founder-supplied flow diagram received 2026-12-30. (The diagram’s domain label was **not approved** and has been removed from all project records and configuration at the founder’s request; the official domain remains outstanding — see Sprint 0 approvals item 5.)

- **Services** branches into three experiences:
  - **Website Design** → Platforms and Industries → Design Portfolio and Enquiry
  - **Website Development** → Platforms and Development Solutions → CRM and Integrations → Development Projects and Enquiry
  - **Translation Services** → Languages and Industries → Translation Solutions and Samples → Translation Enquiry
- Every experience flows back via **Return to Main Website** (implemented as the persistent “← Back to Integrity Swift” link).
- **Main Homepage** leads to **About Me**, **My Experience** and **Contact**.

Implementation status: main site + Design experience built to this flow (Sprints 3–4). Development (Sprint 5) will include the distinct **CRM and Integrations** section; Translation (Sprint 6) will include **Languages and Industries** and **Translation Solutions and Samples**.

## Colour palette (founder board supplied 2026-12-30)

Source board saved as `color-palette-source.png` (Integrity Swift Brand Identity System — 02. Color Palette, guide v1.0).

| Colour | HEX (board) | Role | Meaning |
| --- | --- | --- | --- |
| Integrity Purple | `#5916BB` | Primary Core | Brand Identity, Trust & Authority |
| Swift Cyan | `#00B2D6` ✅ | Primary Accent | Velocity, Agility & Innovation |
| Electric Teal | `#00D5E6` | Energy Accent | Precision & Progress |
| Midnight Navy | `#0A1128` | Foundation Base | Security, Depth & Stability |
| Active Violet | `#8A64FF` | Secondary Expression | Creativity & Dynamic Balance |
| Pure Ice | `#F8FAFC` | Neutral Surface | Negative Space, Clarity & Contrast |

Usage ratios on the board: **40%** Midnight Navy foundation · **30%** Integrity Purple core identity · **20%** Swift Cyan & Teal expression · **10%** Pure Ice neutral.

✅ **Decisions recorded 2026-12-30:** (1) Swift Cyan **`#00B2D6`** is the official value (replaces master-prompt `#0082D6`); site token updated. (2) Rebalance toward board usage ratios — Navy foundation, Purple core, Cyan/Teal expression, Ice neutral — applied to header/hero/footer surfaces. Small text on light surfaces uses the accessible ink derivative `#0065A6`.

🔁 **Superseded later the same day (2026-12-30):** founder directed "use purple and turquoise blue the most and avoid all this ai layout that are generic". Purple + turquoise (Cyan/Teal) now lead the website design; Navy is ink/structure only; layouts rebuilt with sharp angular geometry, oversized index rows and colour-block sections instead of generic rounded card grids. Board ratios retained above as historical record only.

## Service catalogue (founder-supplied 2026-12-30)

Source: `service-catalogue-source.pdf` — "Integrity Swift | Creative Technology Studio — Professional Service Catalogue" (7 pages: design platforms, development services & benefits, translation directions & subject fields, recommended structure/governance). Adopted into the website the same day:

- **Design platforms:** Wix & Wix Studio primary; WordPress, Shopify, Squarespace, Webflow, GoDaddy featured (individual pages — Webflow added). The remaining 27 catalogue platforms are listed on `/design` as "The wider platform catalogue" with their typical use cases. Catalogue caveat retained in copy: capabilities depend on platform plans, integrations and project requirements; only platforms the studio can competently deliver are advertised.
- **Development services:** the catalogue's 29 named services now form the development solutions list (including frontend/backend, authentication, dashboards/portals, migration, accessibility, security hardening, analytics, multilingual and headless/API builds). Catalogue safeguard retained on the page: benefits depend on implementation, platform limits and providers; rankings, sales, security and performance outcomes are never guaranteed.
- **Translation:** six directions unchanged (already confirmed). Subject fields expanded to the catalogue's 28 fields, with its safeguard: healthcare/medical, legal/compliance, finance and medical-devices material only with qualified specialist translators and review. No specialist competence claimed beyond that.
- **Structure/governance (catalogue §04):** already implemented — three route-based experiences, one central portfolio database, reviews pending until verified, genuine evidence only.

## Contact details (confirmed 30 December 2026)

- Email: bolarinwatobiloba35@gmail.com
- Phone (Nigeria): +234 808 259 7481
- Phone (United Kingdom): +44 7865 764354
- WhatsApp: https://wa.link/yc3096 (official short link, founder-supplied 30 December 2026; QR shown on `/contact`; UK +44 line also has WhatsApp, via wa.me prefilled link)

Shown on `/contact` (direct-contact strip), the site footer (Contact column), the homepage contact band, and in the Organization JSON-LD. Single source: `lib/data/contact.ts`.

## Still awaiting founder confirmation

- Activated translation solutions (document, website localisation, business, marketing, product listings, proofreading, editing, content localisation)
- Translation subject areas and any restrictions
- Founder biography, experience, skills and certifications
- Real portfolio projects and verified outcomes
- Genuine testimonials and publication consent
- Social profiles and official domain (contact details confirmed 30 December 2026 — see above)
- Legal policy text
