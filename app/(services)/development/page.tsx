import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ShowcaseMarquee } from "@/components/sections/ShowcaseMarquee";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  CRM_INTEGRATION_CATEGORIES,
  DEVELOPMENT_PLATFORMS,
  DEVELOPMENT_SOLUTIONS,
} from "@/lib/data/development";
import { DESIGN_INDUSTRIES } from "@/lib/data/platforms";

export const metadata: Metadata = {
  title: "Website Development",
  description:
    "Website development services by Integrity Swift across Next.js, React, WordPress, Wix, Wix Studio, Shopify, Squarespace and GoDaddy — custom functionality, e-commerce, payments, booking, API & CRM integrations, technical SEO and maintenance.",
  alternates: { canonical: "/development" },
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover & scope",
    text: "Requirements, platforms and integrations are mapped honestly — including what a platform can and cannot do — before any build begins.",
  },
  {
    step: "02",
    title: "Architecture & setup",
    text: "The technical foundation is chosen deliberately: stack, hosting, domain, analytics and security basics.",
  },
  {
    step: "03",
    title: "Build & integrate",
    text: "Features are built incrementally and integrations connected and tested one by one — no big-bang surprises.",
  },
  {
    step: "04",
    title: "Test & optimise",
    text: "Devices, browsers, forms, payments and performance are checked properly before launch, not after.",
  },
  {
    step: "05",
    title: "Launch & maintain",
    text: "Launch with handover and monitoring; maintenance arrangements keep things updated and secure.",
  },
] as const;

const DEV_FAQS = [
  {
    question: "Which platforms can you develop on?",
    answer:
      "Next.js, React, WordPress, Wix, Wix Studio, Shopify, Squarespace and GoDaddy. The right choice depends on the functionality you need — we will recommend honestly, including when a simpler platform is genuinely enough.",
  },
  {
    question: "Can you connect my CRM or booking tool?",
    answer:
      "Where the platform supports it, yes — forms can feed CRMs, booking tools, email platforms and payment providers, with confirmations and notifications handled automatically. Specific integrations are confirmed during discovery, before we commit to them.",
  },
  {
    question: "Do you only advertise integrations you can actually implement?",
    answer:
      "Yes. Every integration we describe is one we can implement and test on the relevant platform. If something is not feasible or not advisable on your stack, we will say so during scoping rather than promise it.",
  },
  {
    question: "Can you fix or extend my existing website?",
    answer:
      "Often, yes — troubleshooting, performance work and added functionality are part of the service. We start with an honest assessment of the current site, including when a rebuild would serve you better than patches.",
  },
  {
    question: "What about technical SEO and performance?",
    answer:
      "Both are built in, not bolted on: semantic structure, metadata, sitemap/robots, image optimisation and sensible caching, with performance checked before launch.",
  },
  {
    question: "Who maintains the site after launch?",
    answer:
      "You can manage content yourself on most platforms — we will show you how. Maintenance arrangements for updates, backups and small changes are available if you would rather hand that over.",
  },
] as const;

const SHOWCASE_LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "PHP",
  "SQL",
  "WordPress",
  "Velo",
] as const;

const CAPABILITY_ROWS = [
  ["Custom functionality", "CMS & content"],
  ["E-commerce & payments", "Booking systems"],
  ["API & CRM integrations", "Forms & lead capture"],
  ["Email & notifications", "Technical SEO"],
  ["Performance", "Maintenance & support"],
] as const;

