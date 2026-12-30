import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  LANGUAGES,
  LANGUAGE_PAIRS,
  SUBJECT_AREAS,
  TRANSLATION_SOLUTIONS,
} from "@/lib/data/translation";

export const metadata: Metadata = {
  title: "Translation Services",
  description:
    "Translation services by Integrity Swift between English, Japanese and Thai — documents, website localisation, business and marketing translation, product listings, proofreading and editing.",
  alternates: { canonical: "/translation" },
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Share your documents",
    text: "Send the source material and tell us the target language, audience and deadline. Confidential documents are handled only as needed for the work.",
  },
  {
    step: "02",
    title: "Scope & quotation",
    text: "We confirm the pair (English, Japanese or Thai), subject area and deliverable format, then agree scope, price and timeline in writing.",
  },
  {
    step: "03",
    title: "Translation",
    text: "The translation is produced with care for meaning, tone and terminology — natural in the target language, faithful to the source.",
  },
  {
    step: "04",
    title: "Review & quality assurance",
    text: "Every translation is checked against the source for accuracy, then reviewed for fluency, consistency and formatting.",
  },
  {
    step: "05",
    title: "Delivery",
    text: "Delivered in the agreed format, ready to use. Small corrections within the agreed scope are handled promptly.",
  },
] as const;

const QA_POINTS = [
  {
    title: "Accuracy first",
    text: "Numbers, names, dates and terminology are verified against the source — meaning is never paraphrased away.",
  },
  {
    title: "Natural target language",
    text: "Sentences are shaped for the target reader, not word-for-word from the source — tone and register included.",
  },
  {
    title: "Consistency",
    text: "Key terms are kept consistent across the document, and formatting (headings, lists, tables) is preserved where possible.",
  },
  {
    title: "Confidentiality",
    text: "Client documents are treated as confidential, used only to complete the work, and never published or reused.",
  },
] as const;

const TRANSLATION_FAQS = [
  {
    question: "Which languages do you translate between?",
    answer:
      "Japanese, English and Thai — in both directions between each pairing: Japanese ↔ English, Thai ↔ English and Japanese ↔ Thai. If you need a different language, please ask rather than assume — we only confirm pairs we offer.",
  },
  {
    question: "How is the price calculated?",
    answer:
      "Usually by word count and complexity, agreed in writing before work begins. Send your document (or a sample) for an accurate quotation — there are no surprise extras afterwards.",
  },
  {
    question: "How long will my translation take?",
    answer:
      "It depends on length, subject and deadline. Short documents can turn around quickly; longer or specialised material is scheduled realistically. Timescales are confirmed with your quotation.",
  },
  {
    question: "What formats can you work with?",
    answer:
      "Most common document formats (Word, PDF, plain text, spreadsheets and website content) are fine. If your file needs special handling, mention it in your enquiry and we will advise.",
  },
  {
    question: "Is my document kept confidential?",
    answer:
      "Yes. Documents are used only to complete your translation, are not published or reused, and samples are shared publicly only with explicit client permission.",
  },
  {
    question: "Can you localise my website, not just translate text?",
    answer:
      "Yes — website localisation covers wording, tone, formatting conventions and audience fit, so the site reads naturally in the new language rather than merely converted.",
  },
  {
    question: "Do you handle legal or medical translation?",
    answer:
      "We do not present ourselves as regulated-domain specialists. If your document is legal, medical or otherwise regulated, tell us in your enquiry so scope and suitability are confirmed honestly before anything is agreed.",
  },
] as const;

