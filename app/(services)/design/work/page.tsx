import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProjectsByService } from "@/lib/data/projects";
import {
  DESIGN_INDUSTRIES,
  DESIGN_PLATFORMS,
  DESIGN_PROJECT_TYPES,
} from "@/lib/data/platforms";

export const metadata: Metadata = {
  title: "Design Work",
  description:
    "Website design portfolio by Integrity Swift — filter by platform (Wix, Wix Studio, Squarespace, WordPress, Shopify, GoDaddy), industry and project type.",
  alternates: { canonical: "/design/work" },
};

export default async function DesignWorkPage() {
  const projects = await getProjectsByService("website-design");

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Website Design", href: "/design" },
          { label: "Design work" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Design portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Design work
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Filter by platform, industry or project type. Projects appear here
          once they are published from the studio portfolio — real work,
          with honest case studies.
        </p>
      </div>

      <div className="mt-12">
        <PortfolioFilters
          projects={projects}
          platforms={DESIGN_PLATFORMS.map((platform) => platform.name)}
          industries={DESIGN_INDUSTRIES}
          projectTypes={DESIGN_PROJECT_TYPES}
          emptyTitle="Design portfolio coming soon"
          emptyMessage="Published design projects will appear here with genuine screenshots and case studies, filterable by platform, industry and project type."
        />
      </div>

      <div className="mt-16 flex flex-wrap gap-4">
        <Button href="/contact?service=website-design">Start your project</Button>
        <Button href="/design" variant="secondary">
          Back to design overview
        </Button>
      </div>
    </Container>
  );
}
