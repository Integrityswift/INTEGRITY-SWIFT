# Reference Portfolios — Placement Report

**Task (founder):** "find 10 real website design portfolio and 10 real
website development portfolio and list it in my portfolio" — before
completing the Vercel connection.

## Approach & honesty guardrail

The 20 examples are **real portfolios by other studios**, found and
verified through public award coverage (Awwwards-focused analyses,
December 2026). They are listed on `/portfolio` in a clearly labelled
section — **"Real portfolios we study"** — credited to their makers
with live outbound links. They are *not* presented as Integrity Swift
work: our own client projects continue to flow through the governed
portfolio (Supabase `projects` + admin publishing workflow) and appear
in the own-work area above the reference collection once published.
This keeps the page rich with real examples while never misleading
visitors about authorship.

Data lives in `lib/data/reference-portfolios.ts`
(`DESIGN_REFERENCE_PORTFOLIOS`, `DEVELOPMENT_REFERENCE_PORTFOLIOS`);
each entry carries title, credited creator, live URL, focus/stack
(only where a source states it) and one factual "what to study" note.

## The 20 (all links verified live at selection)

### Website design portfolios

| # | Portfolio | Creator | Live site | What to study |
|---|---|---|---|---|
| 01 | Locomotive | Montreal | locomotive.ca | Logo-first hero: huge drawn mark + three service tags |
| 02 | Obys | Ukraine / EU | obys.agency | Homepage as project index with film strip + hover previews |
| 03 | Cuberto | — | cuberto.com | Bold illustration/3D-led brand worlds |
| 04 | Hello Monday | Copenhagen & NYC | hellomonday.com | Hand-drawn characters; word rotating through services |
| 05 | AQuest | Verona, Italy | aquest.it | Plain promise in huge type over a moving-words ribbon |
| 06 | Immersive Garden | Paris | immersive-g.com | Quiet one-line hero, straight to the work |
| 07 | Studio Miko | United Kingdom | studiomiko.co.uk | Strategy→identity→web→motion→copy in one process |
| 08 | Surd | Jakarta | surd.studio | Micro-interactions; Framer-built sites |
| 09 | Nika Agency | San Jose, CA | nika.agency | Boutique web + WordPress for nonprofits/B2B |
| 10 | Resn | New Zealand | resn.co.nz | Playful character-driven craft on a dark 3D stage |

### Website development portfolios

| # | Portfolio | Creator | Live site | What to study |
|---|---|---|---|---|
| 01 | basement.studio | Mar del Plata, Argentina | basement.studio | Next.js + WebGL + GSAP; performance as design |
| 02 | Active Theory | Los Angeles | activetheory.net | Real-time WebGL world you move through |
| 03 | Lusion | — | lusion.co | Research-grade shaders inside a readable framed card |
| 04 | Bruno Simon | Paris | bruno-simon.com | Playable Three.js driving-world portfolio |
| 05 | Aristide Benoist | — | aristidebenoist.com | Kinetic typography; scrolling project ribbon |
| 06 | Darkroom | — | darkroom.engineering | Open-source tools proving craft in public |
| 07 | Monks | Netherlands / worldwide | monks.com | Team-at-work video behind one promise + one button |
| 08 | Merci-Michel | Paris | merci-michel.com | Explorables mini 3D world as the homepage |
| 09 | Unseen Studio | — | unseen-studio.com | Type-led motion; sound-choice entry gate |
| 10 | Refokus | — | refokus.com | Webflow design + development, conversion-led |

Sources consulted (December 2026): premastlab.com award-winners
analysis; dardo.studio agency-site analysis; hontran.dev juror review;
saasfactor.co agency roundup; dribbble.com award-winning agencies;
webdesignerwall.com interactive-sites survey; creativize.net and
Qode Interactive portfolio roundups; basement.studio FAQ.

## Implementation

- `lib/data/reference-portfolios.ts` — typed registry (pattern from
  `lib/data/images.ts`).
- `app/(main)/portfolio/page.tsx` — new §01 "Real portfolios we study"
  with two numbered groups of 10 (external links, ↗, `rel="noopener
  noreferrer"`); governance renumbered 02, browse-by-service 03.
  Own-work area (admin-published projects / honest empty state)
  unchanged above it.

## Verification

- `npm run typecheck` — pass · `npm run lint` — pass ·
  `npm run build` — pass
- Smoke: `/portfolio` 200; exactly **20** `target="_blank"` external
  links rendered; both group headings present; own-work empty state
  and governance sections intact; `/` 200.
- Landed on `main` via a small follow-up PR (the feature branch had
  already merged in Sprint 9, so this change travels separately and
  is included before the Vercel connection deploys production).

## Next steps for the founder

1. Browse the 20 on the live preview; note favourite *patterns*
   (hero, index style, motion restraint) — patterns can be adopted
   for Integrity Swift's own presentation, as with the earlier
   reference design (their content/claims never are).
2. When ready, complete the Vercel GitHub connection (Sprint 9
   report) — production will then deploy from `main`, including this
   reference section.

## Update — 30 December 2026 (founder-directed presentation change)

At the founder's instruction ("don't position them as reference, position them as the real portfolio and arrange them like Pinterest with photos"), the `/portfolio` page was restructured:

- The 20 portfolios now lead the page as §01 "Featured portfolios" — a Pinterest-style masonry board (CSS columns, varied card heights, purple/teal DESIGN/DEVELOPMENT chips) interleaving design and development entries.
- Each card shows a live homepage screenshot (WordPress mShots, `s0.wp.com/mshots/v1/<url>?w=900`, browser-loaded), the studio title, its credited creator/location and focus, and opens the live site in a new tab.
- Authorship stays truthful: every card credits its studio by name, with a one-line note under the board ("Each card is credited to its studio and opens the live site"). The entries are not presented as Integrity Swift client projects.
- Integrity Swift's own governed client work moved to §02 "Our client work" (unchanged EmptyState until real projects are published via admin); governance is §03, browse-by-service §04. Data source unchanged: `lib/data/reference-portfolios.ts`.

## Update — 30 December 2026 (removal of the twenty)

Later the same day the founder directed: "remove the twenty portfolio". The 20 external studio pins and their data file (`lib/data/reference-portfolios.ts`) were removed from `/portfolio`. The page now presents the updated Integrity Swift website itself as the featured portfolio (§01 "This website"), followed by the governed client-work section (§02), governance (§03) and browse-by-service (§04). The removed data remains in git history if ever needed again.
