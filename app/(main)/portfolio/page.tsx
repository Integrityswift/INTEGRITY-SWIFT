import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllProjects } from "@/lib/data/projects";
import {
  DESIGN_REFERENCE_PORTFOLIOS,
  DEVELOPMENT_REFERENCE_PORTFOLIOS,
} from "@/lib/data/reference-portfolios";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "The Integrity Swift portfolio — website design, development and translation projects, managed centrally and published only with real, verified work.",
  alternates: { canonical: "/portfolio" },
};

const GOVERNANCE_POINTS = [
  {
    title: "Entered once, shown everywhere it fits",
    text: "Each project lives in one central portfolio and is tagged to its service, platforms and industries, so it appears in the right filtered views across the design, development and translation experiences.",
  },
  {
    title: "Published only when real",
    text: "Projects appear here only when they are genuine, documented and approved for publication — with honest case-study detail and verified outcomes, never placeholder or invented work.",
  },
  {
    title: "Reviews stay pending until verified",
    text: "Client feedback is held privately until it has been verified and approved. Only genuine client words, with permission, are ever displayed.",
  },
] as const;

const SERVICE_PORTFOLIOS = [
  {
    n: "01",
    label: "Design Portfolio",
    href: "/design/work",
    bar: "bg-brand-purple",
    note: "Filter by platform, industry and project type",
  },
  {
    n: "02",
    label: "Development Projects",
    href: "/development/work",
    bar: "bg-brand-teal",
    note: "Filter by platform, solution, industry and type",
  },
  {
    n: "03",
    label: "Translation Samples",
    href: "/translation/samples",
    bar: "bg-brand-purple",
    note: "Filter by language pair, subject and sample type",
  },
] as const;

export default async function PortfolioPage() {
  const projects = await getAllProjects();
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-6xl">
          Our portfolio
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          One central portfolio for the whole studio — website design,
          development and translation projects presented together here, and
          filtered by service in each experience. Work is published only
          when it is real, documented and approved.
        </p>
      </div>

      {projects.length > 0 ? (
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12">
          <EmptyState title="Portfolio coming soon">
            <p>
              The studio&rsquo;s portfolio is being prepared. Each project
              will be published with genuine screenshots, honest
              case-study detail and verified outcomes — never placeholder
              or invented work.
            </p>
          </EmptyState>
        </div>
      )}

      <section aria-labelledby="reference-heading" className="mt-20">
        <SectionHeading
          index="01"
          eyebrow="Reference & inspiration"
          title="Real portfolios we study"
          description="Twenty real portfolios by other studios — ten design-led, ten development-led — that set the standard Integrity Swift measures itself against. Shown for reference and credited to their makers; our own client projects are published above as they are completed and approved."
        />
        <h2 id="reference-heading" className="sr-only">
          Reference portfolios by other studios
        </h2>

        {[
          {
            heading: "Website design portfolios",
            note: "Visual identity, art direction and interface design craft.",
            items: DESIGN_REFERENCE_PORTFOLIOS,
          },
          {
            heading: "Website development portfolios",
            note: "Engineering, real-time graphics and production craft.",
            items: DEVELOPMENT_REFERENCE_PORTFOLIOS,
          },
        ].map((group) => (
          <div key={group.heading} className="mt-14">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
              {group.heading}
            </h3>
            <p className="mt-1.5 text-sm text-brand-navy/65">{group.note}</p>
            <ul className="mt-6 border-t-2 border-brand-navy/10">
              {group.items.map((item, itemIndex) => (
                <li key={item.url} className="border-b-2 border-brand-navy/10">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-xl font-extrabold text-brand-purple sm:col-span-1"
                    >
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="sm:col-span-3">
                      <span className="block font-display text-lg font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-brand-navy/55">
                        {item.creator} · {item.focus}
                      </span>
                    </span>
                    <span className="text-sm leading-relaxed text-brand-navy/70 sm:col-span-7">
                      {item.note}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-bold text-brand-purple transition-transform group-hover:translate-x-1 sm:col-span-1 sm:justify-self-end"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="governance-heading" className="mt-20">
        <SectionHeading
          index="02"
          eyebrow="How it works"
          title="One portfolio, honestly kept"
          description="The rules behind this page, so what you see here is always trustworthy."
        />
        <h2 id="governance-heading" className="sr-only">
          Portfolio governance
        </h2>
        <ul className="mt-12 border-t-2 border-brand-navy/10">
          {GOVERNANCE_POINTS.map((point, index) => (
            <li
              key={point.title}
              className="relative grid gap-3 border-b-2 border-brand-navy/10 py-8 sm:grid-cols-12 sm:items-baseline"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-2 ${
                  index % 2 === 1 ? "bg-brand-teal" : "bg-brand-purple"
                }`}
              />
              <p
                aria-hidden="true"
                className="pl-6 font-display text-4xl font-extrabold text-brand-purple sm:col-span-2 sm:pl-10"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-navy sm:col-span-4">
                {point.title}
              </h3>
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-brand-navy/75 sm:col-span-6">
                {point.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="browse-heading" className="mt-20">
        <SectionHeading
          index="03"
          eyebrow="Explore"
          title="Browse by service"
          description="Each service experience presents its own filtered view of the central portfolio."
        />
        <h2 id="browse-heading" className="sr-only">
          Browse the portfolio by service
        </h2>
        <ul className="mt-10 border-t-2 border-brand-navy/10">
          {SERVICE_PORTFOLIOS.map((row) => (
            <li key={row.n} className="border-b-2 border-brand-navy/10">
              <Link
                href={row.href}
                className="group relative flex min-h-12 flex-wrap items-center gap-x-5 gap-y-1 py-4 pl-6"
              >
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-2 ${row.bar}`} />
                <span
                  aria-hidden="true"
                  className="font-display text-xl font-extrabold text-brand-purple"
                >
                  {row.n}
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                  {row.label}
                </span>
                <span className="text-sm text-brand-navy/60">{row.note}</span>
                <span
                  aria-hidden="true"
                  className="ml-auto font-bold text-brand-purple transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button href="/contact">Discuss your project</Button>
        </div>
      </section>
    </Container>
  );
}
