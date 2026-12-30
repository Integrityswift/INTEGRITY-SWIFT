# Sprint 0 — Design-Token Specification

## 1. Official colour palette (locked — do not change without approval)

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Integrity Purple | `--brand-purple` | `#5916BB` | Primary brand elements, important buttons, selected navigation states, highlights |
| Swift Cyan | `--brand-cyan` | `#00B2D6` | Primary Accent — technical accents, highlights on Navy, decorative rules/borders (small text uses `--brand-cyan-ink`) |
| Electric Teal | `--brand-teal` | `#00D5E6` | Subtle highlights, selected status indicators (never body text on light surfaces) |
| Midnight Navy | `--brand-navy` | `#0A1128` | Dark sections, footer, navigation, interface surfaces, primary body text |
| Active Violet | `--brand-violet` | `#8A64FF` | Secondary highlights, tightly controlled gradients |
| Pure Ice | `--brand-ice` | `#F8FAFC` | Light backgrounds, clean content surfaces |

**Hierarchy:** Purple and Cyan dominate. Supporting colours are used with restraint and intent — never all six equally in one view. Gradients are rare and low-contrast (e.g. Purple → Violet only in a small brand accent), never section-wide.

### Founder palette board (supplied 2026-12-30, `docs/content/color-palette-source.png`)

| Colour | Board role | HEX | RGB | CMYK | Meaning |
| --- | --- | --- | --- | --- | --- |
| Integrity Purple | Primary Core | `#5916BB` | 89, 22, 184 | 76, 92, 0, 0 | Brand Identity, Trust & Authority |
| Swift Cyan | Primary Accent | `#00B2D6` ✅ | 0, 178, 214 | 78, 5, 12, 0 | Velocity, Agility & Innovation |
| Electric Teal | Energy Accent | `#00D5E6` | 0, 213, 230 | 64, 0, 15, 0 | Precision & Progress |
| Midnight Navy | Foundation Base | `#0A1128` | 10, 17, 40 | 92, 80, 48, 62 | Security, Depth & Stability |
| Active Violet | Secondary Expression | `#8A64FF` | 138, 100, 255 | 55, 62, 0, 0 | Creativity & Dynamic Balance |
| Pure Ice | Neutral Surface | `#F8FAFC` | 248, 250, 252 | 2, 1, 0, 1 | Negative Space, Clarity & Contrast |

**Board usage ratios:** 40% Foundation (Deep Midnight Navy) · 30% Core Identity (Integrity Purple) · 20% Expression (Swift Cyan & Teal) · 10% Neutral (Clear Off-White).

> ✅ **Swift Cyan decision (founder, 2026-12-30):** the board value **`#00B2D6`** is official and replaces the master-prompt `#0082D6` in `--brand-cyan`. Contrast: 2.52:1 on white (decorative/accents on light; never small text) / **7.42:1 on Navy** (approved for text/accents on dark). Small text and links on light surfaces continue to use the accessible ink derivative `--brand-cyan-ink: #0065A6`, and focus outlines use the ink token to meet non-text contrast.
>
> ✅ **Usage-ratio decision (founder, 2026-12-30):** rebalance toward the board ratios — Midnight Navy as foundation (header, hero bands, footers, development identity), Integrity Purple core identity (30%), Swift Cyan & Teal expression (20%), Pure Ice neutral (10%). Applied from this decision forward; content sections retain Ice/white for readability.
>
> 🔁 **Superseding direction (founder, 2026-12-30):** "Use purple and turquoise blue the most, and avoid generic AI layouts." Integrity Purple and the turquoise family (Swift Cyan `#00B2D6` / Electric Teal `#00D5E6`) now **lead** every surface; Midnight Navy is demoted to ink/structure (text, hairlines, small accents) and Pure Ice/white remain breathers. The board ratios above are superseded for the website. Accessibility pairings: purple surfaces carry white/teal text; turquoise surfaces carry Navy text (Cyan-on-Navy 7.42:1; Teal-on-Navy 10.38:1); small turquoise-family text on light still uses `--brand-cyan-ink: #0065A6`. Layout language changed site-wide: sharp wing-cut geometry (no rounded cards), diagonal purple/turquoise stripe motif, oversized index numerals, full-width numbered rows and diamond-node timelines replace the repeated eyebrow + 3-column top-border card grids. See `docs/sprint-6/design-revision-report.md`.

