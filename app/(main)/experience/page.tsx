import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";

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
  "Webflow",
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

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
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
        <div className="lg:col-span-5">
          <SiteImage
            image="studioNotebook"
            accent="purple"
            aspectClassName="aspect-[4/5]"
          />
        </div>
      </div>

      <section aria-labelledby="practice-heading" className="mt-16">
        <SectionHeading index="01" eyebrow="Areas of practice" title="Where the experience sits" />
        <h3 id="practice-heading" className="sr-only">
          Areas of practice
        </h3>
        <ul className="mt-12 border-t-2 border-brand-navy/10">
          {PRACTICE_AREAS.map((area, index) => (
            <li
              key={area.title}
              className="relative grid gap-3 border-b-2 border-brand-navy/10 py-8 sm:grid-cols-12 sm:items-baseline"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-2 ${
                  index === 1 ? "bg-brand-teal" : "bg-brand-purple"
                }`}
              />
              <p
                aria-hidden="true"
                className="pl-6 font-display text-4xl font-extrabold text-brand-purple sm:col-span-2 sm:pl-8"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:col-span-3">
                {area.title}
              </h3>
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-brand-navy/75 sm:col-span-7">
                {area.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="platforms-heading" className="mt-20 bg-brand-purple text-white">
        <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
        <div className="px-6 py-10 sm:px-10">
          <h2
            id="platforms-heading"
            className="font-display text-3xl font-extrabold tracking-tight"
          >
            Platforms we work with
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-ice/85">
            Design and development span the studio&rsquo;s supported platforms.
            Each service experience on this site explores its platforms in
            depth.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {PLATFORMS.map((platform) => (
              <li key={platform} className="flex items-center gap-2.5 font-semibold text-white">
                <span aria-hidden="true" className="h-2 w-2 bg-brand-teal" />
                {platform}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="history-heading" className="mt-20">
        <SectionHeading
          index="02"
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
          <Button href="/portfolio">View the portfolio</Button>
          <Button href="/contact" variant="secondary">
            Discuss a project
          </Button>
        </div>
      </section>
    </Container>
  );
}
