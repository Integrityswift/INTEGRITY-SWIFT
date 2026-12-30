import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LANGUAGE_PAIRS } from "@/lib/data/translation";

export const metadata: Metadata = {
  title: "Language Pairs",
  description:
    "Confirmed translation language pairs at Integrity Swift: Japanese ↔ English, Thai ↔ English and Japanese ↔ Thai — every direction between the three pairings.",
  alternates: { canonical: "/translation/language-pairs" },
};

const PAIR_NOTES: Record<string, string> = {
  "Japanese → English":
    "For documents and content moving from Japanese into English — reviewed so the English reads naturally, not literally.",
  "English → Japanese":
    "English source material rendered into Japanese with attention to register, keigo-aware politeness levels where appropriate, and formatting.",
  "Thai → English":
    "Thai documents and content translated into clear, natural English for business, websites and personal use.",
  "English → Thai":
    "English into Thai with careful handling of tone, terminology and reading conventions for Thai audiences.",
  "Japanese → Thai":
    "Direct Japanese-to-Thai translation without an English intermediate step, preserving meaning across both languages.",
  "Thai → Japanese":
    "Direct Thai-to-Japanese translation — the same direct pairing in reverse, scoped and quoted per project.",
};

export default function LanguagePairsPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Translation Services", href: "/translation" },
          { label: "Language pairs" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          Languages & industries
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Confirmed language pairs
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          English, Japanese and Thai — in both directions between each
          pairing. These six directions are the pairs Integrity Swift offers.
          Need something else? Ask first — we only confirm what we offer.
        </p>
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGE_PAIRS.map((pair) => (
          <li key={pair.slug} className="border-t-2 border-brand-purple/70 pt-6">
            <h2 className="font-display text-xl font-bold text-brand-navy">
              {pair.from} <span aria-hidden="true" className="text-brand-purple">→</span> {pair.to}
            </h2>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-brand-navy/75">
              {PAIR_NOTES[pair.label]}
            </p>
          </li>
        ))}
      </ul>

      <section aria-labelledby="pair-faq-heading" className="mt-20 border-t border-brand-navy/10 pt-12">
        <SectionHeading
          eyebrow="Good to know"
          title="About our pairs"
          description="A few honest notes on scope, so there are no surprises after you enquire."
        />
        <h2 id="pair-faq-heading" className="sr-only">
          Notes on language pairs
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-6 text-[0.9375rem] leading-relaxed text-brand-navy/80 sm:grid-cols-3">
          <li className="border-l-2 border-brand-purple/60 pl-5">
            <strong className="text-brand-navy">Direct pairs included.</strong>{" "}
            Japanese ↔ Thai is offered directly, not via English — useful when
            nuance matters and for documents already in either language.
          </li>
          <li className="border-l-2 border-brand-purple/60 pl-5">
            <strong className="text-brand-navy">Scope confirmed per project.</strong>{" "}
            Subject area, length and deadline shape the quotation. Specialised or
            regulated material is discussed openly before acceptance.
          </li>
          <li className="border-l-2 border-brand-purple/60 pl-5">
            <strong className="text-brand-navy">Confidentiality by default.</strong>{" "}
            Your documents are used only for your translation and are never
            published or reused as samples without permission.
          </li>
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap gap-4">
        <Button href="/contact?service=translation">Enquire about a translation</Button>
        <Button href="/translation/samples" variant="secondary">
          View samples
        </Button>
      </div>
    </Container>
  );
}
