import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ShowcaseMarquee } from "@/components/sections/ShowcaseMarquee";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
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

/** The six confirmed directions, labelled in each language's own script. */
const PAIR_TILES = [
  "日本語 → English",
  "English → 日本語",
  "ไทย → English",
  "English → ไทย",
  "日本語 → ไทย",
  "ไทย → 日本語",
] as const;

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
      {/* Hero — editorial, document-led, wing stripe */}
      <section className="relative overflow-hidden bg-white">
        {/* Automated showcase: the six confirmed pairs flowing together */}
        <ShowcaseMarquee
          ariaLabel="Language pairs showcase"
          srText="Confirmed language pairs: Japanese to English, English to Japanese, Thai to English, English to Thai, Japanese to Thai, Thai to Japanese."
          duration={34}
          className="relative z-10 bg-brand-purple py-4"
        >
          {[...PAIR_TILES, ...PAIR_TILES, ...PAIR_TILES].map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="inline-flex items-center border border-brand-teal/50 px-4 py-2 font-display text-sm font-bold whitespace-nowrap text-white"
            >
              {label}
            </span>
          ))}
        </ShowcaseMarquee>
        <p
          aria-hidden="true"
          className="ghost-outline ghost-outline-purple pointer-events-none absolute top-16 right-0 hidden font-display text-8xl leading-none font-extrabold tracking-tight select-none xl:block"
        >
          EN·JA·TH
        </p>
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Translation Services" },
            ]}
          />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
              Translation Services · Integrity Swift
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-balance text-brand-navy sm:text-6xl lg:text-7xl">
              Words, carried <span className="text-brand-purple">faithfully</span>{" "}
              across languages.
            </h1>
            <div aria-hidden="true" className="mt-8 flex h-1.5 w-28">
              <span className="w-16 bg-brand-teal" />
              <span className="flex-1 bg-brand-purple" />
            </div>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
              Translation between <strong>English</strong>,{" "}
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
            <div className="lg:col-span-5">
              <SiteImage
                image="translationTokyo"
                accent="purple"
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </div>

          <div className="mt-14 border-t-2 border-brand-navy/10 pt-8">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
              Confirmed language pairs
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Confirmed language pairs">
              {LANGUAGE_PAIRS.map((pair) => (
                <li key={pair.slug}>
                  <StatusPill tone="muted">{pair.label}</StatusPill>
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <div aria-hidden="true" className="swift-stripes relative h-2.5 w-full" />
      </section>

      {/* Languages and industries — typographic rows */}
      <section id="languages" aria-labelledby="languages-heading" className="bg-brand-ice">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="01"
            eyebrow="Languages & industries"
            title="Three languages, every direction between them"
            description="English, Japanese and Thai — translated both ways between each pairing, including directly between Japanese and Thai."
          />
          <h2 id="languages-heading" className="sr-only">
            Languages and industries
          </h2>

          <ul className="mt-12 border-t-2 border-brand-navy/10">
            {LANGUAGES.map((language, index) => (
              <li
                key={language.name}
                className="relative grid items-baseline gap-3 border-b-2 border-brand-navy/10 py-8 sm:grid-cols-12"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-2 ${
                    index === 1 ? "bg-brand-teal" : "bg-brand-purple"
                  }`}
                />
                <h3 className="pl-6 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:col-span-3 sm:pl-10 sm:text-4xl">
                  {language.name}
                </h3>
                <p className="text-sm font-bold tracking-wide text-brand-cyan-ink uppercase sm:col-span-2 sm:pl-6">
                  ↔ Both directions
                </p>
                <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-brand-navy/75 sm:col-span-7">
                  {language.note}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
                Common subject areas
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                Work we regularly discuss — the exact scope and suitability of
                every project is confirmed in your quotation. Regulated
                fields (healthcare and medical, legal and compliance,
                finance, and medical devices) are only accepted with
                qualified specialist translators and review.
              </p>
            </div>
            <div className="lg:col-span-4">
              <ul className="flex flex-wrap gap-2" aria-label="Common subject areas">
                {SUBJECT_AREAS.map((area) => (
                  <li key={area}>
                    <StatusPill tone="muted">{area}</StatusPill>
                  </li>
                ))}
              </ul>
              <Link
                href="/translation/language-pairs"
                className="mt-6 inline-flex min-h-11 items-center text-sm font-bold text-brand-purple underline-offset-4 hover:underline"
              >
                See every confirmed language pair →
              </Link>
            </div>
            <div className="lg:col-span-4">
              <SiteImage
                image="translationBridge"
                accent="purple"
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Solutions and samples — purple field */}
      <section aria-labelledby="solutions-heading" className="bg-brand-purple text-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            tone="light"
            index="02"
            eyebrow="Translation solutions & samples"
            title="Translation, shaped to the document"
            description="From single documents to whole websites — project types we can discuss, scoped and priced per enquiry."
          />
          <h2 id="solutions-heading" className="sr-only">
            Translation solutions
          </h2>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSLATION_SOLUTIONS.map((solution, index) => (
              <li key={solution.title} className="flex gap-4 border-b border-white/15 py-6">
                <span
                  aria-hidden="true"
                  className="font-display text-xl leading-none font-extrabold text-brand-teal"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold tracking-tight">
                    {solution.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-ice/85">
                    {solution.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="wing-panel mt-12 flex flex-col items-start justify-between gap-5 bg-brand-teal px-6 py-8 text-brand-navy sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-tight">
                Samples, with permission
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-brand-navy/85">
                Translation samples are published only where the client has
                given permission — confidential material is never shown.
              </p>
            </div>
            <Button href="/translation/samples" className="shrink-0">
              Browse samples
            </Button>
          </div>
        </Container>
      </section>

      {/* Workflow, QA, FAQs — timeline on white */}
      <section id="workflow" aria-labelledby="workflow-heading" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="03"
            eyebrow="Workflow & quality"
            title="How a translation project runs"
            description="Clear steps, agreed pricing and a careful review before anything is delivered."
          />
          <h2 id="workflow-heading" className="sr-only">
            Translation workflow
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <ol className="ml-2 border-l-2 border-brand-navy/15 lg:col-span-7">
            {WORKFLOW_STEPS.map((step, index) => (
              <li key={step.step} className="relative pb-10 pl-10 last:pb-2">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[9px] h-4 w-4 rotate-45 border-2 border-brand-navy ${
                    index % 2 === 1 ? "bg-brand-teal" : "bg-brand-purple"
                  }`}
                />
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <span
                    aria-hidden="true"
                    className={`font-display text-3xl font-extrabold ${
                      index % 2 === 1 ? "text-brand-cyan-ink" : "text-brand-purple"
                    }`}
                  >
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-brand-navy/75">
                  {step.text}
                </p>
              </li>
            ))}
            </ol>
            <div className="lg:col-span-5">
              <SiteImage
                image="translationReview"
                accent="teal"
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </div>

          <h3 className="mt-20 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
            Quality assurance
          </h3>
          <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {QA_POINTS.map((point, index) => (
              <li
                key={point.title}
                className={`border-l-4 pl-5 ${
                  index % 2 === 1 ? "border-brand-teal" : "border-brand-purple"
                }`}
              >
                <h4 className="font-display text-base font-extrabold tracking-tight text-brand-navy">
                  {point.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-navy/75">{point.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
              Translation FAQs
            </h3>
            <div className="mt-8">
              <FaqAccordion items={[...TRANSLATION_FAQS]} />
            </div>
          </div>

          <div className="wing-panel mt-16 flex flex-col items-start justify-between gap-6 bg-brand-teal px-6 py-10 text-brand-navy sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Have a document to translate?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-navy/80">
                Tell us the language pair and what the document is for — we&rsquo;ll
                confirm scope, price and timeline before any work begins.
              </p>
            </div>
            <Button href="/contact?service=translation" className="shrink-0">
              Start a translation enquiry
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
