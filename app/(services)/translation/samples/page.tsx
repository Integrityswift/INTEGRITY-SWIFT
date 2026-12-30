import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProjectsByService } from "@/lib/data/projects";
import {
  LANGUAGE_PAIRS,
  SAMPLE_SUBJECTS,
  SAMPLE_TYPES,
} from "@/lib/data/translation";

export const metadata: Metadata = {
  title: "Translation Samples",
  description:
    "Translation samples and case studies from Integrity Swift (English, Japanese, Thai) — published only with client permission. Filter by language pair, subject and sample type.",
  alternates: { canonical: "/translation/samples" },
};

export default async function TranslationSamplesPage() {
  const samples = await getProjectsByService("translation");

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Translation Services", href: "/translation" },
          { label: "Samples" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Translation solutions & samples
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Samples & case studies
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Filter by language pair, subject area or sample type. Samples appear
          here only with explicit client permission — confidential client
          material is never shown, redacted or otherwise.
        </p>
      </div>

      <div className="mt-12">
        <PortfolioFilters
          projects={samples}
          platforms={LANGUAGE_PAIRS.map((pair) => pair.label)}
          industries={SAMPLE_SUBJECTS}
          projectTypes={SAMPLE_TYPES}
          platformLabel="Language pair"
          industryLabel="Subject area"
          typeLabel="Sample type"
          emptyTitle="Samples coming soon"
          emptyMessage="Permission-cleared translation samples will be published here — each one genuine, approved by the client, and filterable by language pair, subject and type."
        />
      </div>

      <div className="mt-16 flex flex-wrap gap-4">
        <Button href="/contact?service=translation">Request a quotation instead</Button>
        <Button href="/translation" variant="secondary">
          Back to translation overview
        </Button>
      </div>
    </Container>
  );
}
