/**
 * Insights (articles & guides) data layer — Sprint 7.
 *
 * The article template at /insights/[slug] is complete and data-driven,
 * but no articles are published yet: entries appear here only when the
 * founder has written/approved them. Nothing here is placeholder content.
 * When articles are added, they automatically appear on /insights, get
 * static routes + sitemap entries, and link from category rows.
 */
export type InsightCategory = "Design" | "Development" | "Translation";

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: InsightCategory;
  tags: string[];
  /** ISO date (YYYY-MM-DD). Rendered only when present — never invented. */
  publishedAt?: string;
  updatedAt?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Standfirst shown under the title. Falls back to description. */
  excerpt?: string;
  /** Body copy as paragraphs (headings can be added when content needs them). */
  content: string[];
}

export const ARTICLES: Article[] = [];

export interface InsightCategoryInfo {
  slug: string;
  label: InsightCategory;
  description: string;
  /** Topics the category will cover — framing only, not published articles. */
  topics: string[];
}

export const INSIGHT_CATEGORIES: InsightCategoryInfo[] = [
  {
    slug: "design",
    label: "Design",
    description:
      "Practical guidance on choosing platforms, planning structure and designing sites that earn trust — from the studio's design practice.",
    topics: [
      "Choosing the right platform",
      "Website structure & messaging",
      "Redesigns done properly",
      "Designing for mobile first",
    ],
  },
  {
    slug: "development",
    label: "Development",
    description:
      "Notes on building websites properly: integrations, migrations, performance, accessibility and maintainable code — without guaranteed-outcome promises.",
    topics: [
      "CRM & API integrations",
      "Performance & technical SEO",
      "Migrations & redesigns",
      "Accessibility & security basics",
    ],
  },
  {
    slug: "translation",
    label: "Translation",
    description:
      "Writing on communicating across English, Japanese and Thai: localisation, tone and register, and what good quality assurance actually checks.",
    topics: [
      "English ↔ Japanese ↔ Thai pairs",
      "Website localisation",
      "Tone, register & politeness",
      "Translation quality assurance",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: InsightCategory): Article[] {
  return ARTICLES.filter((article) => article.category === category);
}