export default function DevelopmentPage() {
  return (
    <>
      {/* Hero — turquoise field, purple capability matrix */}
      <section className="relative overflow-hidden bg-brand-teal text-brand-navy">
        {/* Automated showcase: programming languages and frameworks flowing */}
        <ShowcaseMarquee
          ariaLabel="Programming languages showcase"
          srText={`Programming languages and frameworks in the studio stack: ${SHOWCASE_LANGUAGES.join(", ")}.`}
          duration={36}
          className="relative z-10 border-b border-brand-navy/10 bg-brand-purple py-4"
        >
          {SHOWCASE_LANGUAGES.map((name) => (
            <span
              key={name}
              className="inline-flex items-center border border-white/30 px-4 py-2 font-display text-sm font-bold whitespace-nowrap text-white"
            >
              {name}
            </span>
          ))}
        </ShowcaseMarquee>
        <p
          aria-hidden="true"
          className="ghost-outline ghost-outline-navy pointer-events-none absolute -bottom-10 right-0 hidden font-display text-[10rem] leading-none font-extrabold tracking-tight select-none lg:block"
        >
          BUILD
        </p>
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Breadcrumbs
            tone="onTeal"
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Website Development" },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
                <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-purple" />
                Website Development · Integrity Swift
              </p>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Websites, <span className="text-brand-purple">engineered properly.</span>
              </h1>
              <div aria-hidden="true" className="mt-8 flex h-1.5 w-28">
                <span className="w-16 bg-brand-purple" />
                <span className="flex-1 bg-brand-navy" />
              </div>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-navy/85">
                Integrity Swift develops websites on Next.js, React,
                WordPress, Wix, Wix Studio, Shopify, Squarespace and GoDaddy
                — clean architecture, tested integrations, and code your
                business can rely on.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/contact?service=website-development">
                  Start a development project
                </Button>
                <Button href="/development/work" variant="secondary">
                  View development projects
                </Button>
              </div>
            </div>
            <aside className="lg:col-span-5" aria-label="Development capabilities at a glance">
              <div className="border-2 border-brand-navy bg-brand-purple text-white">
                <p className="border-b border-white/15 px-6 py-4 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                  Capability matrix
                </p>
                <dl>
                  {CAPABILITY_ROWS.map(([left, right]) => (
                    <div
                      key={left}
                      className="grid grid-cols-2 divide-x divide-white/15 border-b border-white/15 text-sm last:border-b-0"
                    >
                      <dt className="px-5 py-3.5 font-semibold">{left}</dt>
                      <dd className="px-5 py-3.5 text-brand-ice/80">{right}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <SiteImage
                image="developmentDesk"
                accent="purple"
                aspectClassName="aspect-[4/5]"
                className="mt-8"
                captionClassName="text-brand-navy/80"
              />
            </aside>
          </div>
        </Container>
        <div aria-hidden="true" className="swift-stripes relative h-2.5 w-full" />
      </section>

      {/* Platforms & solutions — numbered index rows */}
      <section id="platforms" aria-labelledby="dev-platforms-heading" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="01"
            eyebrow="Platforms & development solutions"
            title="Built on the right platform"
            description="From custom Next.js and React builds to WordPress, Wix, Shopify and beyond — choose by what your site needs to do."
          />
          <h2 id="dev-platforms-heading" className="sr-only">
            Supported development platforms
          </h2>
          <ul className="mt-12 border-t-2 border-brand-navy/10">
            {DEVELOPMENT_PLATFORMS.map((platform, index) => (
              <li key={platform.slug} className="group relative border-b-2 border-brand-navy/10">
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-2 ${
                    index % 2 === 1 ? "bg-brand-purple" : "bg-brand-teal"
                  }`}
                />
                <div className="grid items-baseline gap-3 py-7 pl-8 sm:grid-cols-12 sm:pl-12">
                  <p
                    aria-hidden="true"
                    className={`font-display text-2xl font-extrabold sm:col-span-1 ${
                      index % 2 === 1 ? "text-brand-purple" : "text-brand-cyan-ink"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                      <Link
                        href={`/development/platforms/${platform.slug}`}
                        className="underline-offset-4 hover:text-brand-cyan-ink hover:underline"
                      >
                        {platform.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-bold text-brand-cyan-ink">
                      {platform.tagline}
                    </p>
                  </div>
                  <p className="max-w-xl text-[0.9375rem] leading-relaxed text-brand-navy/75 sm:col-span-5">
                    {platform.description}
                  </p>
                  <Link
                    href={`/development/platforms/${platform.slug}`}
                    className="inline-flex min-h-11 items-center text-sm font-bold text-brand-cyan-ink underline-offset-4 hover:underline sm:col-span-2 sm:justify-self-end"
                  >
                    Explore {platform.name} →
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
            Development solutions
          </h3>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {DEVELOPMENT_SOLUTIONS.map((solution) => (
              <li key={solution} className="flex items-start gap-3 border-b border-brand-navy/15 py-3.5">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-brand-teal" />
                <span className="text-[0.9375rem] font-semibold text-brand-navy/85">{solution}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-brand-navy/65">
            Benefits depend on implementation quality, platform limits,
            third-party providers and your own processes — rankings, sales,
            security and performance outcomes are never guaranteed.
          </p>

          <div className="mt-14">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
              Industries we develop for
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Industries we develop for">
              {DESIGN_INDUSTRIES.map((industry) => (
                <li key={industry}>
                  <StatusPill tone="muted">{industry}</StatusPill>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-navy/65">
              General development capability across sectors — as projects are
              published, filter by industry to see relevant evidence.
            </p>
          </div>
        </Container>
      </section>

      {/* CRM & Integrations — purple band, divided rows */}
      <section id="integrations" aria-labelledby="integrations-heading" className="bg-brand-purple text-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
            CRM & integrations
          </p>
          <h2
            id="integrations-heading"
            className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl"
          >
            Connected, tested, supportable
          </h2>
          <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
            <span className="w-16 bg-brand-teal" />
            <span className="flex-1 bg-white/70" />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-brand-ice/85 sm:text-lg">
            A website earns its keep when it connects: enquiries into your
            CRM, payments handled securely, bookings confirmed automatically.
            We only advertise integrations we can genuinely implement and
            test on your platform — specific tools are confirmed during
            discovery, before anything is promised.
          </p>

          <ul className="mt-12 border-y-2 border-white/15">
            {CRM_INTEGRATION_CATEGORIES.map((category) => (
              <li key={category.title} className="grid gap-2 border-b border-white/15 py-6 last:border-b-0 sm:grid-cols-12 sm:items-baseline">
                <h3 className="font-display text-xl font-extrabold tracking-tight sm:col-span-4">
                  {category.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-brand-ice/80 sm:col-span-8">
                  {category.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-2 border-brand-teal px-6 py-6">
            <p className="text-sm leading-relaxed text-brand-ice/90">
              <strong className="text-white">Our rule:</strong> if an integration can&rsquo;t be
              implemented and tested reliably on your stack, we&rsquo;ll tell you during scoping —
              and suggest the closest workable alternative.
            </p>
          </div>
        </Container>
      </section>

      {/* Process + FAQs — diamond-node timeline */}
      <section id="process" aria-labelledby="dev-process-heading" className="bg-brand-ice">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="02"
            eyebrow="Process & FAQs"
            title="How a development project runs"
            description="Scoped honestly, built incrementally, tested properly — no big-bang launches."
          />
          <h2 id="dev-process-heading" className="sr-only">
            Website development process
          </h2>
          <ol className="mt-14 ml-2 border-l-2 border-brand-navy/15">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.step} className="relative pb-10 pl-10 last:pb-2">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[9px] h-4 w-4 rotate-45 border-2 border-brand-navy ${
                    index % 2 === 1 ? "bg-brand-purple" : "bg-brand-teal"
                  }`}
                />
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <span
                    aria-hidden="true"
                    className={`font-display text-3xl font-extrabold ${
                      index % 2 === 1 ? "text-brand-purple" : "text-brand-cyan-ink"
                    }`}
                  >
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-brand-navy/75">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-20">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
              Development FAQs
            </h3>
            <div className="mt-8">
              <FaqAccordion items={[...DEV_FAQS]} />
            </div>
          </div>

          <div className="wing-panel mt-16 flex flex-col items-start justify-between gap-6 bg-brand-teal px-6 py-10 text-brand-navy sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Have something to build — or fix?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-navy/80">
                Tell us what the website needs to do (or stop doing). We&rsquo;ll
                scope it honestly and tell you the best platform and approach.
              </p>
            </div>
            <Button href="/contact?service=website-development" className="shrink-0">
              Start a development project
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
