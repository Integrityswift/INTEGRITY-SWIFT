import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  getAllArticles,
  getArticleBySlug,
  type InsightCategory,
} from "@/lib/data/insights";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Published slugs are prerendered; new admin-published articles render
// on demand and revalidate hourly, so publishing needs no redeploy.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

const CATEGORY_SERVICE: Record<InsightCategory, string> = {
  Design: "website-design",
  Development: "website-development",
  Translation: "translation",
};

function formatDate(iso: string): string | undefined {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

function readingTimeMinutes(paragraphs: string[]): number {
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  const published = article.publishedAt
    ? formatDate(article.publishedAt)
    : undefined;
  const related = (await getAllArticles())
    .filter((item) => item.category === article.category)
    .filter((item) => item.slug !== article.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    author: {
      "@type": "Person",
      name: "Oluwatobiloba Bolarinwa",
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Integrity Swift",
      url: `${siteUrl}/`,
    },
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    mainEntityOfPage: `${siteUrl}/insights/${article.slug}`,
  };

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />

      <article className="mt-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="purple">{article.category}</StatusPill>
          {article.tags.map((tag) => (
            <StatusPill key={tag} tone="muted">
              {tag}
            </StatusPill>
          ))}
        </div>

        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          {article.title}
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          {article.excerpt ?? article.description}
        </p>

        <p className="mt-6 text-sm text-brand-navy/60">
          By <strong className="text-brand-navy">Oluwatobiloba Bolarinwa</strong>
          {published ? (
            <>
              {" · "}
              <time dateTime={article.publishedAt}>{published}</time>
            </>
          ) : null}
          {" · "}
          {readingTimeMinutes(article.content)} min read
        </p>
      </article>

      {article.imageUrl ? (
        <div className="mt-10 max-w-4xl">
          <MediaFrame
            src={article.imageUrl}
            alt={article.imageAlt ?? article.title}
            width={1200}
            height={675}
            aspectClassName="aspect-[16/9]"
            priority
            accent="purple"
          />
        </div>
      ) : null}

      <div className="mt-10 max-w-3xl space-y-6">
        {article.content.map((paragraph, index) => (
          <p
            key={index}
            className={
              index === 0
                ? "text-lg leading-relaxed text-brand-navy/90"
                : "text-base leading-relaxed text-brand-navy/80"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-20 max-w-3xl">
          <h2
            id="related-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-brand-navy"
          >
            More in {article.category}
          </h2>
          <ul className="mt-6 border-t-2 border-brand-navy/10">
            {related.map((item) => (
              <li key={item.slug} className="border-b-2 border-brand-navy/10">
                <Link
                  href={`/insights/${item.slug}`}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-purple">
                    {item.title}
                  </span>
                  <span aria-hidden="true" className="ml-auto font-bold text-brand-purple transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="wing-panel mt-16 flex flex-col items-start justify-between gap-6 bg-brand-teal px-6 py-10 text-brand-navy sm:flex-row sm:items-center sm:px-10">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            Have a question this raised?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-navy/80">
            Send it through — a short conversation is the best start.
          </p>
        </div>
        <Button
          href={`/contact?service=${CATEGORY_SERVICE[article.category]}`}
          className="shrink-0"
        >
          Start a conversation
        </Button>
      </div>
    </Container>
  );
}
