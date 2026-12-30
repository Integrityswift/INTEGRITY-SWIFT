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
  DESIGN_INDUSTRIES,
  DESIGN_PLATFORM_DIRECTORY,
  DESIGN_PLATFORMS,
} from "@/lib/data/platforms";

export const metadata: Metadata = {
  title: "Website Design",
  description:
    "Website design services by Integrity Swift across Wix, Wix Studio, Squarespace, WordPress, Shopify, Webflow and GoDaddy Website Builder — business sites, e-commerce, bookings, portfolios and redesigns.",
  alternates: { canonical: "/design" },
};

const SOLUTIONS = [
  {
    title: "Business websites",
    text: "Clear, credible websites that explain what you do and make it easy to get in touch.",
  },
  {
    title: "Landing pages",
    text: "Focused pages for campaigns and launches, designed around a single action.",
  },
  {
    title: "E-commerce websites",
    text: "Storefronts that present products beautifully and keep checkout friction low.",
  },
  {
    title: "Booking & appointment websites",
    text: "Sites where clients can check availability and book without the back-and-forth.",
  },
  {
    title: "Portfolio websites",
    text: "Elegant showcases for creatives and studios, led by the work itself.",
  },
  {
    title: "Membership & course websites",
    text: "Structured sites for communities, programmes and learning content.",
  },
  {
    title: "Website redesigns",
    text: "Existing sites rethought — clearer structure, modern design, better first impressions.",
  },
  {
    title: "Responsive design",
    text: "Every design is responsive by default: considered on phones, tablets and large screens alike.",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    text: "We talk through your business, audience and goals, and look at the sites and brands you admire.",
  },
  {
    step: "02",
    title: "Design direction",
    text: "Structure and visual direction are agreed before build — layout, typography, colour and tone.",
  },
  {
    step: "03",
    title: "Design & build",
    text: "The site is designed and built on your chosen platform, with content placed and refined with you.",
  },
  {
    step: "04",
    title: "Review & launch",
    text: "We review on real devices together, fix the details, then launch and hand over cleanly.",
  },
  {
    step: "05",
    title: "Support",
    text: "After launch you can update the site yourself — or keep us on hand for changes and care.",
  },
] as const;

const DESIGN_FAQS = [
  {
    question: "Which platforms do you design on?",
    answer:
      "Wix, Wix Studio, Squarespace, WordPress, Shopify, Webflow and GoDaddy Website Builder — plus a wider catalogue of platforms listed on this page. We recommend the platform that fits your goals, budget and how much you want to manage the site yourself afterwards.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes — redesigns are a core part of the service. We review what exists, keep what works, and rebuild around clearer structure and design while preserving what matters (content, domain, listings and search visibility).",
  },
  {
    question: "Will my site work well on phones?",
    answer:
      "Yes. Every design is responsive by default and reviewed on mobile, tablet and desktop before launch — not simply shrunk down after the fact.",
  },
  {
    question: "Can I update the site myself afterwards?",
    answer:
      "On most platforms, yes — and we will show you the essentials at handover. If you would rather not, ongoing support and maintenance arrangements are available.",
  },
  {
    question: "Do you help with content and wording?",
    answer:
      "We can shape and place your existing content, and advise where additions would help. Every project starts with a conversation about what content you have and what is needed.",
  },
  {
    question: "How long does a design project take?",
    answer:
      "It depends on the size of the site, the platform and how ready the content is. After a short discovery conversation you will receive a clear scope and timeline before anything begins.",
  },
] as const;

