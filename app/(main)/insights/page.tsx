import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  INSIGHT_CATEGORIES,
  getAllArticles,
} from "@/lib/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles and guides from Integrity Swift on website design, website development and translation — published only when there is something genuinely useful to share.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await getAllArticles();
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Insights
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Articles & guides
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Practical writing on building better websites and communicating
          across languages — published when it&rsquo;s ready, not to fill
          space.
        </p>
      </div>

      {/* Categories — what will be written about, by practice area */}
      <section aria-labelledby="topics-heading" className="mt-16">
        <SectionHeading
          index="01"
          eyebrow="Browse by topic"
          title="Three shelves, honestly labelled"
          description="Insights will be organised by practice area. Categories without published articles yet are marked as in preparation — no filler, no invented posts."
        />
        <h2 id="topics-heading" className="sr-only">
          Insight categories
        </h2>
        <ul className="mt-12 border-t-2 border-brand-navy/10">
          {INSIGHT_CATEGORIES.map((category, index) => {
            const count = articles.filter((a) => a.category === category.label).length;
            return (
              <li
                key={category.slug}
                className="relative grid gap-3 border-b-2 border-brand-navy/10 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-2 ${
                    index % 2 === 1 ? "bg-brand-teal" : "bg-brand-purple"
                  }`}
                />
                <p
                  aria-hidden="true"
                  className="pl-6 font-display text-4xl font-extrabold text-brand-purple sm:col-span-2 sm:pl-10"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="sm:col-span-7">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                    {category.label}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-brand-navy/75">
                    {category.description}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-brand-navy/60">
                    {category.topics.join(" · ")}
                  </p>
                </div>
                <div className="sm:col-span-3 sm:justify-self-end">
                  {count > 0 ? (
                    <StatusPill tone="purple">
                      {count} {count === 1 ? "article" : "articles"}
                    </StatusPill>
                  ) : (
                    <StatusPill tone="cyan">In preparation</StatusPill>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Articles index — renders real entries only */}
      <section aria-labelledby="articles-heading" className="mt-20">
        <SectionHeading
          index="02"
          eyebrow="Latest writing"
          title="From the studio"
        />
        <h2 id="articles-heading" className="sr-only">
          Published articles
        </h2>

        {articles.length > 0 ? (
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug} className="border-t-2 border-brand-purple pt-6">
                <StatusPill tone="muted">{article.category}</StatusPill>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-brand-navy">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="underline-offset-4 hover:text-brand-purple hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                  {article.description}
                </p>
                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-brand-purple underline-offset-4 hover:underline"
                >
                  Read article →
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10">
            <EmptyState title="First articles coming soon">
              <p>
                The studio&rsquo;s insights section is in preparation.
                Articles will cover website design, development and
                translation topics in depth — written and approved by the
                founder.
              </p>
            </EmptyState>
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact" variant="secondary">
            Ask us a question instead
          </Button>
          <Button href="/services">Explore services</Button>
        </div>
      </section>
    </Container>
  );
}
