import type { Metadata } from "next";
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
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          Portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
          Selected work
        </h1>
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
          eyebrow="Explore"
          title="Browse by service"
          description="Dedicated design, development and translation experiences arrive in the next sprints, each with its own filtered view of the central portfolio."
        />
        <h2 id="browse-heading" className="sr-only">
          Browse the portfolio by service
        </h2>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/services#design" variant="secondary">
            Website Design
          </Button>
          <Button href="/services#development" variant="secondary">
            Website Development
          </Button>
          <Button href="/services#translation" variant="secondary">
            Translation Services
          </Button>
        </div>
        <div className="mt-8">
          <Button href="/contact">Discuss your project</Button>
        </div>
      </section>
    </Container>
  );
}