export default function DesignPage() {
  return (
    <>
      {/* Hero — purple field, ghost word, at-a-glance panel */}
      <section className="relative overflow-hidden bg-brand-purple text-white">
        {/* Automated showcase: every catalogue platform flowing together */}
        <ShowcaseMarquee
          ariaLabel="Platform showcase"
          srText={`Platforms in the studio catalogue: ${[...DESIGN_PLATFORMS.map((p) => p.name), ...DESIGN_PLATFORM_DIRECTORY.map((p) => p.name)].join(", ")}.`}
          duration={70}
          className="relative z-10 border-b border-white/15 bg-brand-navy py-4"
        >
          {[...DESIGN_PLATFORMS.map((p) => p.name), ...DESIGN_PLATFORM_DIRECTORY.map((p) => p.name)].map(
            (name) => (
              <span
                key={name}
                className="inline-flex items-center border border-white/30 px-4 py-2 font-display text-sm font-bold whitespace-nowrap text-white"
              >
                {name}
              </span>
            ),
          )}
        </ShowcaseMarquee>
        <p
          aria-hidden="true"
          className="ghost-outline ghost-outline-teal pointer-events-none absolute -bottom-10 right-0 hidden font-display text-[10rem] leading-none font-extrabold tracking-tight select-none lg:block"
        >
          DESIGN
        </p>
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Breadcrumbs
            tone="light"
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Website Design" },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
                Website Design · Integrity Swift
              </p>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Websites designed to be looked at — and{" "}
                <span className="text-brand-teal">acted on.</span>
              </h1>
              <div aria-hidden="true" className="mt-8 flex h-1.5 w-28">
                <span className="w-16 bg-brand-teal" />
                <span className="flex-1 bg-white" />
              </div>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-ice/90">
                Integrity Swift designs websites on the platforms businesses
                actually use — Wix, Wix Studio, Squarespace, WordPress,
                Shopify, Webflow and GoDaddy — with art direction, structure and
                typography considered first, decoration last.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/contact?service=website-design" variant="accent">
                  Start a design project
                </Button>
                <Button href="/design/work" variant="inverse">
                  View design work
                </Button>
              </div>
            </div>
            <aside className="lg:col-span-4" aria-label="Design at a glance">
              <div className="border-2 border-brand-navy bg-white text-brand-navy">
                <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
                <div className="px-6 py-6">
                  <p className="text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
                    At a glance
                  </p>
                  <dl className="mt-5 space-y-5 text-sm">
                    <div>
                      <dt className="font-bold text-brand-purple">Platforms</dt>
                      <dd className="mt-1 leading-relaxed text-brand-navy/75">
                        Wix · Wix Studio · Squarespace · WordPress · Shopify ·
                        Webflow · GoDaddy
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-brand-purple">Suited to</dt>
                      <dd className="mt-1 leading-relaxed text-brand-navy/75">
                        Business sites, stores, bookings, portfolios, membership
                        & course sites, redesigns
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-brand-purple">Approach</dt>
                      <dd className="mt-1 leading-relaxed text-brand-navy/75">
                        Structure and typography first; responsive on every
                        device, by design
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              <SiteImage
                image="designDesk"
                accent="teal"
                aspectClassName="aspect-[4/5]"
                className="mt-8"
                captionClassName="text-brand-ice/85"
              />
            </aside>
          </div>
        </Container>
      </section>

      {/* Platforms — numbered index rows */}
      <section id="platforms" aria-labelledby="platforms-heading" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="01"
            eyebrow="Supported platforms"
            title="Design, on the platform that fits"
            description="Each platform has its own strengths. Explore them — or tell us your goals and we will recommend the right fit."
          />
          <h2 id="platforms-heading" className="sr-only">
            Supported design platforms
          </h2>
          <ul className="mt-12 border-t-2 border-brand-navy/10">
            {DESIGN_PLATFORMS.map((platform, index) => (
              <li key={platform.slug} className="group relative border-b-2 border-brand-navy/10">
                <div
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-2 ${
                    index % 2 === 1 ? "bg-brand-teal" : "bg-brand-purple"
                  }`}
                />
                <div className="grid items-baseline gap-3 py-7 pl-8 sm:grid-cols-12 sm:pl-12">
                  <p
                    aria-hidden="true"
                    className={`font-display text-2xl font-extrabold sm:col-span-1 ${
                      index % 2 === 1 ? "text-brand-cyan-ink" : "text-brand-purple"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                      <Link
                        href={`/design/platforms/${platform.slug}`}
                        className="underline-offset-4 hover:text-brand-purple hover:underline"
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
                    href={`/design/platforms/${platform.slug}`}
                    className="inline-flex min-h-11 items-center text-sm font-bold text-brand-purple underline-offset-4 hover:underline sm:col-span-2 sm:justify-self-end"
                  >
                    Explore {platform.name} →
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-16 border-t-2 border-brand-navy/10 pt-10">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
              The wider platform catalogue
            </h3>
            <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-brand-navy/70">
              Beyond the featured platforms above, the studio catalogue
              includes the builders and commerce platforms below, with their
              typical uses. Tell us the platform you have in mind — the right
              fit depends on your goals, content and budget.
            </p>
            <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {DESIGN_PLATFORM_DIRECTORY.map((entry) => (
                <li key={entry.name} className="border-t border-brand-navy/15 pt-4">
                  <h4 className="font-display text-base font-bold text-brand-navy">
                    {entry.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-brand-navy/70">
                    {entry.useCases}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Solutions — turquoise field, numbered two-column list */}
      <section aria-labelledby="solutions-heading" className="bg-brand-teal text-brand-navy">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="02"
            eyebrow="Design solutions"
            title="What we can design for you"
          />
          <h2 id="solutions-heading" className="sr-only">
            Website design solutions
          </h2>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {SOLUTIONS.map((solution, index) => (
              <li key={solution.title} className="flex gap-5 border-b border-brand-navy/15 py-6">
                <span
                  aria-hidden="true"
                  className="font-display text-2xl leading-none font-extrabold text-brand-purple"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold tracking-tight">
                    {solution.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-navy/80">
                    {solution.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-heading" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                index="03"
                eyebrow="Industries"
                title="Designed for businesses like yours"
                description="We design for a range of industries. This is general design capability — as client work is published, you will be able to filter the portfolio by industry to see relevant examples."
              />
              <h2 id="industries-heading" className="sr-only">
                Industries served
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-16">
              <ul className="flex flex-wrap gap-2" aria-label="Industries we design for">
                {DESIGN_INDUSTRIES.map((industry) => (
                  <li key={industry}>
                    <StatusPill tone="muted">{industry}</StatusPill>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-brand-navy/65">
                Don&rsquo;t see your industry? The common thread is good
                design, not sector labels — tell us about your project.
              </p>
              <div className="mt-6">
                <Button href="/design/work" variant="secondary">
                  Browse design work by industry
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process + FAQs — diamond-node timeline */}
      <section id="process" aria-labelledby="process-heading" className="border-t border-brand-navy/10 bg-brand-ice">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            index="04"
            eyebrow="Process & FAQs"
            title="How a design project runs"
            description="A clear, collaborative process from first conversation to launch — with review points along the way."
          />
          <h2 id="process-heading" className="sr-only">
            Website design process
          </h2>
          <ol className="mt-14 ml-2 border-l-2 border-brand-navy/15">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.step} className="relative pb-10 pl-10 last:pb-2">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[9px] h-4 w-4 rotate-45 border-2 border-brand-navy ${
                    index % 2 === 1 ? "bg-brand-teal" : "bg-brand-purple"
                  }`}
                />
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <span
                    aria-hidden="true"
                    className={`font-display text-3xl font-extrabold ${
                      index % 2 === 1 ? "text-brand-cyan-ink" : "text-brand-purple"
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
              Design FAQs
            </h3>
            <div className="mt-8">
              <FaqAccordion items={[...DESIGN_FAQS]} />
            </div>
          </div>

          <div className="wing-panel mt-16 flex flex-col items-start justify-between gap-6 bg-brand-purple px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Have a website in mind?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-ice/85">
                A short conversation is the best start. Tell us about your
                business and what the site needs to do.
              </p>
            </div>
            <Button href="/contact?service=website-design" variant="accent" className="shrink-0">
              Start a design project
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