## 2. Verified WCAG contrast guidance (measured)

| Foreground | vs `#FFFFFF` | vs `#F8FAFC` | vs `#0A1128` | Approved text use |
| --- | --- | --- | --- | --- |
| `#5916BB` Purple | **9.30:1** (AAA) | **8.89:1** (AAA) | 2.01:1 | Body & headings on light; not on Navy |
| `#00B2D6` Cyan (board, official) | 2.52:1 | 2.41:1 | **7.42:1** | Decorative accents/rules/borders on light; **text-safe on Navy only**; small text/links on light use `--brand-cyan-ink: #0065A6` (~5.7:1 on white) |
| `#00D5E6` Teal | 1.80:1 | 1.72:1 | **10.38:1** | Status dots, accents, large text on Navy only |
| `#0A1128` Navy | **18.69:1** | **17.86:1** | — | Primary body/heading text on light; background for inverse sections |
| `#8A64FF` Violet | 3.93:1 | 3.75:1 | 4.76:1 | Large decorative/secondary accents only |

All interactive controls must also meet 3:1 non-text contrast against adjacent colours and have visible `:focus-visible` rings. Semantic tokens (`--text-primary`, `--text-muted`, `--surface`, `--border`, `--accent`) map to these locked brand values so components never hardcode hex codes.

## 3. Typography

| Role | Family | Scale (desktop → mobile) | Weight / tracking |
| --- | --- | --- | --- |
| Display / H1 | Manrope | `clamp(2.5rem, 5vw, 4.75rem)` | 700–800, `-0.03em`, line-height 1.06 |
| Section / H2 | Manrope | `clamp(1.875rem, 3vw, 2.75rem)` | 700, `-0.02em`, line-height 1.15 |
| Subhead / H3 | Manrope | `1.25rem–1.5rem` | 700, `-0.01em` |
| Body | Inter | `1rem–1.0625rem` | 400, line-height 1.65, measure ≤ 68ch |
| UI labels / eyebrows | Inter Medium | `0.75rem–0.8125rem` | 500, `+0.08em`, uppercase where appropriate |
| Buttons | Inter SemiBold | `0.9375rem` | 600, min height 44px |

Only two typefaces. `font-display: swap`; no FOIT; no external font requests at runtime.

## 4. Spacing, surfaces & motion

- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 px; generous section padding (96–128px desktop, 64px mobile).
- **Grid:** 12-column editorial grid, max content width 1280px, intentional asymmetry (e.g. 5/7 and 7/5 splits) rather than uniform card grids.
- **Radii:** restrained — 4px for controls, 8px for panels, 12px max for media frames. Avoid excessive pill/rounded-card aesthetics.
- **Borders & lines:** hairline `1px` borders, rules and editorial dividers carry structure instead of shadows everywhere.
- **Glassmorphism:** permitted **only** on selected navigation, floating filter/info panels and modal overlays — `backdrop-filter: blur(12px)`, subtle translucent Ice/Navy fill, 1px low-opacity border, verified text contrast. Never section-wide.
- **Motion:** 150–240ms `ease-out` for hover/focus, subtle scroll-reveal only where meaningful; `@media (prefers-reduced-motion: reduce)` disables transforms/transitions entirely. No floating objects, parallax clutter or decorative blobs.

## 5. Experience-level visual direction (shared tokens, distinct composition)

| Experience | Dominant tokens | Composition character |
| --- | --- | --- |
| Main `/` | Purple + Cyan on Ice, Navy hero/footer | Editorial, founder-centred, strong typographic hierarchy, real portrait + real work |
| `/design` | Purple lead + Cyan accents, generous whitespace | Gallery-like, art-directed, large project imagery, asymmetric showcases |
| `/development` | Navy + Cyan lead, Purple highlights | Structured, precise, technical grid, clean code/interface evidence, clear capability matrix |
| `/translation` | Ice + Purple with Navy type, Cyan accents | Calm, editorial, document-and-language inspired, readable bi-lingual sample layouts |

## 6. Imagery rules
Official logo (`INTEGRITY SWIFT LOGO.webp`) used at locked aspect ratio, never recoloured or re-drawn. Founder portrait (`PROFILE PICTURE.webp`) used with consent and accurate alt text. All other imagery must be either founder-supplied approved photography or authentic project screenshots. **No AI-generated images as evidence of client work. No fake mockups, fake testimonials or fake results.**
