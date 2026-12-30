/**
 * Curated Integrity Swift imagery.
 *
 * Source: founder's Google Drive folder "INTEGRITY SWIFT" (uploaded by the
 * founder, 2026-12-30, as professional studio portraits of the founder).
 * Files are stored unaltered under public/images/.
 *
 * Placement notes:
 * - Each image is placed where its subject genuinely belongs (translation
 *   imagery on translation, design imagery on design, and so on).
 * - Captions describe only what is visibly present or the role the photo
 *   illustrates. Imagery is studio photography of the founder; captions do
 *   not claim locations, clients, projects or credentials.
 * - Portrait-orientation photos are displayed through MediaFrame with
 *   object-cover cropping into a 4:5 frame.
 */

export type SiteImage = {
  /** Public path under /public. */
  src: string;
  /** Accessibility text describing the photo. */
  alt: string;
  /** Optional on-page caption (shown below the image). */
  caption?: string;
  width: number;
  height: number;
};

export const IMAGES: Record<string, SiteImage> = {
  /** Founder at the desk, wireframes on screen — Website Design. */
  designDesk: {
    src: "/images/design/desk-wireframes.webp",
    alt: "Oluwatobiloba Bolarinwa sketching wireframes at a desk with a laptop and monitor showing web page layouts",
    caption: "Planning layouts and wireframes before a single page is built.",
    width: 895,
    height: 1120,
  },
  /** Founder writing code at the desk — Website Development. */
  developmentDesk: {
    src: "/images/development/desk-coding.webp",
    alt: "Oluwatobiloba Bolarinwa writing code at a laptop with a monitor showing layouts and code",
    caption: "Hand-built, working code — no bloated page builders in the way.",
    width: 895,
    height: 1120,
  },
  /** Founder in a suit outside a Tokyo landmark building — Translation. */
  translationTokyo: {
    src: "/images/translation/tokyo-station.webp",
    alt: "Oluwatobiloba Bolarinwa in a suit standing in front of a historic brick station building with Japanese signage",
    caption: "Japanese–English translation, grounded in the cultures it connects.",
    width: 895,
    height: 1120,
  },
  /** Founder outdoors by a river and bridge — Translation / global reach. */
  translationBridge: {
    src: "/images/translation/bridge-portrait.webp",
    alt: "Oluwatobiloba Bolarinwa in a bomber jacket standing by a railing with a large suspension bridge behind him",
    caption: "Working across borders and languages.",
    width: 895,
    height: 1120,
  },
  /** Founder reviewing printed documents — Translation quality review. */
  translationReview: {
    src: "/images/translation/reviewing-documents.webp",
    alt: "Oluwatobiloba Bolarinwa reviewing printed documents at a desk with two screens showing parallel text",
    caption: "Every translation is proofread line by line before delivery.",
    width: 895,
    height: 1120,
  },
  /** Founder standing in the office — About. */
  studioStanding: {
    src: "/images/studio/office-standing.webp",
    alt: "Oluwatobiloba Bolarinwa standing and smiling in the Integrity Swift office",
    caption: "In the studio — personally leading every engagement.",
    width: 895,
    height: 1120,
  },
  /** Founder seated with a notebook — Experience. */
  studioNotebook: {
    src: "/images/studio/founder-notebook.webp",
    alt: "Oluwatobiloba Bolarinwa seated at a desk holding a notebook and pen",
    caption: "Methodical planning behind every engagement.",
    width: 895,
    height: 1120,
  },
  /** Founder in discussion with a client — Contact / collaboration. */
  studioDiscussion: {
    src: "/images/studio/client-discussion.webp",
    alt: "Oluwatobiloba Bolarinwa talking through a website design with another man at a desk",
    caption: "A clear conversation first — scope, platforms and timelines agreed upfront.",
    width: 864,
    height: 1152,
  },
};

export type ImageKey = keyof typeof IMAGES;
