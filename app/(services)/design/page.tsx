import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  DESIGN_INDUSTRIES,
  DESIGN_PLATFORMS,
} from "@/lib/data/platforms";

export const metadata: Metadata = {
  title: "Website Design",
  description:
    "Website design services by Integrity Swift across Wix, Wix Studio, Squarespace, WordPress, Shopify and GoDaddy Website Builder — business sites, e-commerce, bookings, portfolios and redesigns.",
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
      "Wix, Wix Studio, Squarespace, WordPress, Shopify and GoDaddy Website Builder. We recommend the platform that fits your goals, budget and how much you want to manage the site yourself afterwards.",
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
      {/* Hero — gallery-led, typographic */}
      <section className="border-b border-brand-navy/10">
        <Container className="py-16 sm:py-20 lg:py-24">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Website Design" },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
                Website Design · Integrity Swift
              </p>
              <h1 className="mt-5 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-balance text-brand-navy sm:text-6xl">
                Websites designed to be looked at — and acted on.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
                Integrity Swift designs websites on the platforms businesses
                actually use — Wix, Wix Studio, Squarespace, WordPress,
                Shopify and GoDaddy — with art direction, structure and
                typography considered first, decoration last.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/contact?service=website-design">Start a design project</Button>
                <Button href="/design/work" variant="secondary">
                  View design work
                </Button>
              </div>
            </div>
            <aside className="lg:col-span-4" aria-label="Design at a glance">
              <div className="rounded-lg border border-brand-navy/10 bg-white px-6 py-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
                  At a glance
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-brand-navy">Platforms</dt>
                    <dd className="mt-1 leading-relaxed text-brand-navy/70">
                      Wix · Wix Studio · Squarespace · WordPress · Shopify ·
                      GoDaddy
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-navy">Suited to</dt>
                    <dd className="mt-1 leading-relaxed text-brand-navy/70">
                      Business sites, stores, bookings, portfolios, membership
                      & course sites, redesigns
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-navy">Approach</dt>
                    <dd className="mt-1 leading-relaxed text-brand-navy/70">
                      Structure and typography first; responsive on every
                      device, by design
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Platforms */}
      <section id="platforms" aria-labelledby="platforms-heading">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Supported platforms"
            title="Design, on the platform that fits"
            description="Each platform has its own strengths. Explore them — or tell us your goals and we will recommend the right fit."
          />
          <h2 id="platforms-heading" className="sr-only">
            Supported design platforms
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_PLATFORMS.map((platform, index) => (
              <li key={platform.slug} className="border-t-2 border-brand-purple/70 pt-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-brand-navy/45">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-brand-navy">
                  <Link
                    href={`/design/platforms/${platform.slug}`}
                    className="underline-offset-4 hover:text-brand-purple hover:underline"
                  >
                    {platform.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-cyan-ink">
                  {platform.tagline}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                  {platform.description}
                </p>
                <Link
                  href={`/design/platforms/${platform.slug}`}
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-purple underline-offset-4 hover:underline"
                >
                  Explore {platform.name} design →
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-heading" className="border-y border-brand-navy/10 bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Design solutions"
            title="What we can design for you"
          />
          <h2 id="solutions-heading" className="sr-only">
            Website design solutions
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((solution) => (
              <li key={solution.title} className="border-t border-brand-navy/15 pt-5">
                <h3 className="font-display text-base font-bold text-brand-navy">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                  {solution.text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-heading">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Industries"
                title="Designed for businesses like yours"
                description="We design for a range of industries. This is general design capability — as client work is published, you will be able to filter the portfolio by industry to see relevant examples."
              />
              <h2 id="industries-heading" className="sr-only">
                Industries served
              </h2>
            </div>
            <div className="lg:col-span-7">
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

      {/* Process + FAQs */}
      <section id="process" aria-labelledby="process-heading" className="border-t border-brand-navy/10 bg-white">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Process & FAQs"
            title="How a design project runs"
            description="A clear, collaborative process from first conversation to launch — with review points along the way."
          />
          <h2 id="process-heading" className="sr-only">
            Website design process
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <li key={step.step} className="border-t-2 border-brand-cyan/70 pt-5">
                <p className="font-display text-sm font-extrabold tracking-[0.2em] text-brand-cyan-ink">
                  {step.step}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-20">
            <h3 className="font-display text-2xl font-bold tracking-tight text-brand-navy">
              Design FAQs
            </h3>
            <div className="mt-8">
              <FaqAccordion items={[...DESIGN_FAQS]} />
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg bg-brand-navy px-6 py-10 sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                Have a website in mind?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-ice/75">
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
