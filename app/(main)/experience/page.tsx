import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience, capabilities and technologies behind Integrity Swift — website design, website development and translation services.",
  alternates: { canonical: "/experience" },
};

const PRACTICE_AREAS = [
  {
    title: "Website Design",
    accent: "border-brand-purple",
    text: "Designing websites across Wix, Wix Studio, Squarespace, WordPress, Shopify and GoDaddy Website Builder — from business sites and landing pages to e-commerce, booking and portfolio websites.",
  },
  {
    title: "Website Development",
    accent: "border-brand-cyan",
    text: "Building and extending websites on Next.js, React, WordPress, Wix, Wix Studio, Shopify, Squarespace and GoDaddy — custom functionality, integrations, performance and ongoing maintenance.",
  },
  {
    title: "Translation Services",
    accent: "border-brand-violet",
    text: "Translation between Japanese, English and Thai, in both directions between each pairing — delivered with care for meaning, tone and context.",
  },
] as const;

const PLATFORMS = [
  "Wix",
  "Wix Studio",
  "Squarespace",
  "WordPress",
  "Shopify",
  "GoDaddy Website Builder",
  "Next.js",
  "React",
] as const;

export default function ExperiencePage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Experience" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          Experience & capabilities
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Professional experience, honestly presented
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Integrity Swift is a founder-led studio. This page summarises the
          practice areas and platforms behind the work — detailed role
          history will be added only with verified, founder-approved
          information.
        </p>
      </div>

      <section aria-labelledby="practice-heading" className="mt-16">
        <SectionHeading eyebrow="Areas of practice" title="Where the experience sits" />
        <h3 id="practice-heading" className="sr-only">
          Areas of practice
        </h3>
        <ul className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {PRACTICE_AREAS.map((area) => (
            <li key={area.title} className={`border-t-2 ${area.accent} pt-6`}>
              <h3 className="font-display text-xl font-bold text-brand-navy">
                {area.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                {area.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="platforms-heading"
        className="mt-20 rounded-lg border border-brand-navy/10 bg-white px-6 py-10 sm:px-10"
      >
        <h2
          id="platforms-heading"
          className="font-display text-2xl font-bold tracking-tight text-brand-navy"
        >
          Platforms we work with
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-navy/75">
          Design and development span the studio&rsquo;s supported platforms.
          Each service experience on this site explores its platforms in
          depth.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => (
            <li key={platform}>
              <StatusPill tone="muted">{platform}</StatusPill>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="history-heading" className="mt-20">
        <SectionHeading
          eyebrow="Professional history"
          title="Detailed background"
          description="Verified roles, responsibilities, projects and certifications will be published here as they are confirmed by the founder."
        />
        <h3 id="history-heading" className="sr-only">
          Professional history coming soon
        </h3>
        <div className="mt-8">
          <EmptyState title="Verified experience details coming soon" />
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/work">Browse selected work</Button>
          <Button href="/contact" variant="secondary">
            Discuss a project
          </Button>
        </div>
      </section>
    </Container>
  );
}
