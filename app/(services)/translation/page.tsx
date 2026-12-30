import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Translation Services — Coming Soon",
  description:
    "The Integrity Swift translation experience is in preparation. Confirmed pairs: Japanese, English and Thai in both directions. Translation enquiries are welcome now.",
  robots: { index: false, follow: true },
};

const LANGUAGE_PAIRS = [
  "Japanese → English",
  "English → Japanese",
  "Thai → English",
  "English → Thai",
  "Japanese → Thai",
  "Thai → Japanese",
] as const;

/** Placeholder until the full Sprint 6 translation experience. */
export default function TranslationPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Container className="py-12 sm:py-16 lg:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Translation Services" },
          ]}
        />
        <div className="mt-10 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
            Translation Services · Integrity Swift
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
            The translation experience is being built
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
            A dedicated, editorial-style experience — confirmed language
            pairs, workflow, quality assurance and samples — arrives in an
            upcoming sprint. Translation enquiries are welcome now.
          </p>
        </div>
        <div className="mt-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-navy/60 uppercase">
            Confirmed language pairs
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LANGUAGE_PAIRS.map((pair) => (
              <li key={pair}>
                <StatusPill tone="muted">{pair}</StatusPill>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 max-w-3xl">
          <EmptyState title="Coming soon: translation experience" />
        </div>
        <div className="mt-10">
          <Button href="/contact?service=translation">
            Enquire about translation
          </Button>
        </div>
      </Container>
    </main>
  );
}
