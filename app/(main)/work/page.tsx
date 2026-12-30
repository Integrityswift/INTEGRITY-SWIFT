import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected website design, website development and translation projects by Integrity Swift — managed centrally and published only with real, verified work.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Work" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
          Selected work
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          One central portfolio, presented across design, development and
          translation. Projects appear here only when they are real,
          documented and approved for publication.
        </p>
      </div>

      <div className="mt-12">
        <EmptyState title="Portfolio coming soon">
          <p>
            The studio&rsquo;s portfolio is being prepared. Each project will
            be published with genuine screenshots, honest case-study detail
            and verified outcomes — never placeholder or invented work.
          </p>
        </EmptyState>
      </div>

      <section aria-labelledby="browse-heading" className="mt-16">
        <SectionHeading
          index="01"
          eyebrow="Explore"
          title="Browse by service"
          description="Each service has its own dedicated experience — design, development and translation — with its own filtered view of the central portfolio."
        />
        <h2 id="browse-heading" className="sr-only">
          Browse the portfolio by service
        </h2>
        <ul className="mt-10 border-t-2 border-brand-navy/10">
          {[
            { n: "01", label: "Website Design", href: "/design", bar: "bg-brand-purple" },
            { n: "02", label: "Website Development", href: "/development", bar: "bg-brand-teal" },
            { n: "03", label: "Translation Services", href: "/translation", bar: "bg-brand-purple" },
          ].map((row) => (
            <li key={row.n} className="border-b-2 border-brand-navy/10">
              <Link
                href={row.href}
                className="group relative flex min-h-12 items-center gap-5 py-4 pl-6"
              >
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-2 ${row.bar}`} />
                <span aria-hidden="true" className="font-display text-xl font-extrabold text-brand-purple">
                  {row.n}
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                  {row.label}
                </span>
                <span aria-hidden="true" className="ml-auto font-bold text-brand-purple transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/contact">Discuss your project</Button>
        </div>
      </section>
    </Container>
  );
}
