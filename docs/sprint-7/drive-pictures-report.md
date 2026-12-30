# Drive Pictures — Placement Report

**Task:** "In my Google Drive there are many pictures there — fix every picture
to the best place you can put them." (Founder instruction, after Sprint 7.)

## Source inventory

Google Drive folder **`INTEGRITY SWIFT`**
(`166ZGeRlXe7EdnGAmN5myTRA-RXZrmZjG`) contained 10 files:

| Drive file | Size | Status |
|---|---|---|
| `INTEGRITY SWIFT LOGO.webp` (700×500) | 45 KB | Already on the site (`public/brand/logo.webp` + transparent derivative) — unchanged |
| `PROFILE PICTURE.webp` (896×1120) | 110 KB | Already on the site (`public/brand/founder-portrait.webp`, homepage + About) — unchanged |
| `UK TRANSLATION.webp` (895×1120) | 224 KB | **New placement** (below) |
| `TRANSLATION.webp` (895×1120) | 240 KB | **New placement** (below) |
| `INTEGRITY 2.webp` (895×1120) | 205 KB | **New placement** (below) |
| `INTEGRITY 3.webp` (895×1120) | 204 KB | **New placement** (below) |
| `INTEGRITY 4.webp` (895×1120) | 210 KB | **New placement** (below) |
| `INTEGRITY 5.webp` (895×1120) | 211 KB | **New placement** (below) |
| `INTEGRITY 6.webp` (895×1120) | 208 KB | **New placement** (below) |
| `INTEGRITY 7.webp` (864×1152) | 205 KB | **New placement** (below) |

All eight new files are professional studio photographs of the founder,
downloaded unaltered and stored under `public/images/` (1.7 MB total).
Each was visually inspected before placement.

## Placement decisions

Every picture is placed where its subject genuinely belongs — no stock-photo
pretence, and captions describe only what is visible or the role the photo
illustrates (no invented locations, clients, projects or credentials).

| Photo (new path) | What it shows | Best place on the site |
|---|---|---|
| `design/desk-wireframes.webp` | Founder at a desk, website wireframes/layouts on dual screens | **Website Design hero** (`/design`), right column under "At a glance" — the design process in action |
| `development/desk-coding.webp` | Founder writing code at a laptop, layouts + code on screen | **Website Development hero** (`/development`), right column under the capability matrix |
| `translation/tokyo-station.webp` | Founder in a suit before a Tokyo landmark station building with Japanese signage | **Translation hero** (`/translation`), beside the headline — Japanese–English connection made visible (caption avoids claiming the location shot was taken in Tokyo; alt text describes only what's visible) |
| `translation/bridge-portrait.webp` | Founder outdoors by a river with a suspension bridge behind | **Translation languages section** (`/translation`), beside subject areas — "working across borders and languages" |
| `translation/reviewing-documents.webp` | Founder reviewing printed documents beside two screens of parallel text | **Translation workflow section** (`/translation`), beside the steps timeline — illustrates step 04, "Review & quality assurance" |
| `studio/office-standing.webp` | Founder standing and smiling in the office | **About page** (`/about`), second photograph below the official portrait — the studio setting behind the founder |
| `studio/founder-notebook.webp` | Founder seated at a desk with notebook and pen | **Experience page** (`/experience`), beside the introduction — methodical planning |
| `studio/client-discussion.webp` | Founder in discussion with a client, designs on screen | **Contact page** (`/contact`), beside the enquiry form — the conversation-first promise made visible |

## Implementation

- `lib/data/images.ts` — typed registry of the eight photographs (path, alt
  text, caption, dimensions). Alt text describes only visible content.
- `components/ui/SiteImage.tsx` — renders a registry entry through the
  existing `MediaFrame` (offset purple/turquoise block, caption below on the
  section background). Portrait photos use a 4:5 `object-cover` frame.
- Pages touched: `/design`, `/development`, `/translation` (hero, languages,
  workflow), `/about`, `/experience`, `/contact`. Layouts, copy and routes
  otherwise unchanged; the homepage (logo card + official portrait) is
  exactly as the founder approved it.

## Verification

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run build` — pass
- Production smoke tests (curl against the running build):
  - `/design` 200 with `desk-wireframes` ✓
  - `/development` 200 with `desk-coding` ✓
  - `/translation` 200 with `tokyo-station`, `bridge-portrait`,
    `reviewing-documents` ✓
  - `/about` 200 with `office-standing` ✓
  - `/experience` 200 with `founder-notebook` ✓
  - `/contact` 200 with `client-discussion` ✓
  - `/` 200 with `founder-portrait` (unchanged) ✓
  - Unknown platform slug still 404 ✓

## Notes / honesty guardrails

- No photo is captioned as a client, project, place visit or credential —
  they are presented as studio photography of the founder illustrating each
  service and the working relationship.
- If the founder would like any photograph moved, swapped or captioned
  differently, placements are single-line changes in
  `lib/data/images.ts` plus the `image="…"` key on each page.
