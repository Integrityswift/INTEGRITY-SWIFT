/**
 * Reference portfolios — real work by OTHER studios, listed for study.
 *
 * Added at the founder's request (Sprint 9): ten design-led and ten
 * development-led portfolios that set the standard Integrity Swift
 * measures itself against. Every entry is credited to its maker and
 * links to the live site. These are explicitly NOT Integrity Swift
 * projects — our own client work is published through the governed
 * portfolio (Supabase `projects`, admin) as it is completed.
 *
 * Selection verified against public sources (Awwwards coverage and
 * studio analyses, December 2026): premastlab.com award-winners list,
 * dardo.studio agency-site analysis, hontran.dev juror review,
 * saasfactor.co agency roundup, dribbble.com award-winning agencies,
 * webdesignerwall.com interactive-sites survey, creativize.net and
 * qodeinteractive.com portfolio roundups, basement.studio FAQ.
 */

export interface ReferencePortfolio {
  /** Site / studio name as presented. */
  title: string;
  /** Studio or person credited, with base location where sourced. */
  creator: string;
  /** Live URL of the portfolio site. */
  url: string;
  /** Primary focus / stack, only where a source states it. */
  focus: string;
  /** One factual line on what to study in this example. */
  note: string;
}

export const DESIGN_REFERENCE_PORTFOLIOS: ReferencePortfolio[] = [
  {
    title: "Locomotive",
    creator: "Locomotive · Montreal",
    url: "https://locomotive.ca",
    focus: "Digital-first design agency",
    note: "The logo is the hero: one huge drawn mark, the studio name and three tags for what the team does.",
  },
  {
    title: "Obys",
    creator: "Obys · Ukraine / EU",
    url: "https://obys.agency",
    focus: "Concept-driven design studio",
    note: "Homepage as a project index — a film strip down the middle of a white page, work titles tagged by sector and discipline.",
  },
  {
    title: "Cuberto",
    creator: "Cuberto",
    url: "https://cuberto.com",
    focus: "Design & development · illustration & 3D",
    note: "Bold visual design with strong illustration and 3D capabilities, built for SaaS and fintech brands.",
  },
  {
    title: "Hello Monday",
    creator: "Hello Monday / DEPT · Copenhagen & New York",
    url: "https://hellomonday.com",
    focus: "Design studio",
    note: "Hand-drawn characters and one word that keeps changing as it cycles through their services.",
  },
  {
    title: "AQuest",
    creator: "AQuest · Verona, Italy",
    url: "https://aquest.it",
    focus: "Digital design studio",
    note: "A plain promise set in very large type, with a ribbon of moving words running underneath.",
  },
  {
    title: "Immersive Garden",
    creator: "Immersive Garden · Paris",
    url: "https://immersive-g.com",
    focus: "Interactive experiences studio",
    note: "A quiet first screen — one line, “Innovative digital experiences studio” — then straight into the work.",
  },
  {
    title: "Studio Miko",
    creator: "Studio Miko · United Kingdom",
    url: "https://www.studiomiko.co.uk",
    focus: "Strategy, identity, web, motion & copy",
    note: "Full-service creative studio running discover, design and deliver as one process.",
  },
  {
    title: "Surd",
    creator: "Surd Studio · Jakarta",
    url: "https://surd.studio",
    focus: "Web & product design · Framer",
    note: "Micro-interactions and smooth transitions throughout; sites built and shipped in Framer.",
  },
  {
    title: "Nika Agency",
    creator: "Nika · San Jose, CA",
    url: "https://nika.agency",
    focus: "Web design · WordPress",
    note: "Boutique senior team doing web design and WordPress for nonprofits and B2B technology companies.",
  },
  {
    title: "Resn",
    creator: "Resn · New Zealand",
    url: "https://resn.co.nz",
    focus: "Interactive experiences",
    note: "Playful, character-driven craft: a dark stage, one glass object turning in 3D, and “Est. 2004”.",
  },
];

export const DEVELOPMENT_REFERENCE_PORTFOLIOS: ReferencePortfolio[] = [
  {
    title: "basement.studio",
    creator: "basement.studio · Mar del Plata, Argentina",
    url: "https://basement.studio",
    focus: "Next.js · WebGL · GSAP",
    note: "High-performance interactive websites plus playable in-browser experiments — performance treated as part of the design.",
  },
  {
    title: "Active Theory",
    creator: "Active Theory · Los Angeles",
    url: "https://activetheory.net",
    focus: "Real-time WebGL experiences",
    note: "The site is a 3D world you move through, built like the client work it sells — show, don't tell.",
  },
  {
    title: "Lusion",
    creator: "Lusion",
    url: "https://lusion.co",
    focus: "3D & interactive WebGL studio",
    note: "Research-grade shaders and particles, with the 3D scene kept inside a framed card so text stays readable.",
  },
  {
    title: "Bruno Simon",
    creator: "Bruno Simon · Paris",
    url: "https://bruno-simon.com",
    focus: "Creative development · Three.js",
    note: "A playable 3D portfolio world: you drive a car through a landscape to discover his projects.",
  },
  {
    title: "Aristide Benoist",
    creator: "Aristide Benoist",
    url: "https://aristidebenoist.com",
    focus: "Creative development · motion & interaction",
    note: "Kinetic typography and a scrolling ribbon of projects on a restrained black-and-white palette.",
  },
  {
    title: "Darkroom",
    creator: "Darkroom",
    url: "https://darkroom.engineering",
    focus: "Engineering-led studio",
    note: "Proves craft in public: open-source tools and labs published alongside client work.",
  },
  {
    title: "Monks",
    creator: "Monks · Netherlands / worldwide",
    url: "https://monks.com",
    focus: "Digital production studio",
    note: "Video of the team at work behind one promise and one button — people first, services second.",
  },
  {
    title: "Merci-Michel",
    creator: "Merci-Michel · Paris",
    url: "https://merci-michel.com",
    focus: "Interactive & 3D experiences",
    note: "A small explorable 3D park: the homepage itself demonstrates the interactive product they sell.",
  },
  {
    title: "Unseen Studio",
    creator: "Unseen Studio",
    url: "https://unseen-studio.com",
    focus: "Brand, digital & motion",
    note: "Refined, type-led motion design with a sound-choice entry gate — restraint that reads as premium.",
  },
  {
    title: "Refokus",
    creator: "Refokus",
    url: "https://refokus.com",
    focus: "Webflow design & development",
    note: "High-end visual storytelling paired with conversion strategy — a Webflow Agency of the Year, repeatedly.",
  },
];