export default function TranslationPage() {
  return (
    <>
      {/* Hero — editorial, document-led */}
      <section className="border-b border-brand-navy/10">
        <Container className="py-16 sm:py-20 lg:py-24">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Translation Services" },
            ]}
          />
          <div className="mt-12 max-w-4xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
              Translation Services · Integrity Swift
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-brand-navy sm:text-6xl">
              Words, carried faithfully across languages.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
              Translation between <strong>English</strong>,{' '}
              <strong>Japanese</strong> and <strong>Thai</strong> — accurate,
              natural and carefully reviewed, for documents, websites and
              everyday business communication.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact?service=translation">Enquire about translation</Button>
              <Button href="/translation/language-pairs" variant="secondary">
                View language pairs
              </Button>
            </div>
          </div>

          <div className="mt-14 border-t border-brand-navy/10 pt-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-navy/60 uppercase">
              Confirmed language pairs
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Confirmed language pairs">
              {LANGUAGE_PAIRS.map((pair) => (
                <li key={pair.slug}>
                  <StatusPill tone="muted">{pair.label}</StatusPill>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Languages and industries */}
      <section id="languages" aria-labelledby="languages-heading">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="01 — Languages & industries"
            title="Three languages, every direction between them"
            description="English, Japanese and Thai — translated both ways between each pairing, including directly between Japanese and Thai."
          />
          <h2 id="languages-heading" className="sr-only">
            Languages and industries
          </h2>

          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {LANGUAGES.map((language) => (
              <li key={language.name} className="border-t-2 border-brand-purple/70 pt-6">
                <h3 className="font-display text-2xl font-bold text-brand-navy">
                  {language.name}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                  {language.note}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-bold text-brand-navy">
                Common subject areas
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                Work we regularly discuss — the exact scope and suitability of
                every project is confirmed in your quotation, especially for
                specialised or regulated material.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="flex flex-wrap gap-2" aria-label="Common subject areas">
                {SUBJECT_AREAS.map((area) => (
                  <li key={area}>
                    <StatusPill tone="muted">{area}</StatusPill>
                  </li>
                ))}
              </ul>
              <Link
                href="/translation/language-pairs"
                className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand-purple underline-offset-4 hover:underline"
              >
                See every confirmed language pair →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Solutions and samples */}
      <section aria-labelledby="solutions-heading" className="border-y border-brand-navy/10 bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="02 — Translation solutions & samples"
            title="Translation, shaped to the document"
            description="From single documents to whole websites — project types we can discuss, scoped and priced per enquiry."
          />
          <h2 id="solutions-heading" className="sr-only">
            Translation solutions
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSLATION_SOLUTIONS.map((solution, index) => (
              <li key={solution.title} className="border-t border-brand-navy/15 pt-5">
                <h3 className="font-display text-base font-bold text-brand-navy">
                  <span className="mr-2 text-brand-purple">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                  {solution.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-lg border border-brand-navy/10 bg-brand-ice px-6 py-7 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h3 className="font-display text-lg font-bold text-brand-navy">
                Samples, with permission
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-brand-navy/70">
                Translation samples are published only where the client has
                given permission — confidential material is never shown.
              </p>
            </div>
            <Button href="/translation/samples" variant="secondary" className="shrink-0">
              Browse samples
            </Button>
          </div>
        </Container>
      </section>

      {/* Workflow, QA, FAQs */}
      <section id="workflow" aria-labelledby="workflow-heading">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="03 — Workflow & quality"
            title="How a translation project runs"
            description="Clear steps, agreed pricing and a careful review before anything is delivered."
          />
          <h2 id="workflow-heading" className="sr-only">
            Translation workflow
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW_STEPS.map((step) => (
              <li key={step.step} className="border-t-2 border-brand-violet/80 pt-5">
                <p className="font-display text-sm font-extrabold tracking-[0.2em] text-brand-purple">
                  {step.step}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{step.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="mt-20 font-display text-2xl font-bold tracking-tight text-brand-navy">
            Quality assurance
          </h3>
          <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {QA_POINTS.map((point) => (
              <li key={point.title} className="border-l-2 border-brand-purple/60 pl-5">
                <h4 className="font-display text-base font-bold text-brand-navy">{point.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-navy/75">{point.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20">
            <h3 className="font-display text-2xl font-bold tracking-tight text-brand-navy">
              Translation FAQs
            </h3>
            <div className="mt-8">
              <FaqAccordion items={[...TRANSLATION_FAQS]} />
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg bg-brand-navy px-6 py-10 sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                Have a document to translate?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-ice/75">
                Tell us the language pair and what the document is for — we&rsquo;ll
                confirm scope, price and timeline before any work begins.
              </p>
            </div>
            <Button href="/contact?service=translation" variant="accent" className="shrink-0">
              Start a translation enquiry
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
