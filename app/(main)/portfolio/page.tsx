import type { Metadata } from "next";
import Image from "next/image";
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
  type ReferencePortfolio,
} from "@/lib/data/reference-portfolios";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "The Integrity Swift portfolio — a visual board of live website design and development portfolios, plus our own client projects, published only with real, verified work.",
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

/**
 * Live screenshot of a portfolio homepage (WordPress mShots service).
 * Browser-loaded so the preview and production both render instantly;
 * screenshots generate on first request, then cache.
 */
function screenshotUrl(url: string) {
  return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=900`;
}

/** Pinterest-style varied card heights, cycled down the board. */
const BOARD_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[16/10]",
] as const;

type BoardEntry = ReferencePortfolio & {
  kind: "Design" | "Development";
};

/** Design and development portfolios interleaved into one visual board. */
const PORTFOLIO_BOARD: BoardEntry[] = DESIGN_REFERENCE_PORTFOLIOS.flatMap(
  (design, index) => {
    const development = DEVELOPMENT_REFERENCE_PORTFOLIOS[index];
    const entries: BoardEntry[] = [{ ...design, kind: "Design" }];
    if (development) entries.push({ ...development, kind: "Development" });
    return entries;
  },
);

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
          A visual board of twenty live design and development portfolios —
          plus Integrity Swift&rsquo;s own client work, published below as it
          is completed, documented and approved.
        </p>
      </div>

      <section aria-labelledby="featured-heading" className="mt-16">
        <SectionHeading
          index="01"
          eyebrow="Design · Development"
          title="Featured portfolios"
          description="Led by this website itself, then twenty real portfolio sites — ten design-led, ten development-led — pinned as a board of live screenshots. Open any card to visit the site behind it."
        />
        <h2 id="featured-heading" className="sr-only">
          Featured design and development portfolios
        </h2>

        <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          <li className="mb-5 break-inside-avoid">
            <Link
              href="/"
              aria-label="Integrity Swift — this website. Back to the homepage."
              className="group block border-2 border-brand-navy bg-white transition-shadow hover:shadow-[6px_6px_0_0_var(--color-brand-purple)]"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src="/brand/logo.webp"
                  alt="Integrity Swift logo — this website"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-8"
                />
                <span className="absolute top-3 left-3 bg-brand-purple px-2 py-1 text-[11px] font-extrabold tracking-[0.14em] text-white uppercase">
                  This website
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-white font-extrabold text-brand-purple shadow"
                >
                  ↗
                </span>
              </span>
              <span className="block px-4 py-3.5">
                <span className="block font-display text-lg leading-snug font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                  Integrity Swift — This Website
                </span>
                <span className="mt-1 block text-xs text-brand-navy/55">
                  Integrity Swift
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-brand-navy/70">
                  Website Design · Development · Translation Services
                </span>
              </span>
            </Link>
          </li>
          {PORTFOLIO_BOARD.map((item, index) => (
            <li key={item.url} className="mb-5 break-inside-avoid">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-2 border-brand-navy bg-white transition-shadow hover:shadow-[6px_6px_0_0_var(--color-brand-purple)]"
              >
                <span
                  className={`relative block overflow-hidden bg-brand-ice ${BOARD_ASPECTS[index % BOARD_ASPECTS.length]}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- external screenshot service, browser-loaded */}
                  <img
                    src={screenshotUrl(item.url)}
                    alt={`Screenshot of the ${item.title} portfolio website`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2 py-1 text-[11px] font-extrabold tracking-[0.14em] text-white uppercase ${
                      item.kind === "Design" ? "bg-brand-purple" : "bg-brand-teal text-brand-navy"
                    }`}
                  >
                    {item.kind}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-white font-extrabold text-brand-purple shadow"
                  >
                    ↗
                  </span>
                </span>
                <span className="block px-4 py-3.5">
                  <span className="block font-display text-lg leading-snug font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-brand-navy/55">
                    {item.creator}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-brand-navy/70">
                    {item.focus}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-brand-navy/60">
          Screenshots load live from each studio&rsquo;s website. Each card
          is credited to its studio and opens the live site.
        </p>
      </section>

      <section aria-labelledby="client-work-heading" className="mt-20">
        <SectionHeading
          index="02"
          eyebrow="Integrity Swift"
          title="Our client work"
          description="Projects designed, built or translated by Integrity Swift, published here once genuine, documented and approved."
        />
        <h2 id="client-work-heading" className="sr-only">
          Integrity Swift client projects
        </h2>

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
            <EmptyState title="Client projects coming soon">
              <p>
                The studio&rsquo;s own client portfolio is being prepared.
                Each project will be published with genuine screenshots,
                honest case-study detail and verified outcomes — never
                placeholder or invented work.
              </p>
            </EmptyState>
          </div>
        )}
      </section>

      <section aria-labelledby="governance-heading" className="mt-20">
        <SectionHeading
          index="03"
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
          index="04"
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
