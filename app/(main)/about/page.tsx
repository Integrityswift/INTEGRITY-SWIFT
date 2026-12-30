import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SiteImage } from "@/components/ui/SiteImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { personJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "About the Founder",
  description:
    "Meet Oluwatobiloba Bolarinwa, founder of Integrity Swift — a founder-led creative technology studio for website design, website development and translation.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Integrity first",
    text: "Honest communication, clear expectations and work we can stand behind — in every project, at every size.",
  },
  {
    title: "Progress, thoughtfully made",
    text: "Websites and translations are built to move businesses forward: purposeful, well-crafted and maintainable.",
  },
  {
    title: "Personally led",
    text: "The founder remains personally involved in the work, with systems in place for the studio to grow around that standard.",
  },
] as const;

export default function AboutPage() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(siteUrl)) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MediaFrame
            src="/brand/founder-portrait.webp"
            alt="Portrait of Oluwatobiloba Bolarinwa, founder of Integrity Swift"
            width={896}
            height={1120}
            aspectClassName="aspect-[4/5]"
            accent="purple"
            priority
            caption="Oluwatobiloba Bolarinwa — Founder, Integrity Swift"
          />
          <div className="mt-10">
            <SiteImage
              image="studioStanding"
              accent="teal"
              aspectClassName="aspect-[4/5]"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
            About the founder
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
            Oluwatobiloba Bolarinwa
          </h1>
          <p className="mt-3 text-lg font-medium text-brand-navy/75">
            Founder, Integrity Swift — Creative Technology Studio
          </p>
          <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
            <span className="w-16 bg-brand-teal" />
            <span className="flex-1 bg-brand-purple" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatusPill tone="purple">Founder-led</StatusPill>
            <StatusPill tone="cyan">Website Design</StatusPill>
            <StatusPill tone="cyan">Website Development</StatusPill>
            <StatusPill tone="teal">Translation</StatusPill>
          </div>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-brand-navy/85 sm:text-lg">
            Integrity Swift was founded by Oluwatobiloba Bolarinwa on a simple
            principle: <strong>Built with Integrity. Designed for Progress.</strong>{" "}
            The studio brings website design, website development and
            translation together under one roof — personally led by its
            founder, and structured to serve clients with the same care as it
            grows.
          </p>

          <div className="mt-10">
            <EmptyState title="Full biography coming soon">
              <p>
                The founder&rsquo;s complete biography — background,
                experience and qualifications — will be published here once
                approved. We only publish verified details, so this space
                stays intentionally brief until then.
              </p>
            </EmptyState>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/experience">View experience</Button>
            <Button href="/contact" variant="secondary">
              Start a conversation
            </Button>
          </div>
        </div>
      </div>

      <section aria-labelledby="principles-heading" className="mt-20">
        <SectionHeading
          index="01"
          eyebrow="How the studio works"
          title="Principles behind the work"
        />
        <h3 id="principles-heading" className="sr-only">
          Studio principles
        </h3>
        <ul className="mt-10 border-t-2 border-brand-navy/10">
          {PRINCIPLES.map((principle, index) => (
            <li
              key={principle.title}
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
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:col-span-4">
                {principle.title}
              </h3>
              <p className="max-w-xl text-[0.9375rem] leading-relaxed text-brand-navy/75 sm:col-span-6">
                {principle.text}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
