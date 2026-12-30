import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProjectsByService } from "@/lib/data/projects";
import {
  DEVELOPMENT_PLATFORMS,
  DEVELOPMENT_SOLUTIONS,
} from "@/lib/data/development";
import { DESIGN_INDUSTRIES } from "@/lib/data/platforms";

export const metadata: Metadata = {
  title: "Development Projects",
  description:
    "Website development projects by Integrity Swift — filter by platform (Next.js, React, WordPress, Wix, Wix Studio, Shopify, Squarespace, GoDaddy), solution, industry and project type.",
  alternates: { canonical: "/development/work" },
};

const DEV_PROJECT_TYPES = [
  "Business website",
  "E-commerce website",
  "Booking system",
  "Web application",
  "Landing page",
  "Integration project",
  "Maintenance & support",
] as const;

export default async function DevelopmentWorkPage() {
  const projects = await getProjectsByService("website-development");

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Website Development", href: "/development" },
          { label: "Development projects" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-cyan-ink uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Development portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Development projects
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Filter by platform, solution, industry or project type. Projects
          appear here once published from the studio portfolio — with real
          functionality and verified outcomes, never stock claims.
        </p>
      </div>

      <div className="mt-12">
        <PortfolioFilters
          projects={projects}
          platforms={DEVELOPMENT_PLATFORMS.map((platform) => platform.name)}
          solutions={DEVELOPMENT_SOLUTIONS}
          industries={DESIGN_INDUSTRIES}
          projectTypes={DEV_PROJECT_TYPES}
          emptyTitle="Development portfolio coming soon"
          emptyMessage="Published development projects will appear here with genuine screenshots and honest case studies, filterable by platform, solution, industry and project type."
        />
      </div>

      <div className="mt-16 flex flex-wrap gap-4">
        <Button href="/contact?service=website-development">Start your project</Button>
        <Button href="/development" variant="secondary">
          Back to development overview
        </Button>
      </div>
    </Container>
  );
}
