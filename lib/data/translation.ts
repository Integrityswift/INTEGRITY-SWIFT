/**
 * Translation experience taxonomy.
 * Language pairs are founder-confirmed (2026-12-30) — the ONLY directional
 * pairs advertised. Solutions/subject areas are presented as project types
 * to discuss, with scope confirmed per enquiry; no regulated-specialist
 * (legal/medical) competence is claimed. Subject fields follow the
 * founder's Service Catalogue (2026-12-30); regulated fields (healthcare,
 * legal, finance, medical devices) require qualified specialist
 * translators and review.
 */
export interface LanguageDirection {
  from: string;
  to: string;
  slug: string;
  label: string;
}

const DIRECTIONS: Array<[string, string]> = [
  ["Japanese", "English"],
  ["English", "Japanese"],
  ["Thai", "English"],
  ["English", "Thai"],
  ["Japanese", "Thai"],
  ["Thai", "Japanese"],
];

export const LANGUAGE_PAIRS: LanguageDirection[] = DIRECTIONS.map(([from, to]) => ({
  from,
  to,
  slug: `${from.toLowerCase()}-to-${to.toLowerCase()}`,
  label: `${from} → ${to}`,
}));

export const LANGUAGES = [
  {
    name: "English",
    note: "Translations into and out of English, in both directions with Japanese and Thai.",
  },
  {
    name: "Japanese",
    note: "Translations between Japanese and English, and directly between Japanese and Thai.",
  },
  {
    name: "Thai",
    note: "Translations between Thai and English, and directly between Thai and Japanese.",
  },
] as const;

export const SUBJECT_AREAS = [
  "Business and corporate",
  "Marketing and advertising",
  "E-commerce and retail",
  "Website and software localisation",
  "Technology and IT",
  "Education and academic",
  "General content",
  "Travel, tourism and hospitality",
  "Food and beverage",
  "Fashion, beauty and lifestyle",
  "Healthcare and medical",
  "Legal and compliance",
  "Finance, banking and insurance",
  "Engineering and manufacturing",
  "Science and research",
  "Human resources and recruitment",
  "Real estate and property",
  "Government and public sector",
  "Nonprofit and international development",
  "Environment and sustainability",
  "Automotive and transport",
  "Telecommunications",
  "Entertainment, media and publishing",
  "Sports and fitness",
  "Events and culture",
  "E-learning and training",
  "Customer service and support",
  "Medical devices and pharmaceuticals",
] as const;

export const TRANSLATION_SOLUTIONS = [
  {
    title: "Document translation",
    text: "Reports, letters, certificates presented as documents, and everyday business paperwork — translated accurately and formatted cleanly.",
  },
  {
    title: "Website localisation",
    text: "Websites adapted for a new language and audience — not just words, but tone, units, dates and cultural fit considered.",
  },
  {
    title: "Business translation",
    text: "Proposals, presentations, internal documents and correspondence for business communication across languages.",
  },
  {
    title: "Marketing translation",
    text: "Brochures, campaigns and promotional copy that keep their persuasive intent in the target language.",
  },
  {
    title: "Product listings",
    text: "E-commerce product titles, descriptions and details localised for marketplaces and online stores.",
  },
  {
    title: "Proofreading & editing",
    text: "Existing translations reviewed for accuracy, fluency and consistency — a second pair of eyes before publication.",
  },
  {
    title: "Content localisation",
    text: "Articles, guides and long-form content adapted so they read naturally for the target audience.",
  },
] as const;

export const SAMPLE_SUBJECTS = [
  "Business document",
  "Website content",
  "Marketing material",
  "Product listing",
  "General document",
] as const;

export const SAMPLE_TYPES = [
  "Document sample",
  "Website sample",
  "Marketing sample",
  "Before / after sample",
] as const;
