import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { StatusPill } from "@/components/ui/StatusPill";
import { getAllProjects, getProjectBySlug } from "@/lib/data/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

// Published slugs are prerendered; new admin-published projects render
// on demand and revalidate hourly, so publishing needs no redeploy.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

const SERVICE_LABELS: Record<string, string> = {
  "website-design": "Website Design",
  "website-development": "Website Development",
  translation: "Translation Services",
};

function serviceLabel(slug: string): string {
  return SERVICE_LABELS[slug] ?? slug;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  const tags = [
    ...(project.solutions ?? []),
    ...project.platforms,
    ...project.industries,
  ].slice(0, 6);

  const primaryService = project.services[0];
  const enquireHref = primaryService
    ? `/contact?service=${primaryService}`
    : "/contact";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    url: `${siteUrl}/work/${project.slug}`,
    ...(project.imageUrl ? { image: project.imageUrl } : {}),
  };

  const sections = [
    { heading: "The challenge", body: project.challenge },
    { heading: "What we did", body: project.approach },
    { heading: "The outcome", body: project.outcome },
  ].filter((section) => section.body);

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          {project.projectType}
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          {project.title}
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          {project.shortDescription}
        </p>
        {tags.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Project tags">
            {tags.map((tag) => (
              <li key={tag}>
                <StatusPill tone="muted">{tag}</StatusPill>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {project.imageUrl ? (
            <MediaFrame
              src={project.imageUrl}
              alt={project.imageAlt ?? project.title}
              width={1200}
              height={750}
              aspectClassName="aspect-[16/10]"
              priority
              accent="purple"
            />
          ) : null}

          {project.description?.length ? (
            <section aria-labelledby="overview-heading" className="mt-10">
              <h2
                id="overview-heading"
                className="font-display text-2xl font-extrabold tracking-tight text-brand-navy"
              >
                Overview
              </h2>
              <div className="mt-4 space-y-5">
                {project.description.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-brand-navy/80"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          {sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                {section.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-navy/80">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <aside className="lg:col-span-4" aria-label="Project details">
          <div className="border-2 border-brand-navy bg-white">
            <div aria-hidden="true" className="swift-stripes h-2 w-full" />
            <div className="px-6 py-6">
              <h2 className="font-display text-lg font-extrabold tracking-tight text-brand-navy">
                Project details
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-bold text-brand-purple">Service</dt>
                  <dd className="mt-1 text-brand-navy/75">
                    {project.services.map(serviceLabel).join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-brand-purple">Platforms</dt>
                  <dd className="mt-1 text-brand-navy/75">
                    {project.platforms.join(", ")}
                  </dd>
                </div>
                {project.industries.length > 0 ? (
                  <div>
                    <dt className="font-bold text-brand-purple">Industry</dt>
                    <dd className="mt-1 text-brand-navy/75">
                      {project.industries.join(", ")}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="font-bold text-brand-purple">Project type</dt>
                  <dd className="mt-1 text-brand-navy/75">{project.projectType}</dd>
                </div>
                {project.year ? (
                  <div>
                    <dt className="font-bold text-brand-purple">Year</dt>
                    <dd className="mt-1 text-brand-navy/75">{project.year}</dd>
                  </div>
                ) : null}
                {project.liveUrl ? (
                  <div>
                    <dt className="font-bold text-brand-purple">Live site</dt>
                    <dd className="mt-1">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-cyan-ink underline underline-offset-4 hover:text-brand-purple"
                      >
                        Visit the live site →
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-16 flex flex-wrap gap-4">
        <Button href={enquireHref}>Start a similar project</Button>
        <Button href="/portfolio" variant="secondary">
          Back to the portfolio
        </Button>
      </div>
    </Container>
  );
}
