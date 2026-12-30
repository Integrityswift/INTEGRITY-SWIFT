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
  "Custom website development",
  "CMS setup and customisation",
  "E-commerce development",
  "Payment gateway integration",
  "Booking and appointment systems",
  "API integration",
  "CRM integration",
  "Forms and lead capture",
  "Technical SEO implementation",
  "Accessibility improvements",
  "Security hardening",
  "Website migration",
  "Analytics implementation",
  "Maintenance and support",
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
    <>
      <Container className="py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        />

        <div className="mt-10 max-w-3xl">
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
            Our services
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-6xl">
            Three services. One standard of care.
          </h1>
          <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
            <span className="w-16 bg-brand-teal" />
            <span className="flex-1 bg-brand-purple" />
          </div>
          <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
            Each service has its own dedicated experience on this site — with
            its own navigation, portfolio and enquiry path — within one
            studio, one website and one administration system.
          </p>
        </div>
      </Container>

      {/* 01 — Website Design (purple field) */}
      <section id="design" aria-labelledby="design-heading" className="bg-brand-purple text-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            tone="light"
            index="01"
            eyebrow="Service 01"
            title="Website Design"
          />
          <h2 id="design-heading" className="sr-only">
            Website Design service
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-ice/90">
            Thoughtful, art-directed website design on <strong className="text-white">Wix</strong>,{" "}
            <strong className="text-white">Wix Studio</strong>, <strong className="text-white">Squarespace</strong>,{" "}
            <strong className="text-white">WordPress</strong>, <strong className="text-white">Shopify</strong>,{" "}
            <strong className="text-white">Webflow</strong> and{" "}
            <strong className="text-white">GoDaddy Website Builder</strong> — designed around your
            business, your audience and the way people actually use the web.
          </p>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {DESIGN_SOLUTIONS.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-white/15 py-3 text-[0.9375rem] font-medium text-brand-ice/90">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-brand-teal" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/design" variant="accent">
              Enter the Design experience
            </Button>
            <Button href="/contact?service=website-design" variant="inverse">
              Enquire about Website Design
            </Button>
          </div>
        </Container>
      </section>

      {/* 02 — Website Development (turquoise field) */}
      <section id="development" aria-labelledby="development-heading" className="bg-brand-teal text-brand-navy">
        <Container className="py-16 sm:py-20">
          <SectionHeading index="02" eyebrow="Service 02" title="Website Development" />
          <h2 id="development-heading" className="sr-only">
            Website Development service
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-navy/85">
            Robust, maintainable development on <strong>Next.js</strong>,{" "}
            <strong>React</strong>, <strong>WordPress</strong>,{" "}
            <strong>Wix</strong>, <strong>Wix Studio</strong>,{" "}
            <strong>Shopify</strong>, <strong>Squarespace</strong> and{" "}
            <strong>GoDaddy</strong> — clean code, sensible architecture and
            integrations we can genuinely support.
          </p>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {DEVELOPMENT_SOLUTIONS.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-brand-navy/15 py-3 text-[0.9375rem] font-medium text-brand-navy/90">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-brand-purple" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/development">
              Enter the Development experience
            </Button>
            <Button href="/contact?service=website-development" variant="secondary">
              Enquire about Website Development
            </Button>
          </div>
        </Container>
      </section>

      {/* 03 — Translation Services (white field, wing stripe) */}
      <section id="translation" aria-labelledby="translation-heading" className="bg-white">
        <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
        <Container className="py-16 sm:py-20">
          <SectionHeading index="03" eyebrow="Service 03" title="Translation Services" />
          <h2 id="translation-heading" className="sr-only">
            Translation Services
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-navy/80">
            Professional translation between English, Japanese and Thai,
            delivered with care for meaning, tone and context.
          </p>
          <p className="mt-7 text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
            Confirmed language pairs
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LANGUAGE_PAIRS.map((pair) => (
              <li key={pair}>
                <StatusPill tone="muted">{pair}</StatusPill>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/translation">Enter the Translation experience</Button>
            <Button href="/contact?service=translation" variant="secondary">
              Enquire about Translation
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
