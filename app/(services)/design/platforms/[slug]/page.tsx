import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  DESIGN_PLATFORMS,
  getDesignPlatform,
} from "@/lib/data/platforms";

interface PlatformPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DESIGN_PLATFORMS.map((platform) => ({ slug: platform.slug }));
}

export async function generateMetadata({ params }: PlatformPageProps): Promise<Metadata> {
  const { slug } = await params;
  const platform = getDesignPlatform(slug);
  if (!platform) return {};

  return {
    title: `${platform.name} Website Design`,
    description: `${platform.tagline} — website design services on ${platform.name} by Integrity Swift.`,
    alternates: { canonical: `/design/platforms/${platform.slug}` },
  };
}

export default async function DesignPlatformPage({ params }: PlatformPageProps) {
  const { slug } = await params;
  const platform = getDesignPlatform(slug);
  if (!platform) notFound();

  const otherPlatforms = DESIGN_PLATFORMS.filter((item) => item.slug !== slug);

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Website Design", href: "/design" },
          { label: "Platforms", href: "/design#platforms" },
          { label: platform.name },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          {platform.tagline}
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
          {platform.name} website design
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          {platform.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact?service=website-design">
            Enquire about a {platform.name} site
          </Button>
          <Button href="/design/work" variant="secondary">
            View design work
          </Button>
        </div>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <section aria-labelledby="strengths-heading" className="lg:col-span-7">
          <SectionHeading
            eyebrow={`Why ${platform.name}`}
            title="What works well"
          />
          <h2 id="strengths-heading" className="sr-only">
            Strengths of {platform.name}
          </h2>
          <ul className="mt-8 space-y-4">
            {platform.strengths.map((strength) => (
              <li
                key={strength}
                className="border-l-4 border-brand-purple pl-5 text-base leading-relaxed text-brand-navy/85"
              >
                {strength}
              </li>
            ))}
          </ul>
        </section>

        <aside aria-labelledby="considerations-heading" className="lg:col-span-5">
          <div className="border-2 border-brand-navy bg-white">
            <div aria-hidden="true" className="swift-stripes h-2 w-full" />
            <div className="px-6 py-7">
            <h2
              id="considerations-heading"
              className="font-display text-lg font-bold text-brand-navy"
            >
              Worth considering
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">
              {platform.considerations}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brand-navy/65">
              Not sure which platform fits? That is exactly what the first
              conversation is for — honest advice, no obligation.
            </p>
            </div>
          </div>
        </aside>
      </div>

      <section aria-labelledby="more-platforms-heading" className="mt-20 border-t border-brand-navy/10 pt-12">
        <h2
          id="more-platforms-heading"
          className="font-display text-2xl font-bold tracking-tight text-brand-navy"
        >
          Other design platforms
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {otherPlatforms.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/design/platforms/${item.slug}`}
                className="inline-flex min-h-11 items-center border-2 border-brand-navy/20 bg-white px-4 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-purple hover:text-brand-purple"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
