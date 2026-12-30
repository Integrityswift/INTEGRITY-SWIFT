import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Integrity Swift offers website design, website development and translation services across leading platforms — each with its own dedicated experience.",
  alternates: { canonical: "/services" },
};

const DESIGN_SOLUTIONS = [
  "Business websites & landing pages",
  "E-commerce & online stores",
  "Booking & appointment websites",
  "Portfolio websites",
  "Membership & course websites",
  "Website redesigns",
  "Responsive, mobile-first design",
] as const;

const DEVELOPMENT_SOLUTIONS = [
  "Custom website functionality",
  "CMS setup & content management",
  "E-commerce & payment integration",
  "Booking systems",
  "API & CRM integrations (verified implementations)",
  "Forms & lead capture",
  "Technical SEO & performance",
  "Troubleshooting & maintenance",
] as const;

const LANGUAGE_PAIRS = [
  "Japanese → English",
  "English → Japanese",
  "Thai → English",
  "English → Thai",
  "Japanese → Thai",
  "Thai → Japanese",
] as const;

export default function ServicesPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          Our services
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Three services. One standard of care.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Each service will have its own dedicated experience on this site —
          with its own navigation, portfolio and enquiry path — within one
          studio, one website and one administration system.
        </p>
      </div>

      <div className="mt-16 space-y-16">
        {/* Design */}
        <section
          id="design"
          aria-labelledby="design-heading"
          className="border-t-2 border-brand-purple pt-8"
        >
          <SectionHeading eyebrow="Service 01" title="Website Design" />
          <h2 id="design-heading" className="sr-only">
            Website Design service
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-navy/80">
            Thoughtful, art-directed website design on <strong>Wix</strong>,{' '}
            <strong>Wix Studio</strong>, <strong>Squarespace</strong>,{' '}
            <strong>WordPress</strong>, <strong>Shopify</strong> and{' '}
            <strong>GoDaddy Website Builder</strong> — designed around your
            business, your audience and the way people actually use the web.
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[0.9375rem] text-brand-navy/80 sm:grid-cols-2">
            {DESIGN_SOLUTIONS.map((item) => (
              <li key={item}>
                <span aria-hidden="true" className="mr-2 text-brand-purple">—</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/design">Enter the Design experience</Button>
            <Button href="/contact?service=website-design" variant="secondary">
              Enquire about Website Design
            </Button>
          </div>
        </section>

        {/* Development */}
        <section
          id="development"
          aria-labelledby="development-heading"
          className="border-t-2 border-brand-cyan pt-8"
        >
          <SectionHeading eyebrow="Service 02" title="Website Development" />
          <h2 id="development-heading" className="sr-only">
            Website Development service
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-navy/80">
            Robust, maintainable development on <strong>Next.js</strong>,{' '}
            <strong>React</strong>, <strong>WordPress</strong>,{' '}
            <strong>Wix</strong>, <strong>Wix Studio</strong>,{' '}
            <strong>Shopify</strong>, <strong>Squarespace</strong> and{' '}
            <strong>GoDaddy</strong> — clean code, sensible architecture and
            integrations we can genuinely support.
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[0.9375rem] text-brand-navy/80 sm:grid-cols-2">
            {DEVELOPMENT_SOLUTIONS.map((item) => (
              <li key={item}>
                <span aria-hidden="true" className="mr-2 text-brand-cyan-ink">—</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/development">Enter the Development experience</Button>
            <Button href="/contact?service=website-development" variant="secondary">
              Enquire about Website Development
            </Button>
          </div>
        </section>

        {/* Translation */}
        <section
          id="translation"
          aria-labelledby="translation-heading"
          className="border-t-2 border-brand-violet pt-8"
        >
          <SectionHeading eyebrow="Service 03" title="Translation Services" />
          <h2 id="translation-heading" className="sr-only">
            Translation Services
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-navy/80">
            Professional translation between English, Japanese and Thai,
            delivered with care for meaning, tone and context.
          </p>
          <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-brand-navy/60 uppercase">
            Confirmed language pairs
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LANGUAGE_PAIRS.map((pair) => (
              <li key={pair}>
                <StatusPill tone="muted">{pair}</StatusPill>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/translation">Enter the Translation experience</Button>
            <Button href="/contact?service=translation" variant="secondary">
              Enquire about Translation
            </Button>
          </div>
        </section>
      </div>
    </Container>
  );
}
