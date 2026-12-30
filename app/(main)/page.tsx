import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";

const SERVICES = [
  {
    name: "Website Design",
    accent: "border-brand-purple",
    description:
      "Bespoke website design across leading platforms, shaped around each business and its audience.",
    points: ["Business websites", "Landing pages", "Redesigns"],
  },
  {
    name: "Website Development",
    accent: "border-brand-cyan",
    description:
      "Robust, maintainable development with clean code, sensible integrations and room to grow.",
    points: ["Custom functionality", "E-commerce", "Ongoing maintenance"],
  },
  {
    name: "Translation Services",
    accent: "border-brand-violet",
    description:
      "Professional translation delivered with care for meaning, tone and context.",
    points: [],
  },
] as const;

/** Founder-confirmed directional pairings (docs/content/founder-confirmed-content.md). */
const LANGUAGE_PAIRS = [
  "Japanese → English",
  "English → Japanese",
  "Thai → English",
  "English → Thai",
  "Japanese → Thai",
  "Thai → Japanese",
] as const;

export default function HomePage() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(siteUrl)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd(siteUrl)) }}
      />
      {/* Hero */}
      <section id="top" className="border-b border-brand-navy bg-brand-navy text-brand-ice">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-teal uppercase">
              Integrity Swift · Creative Technology Studio
            </p>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-6xl">
              Built with Integrity. Designed for Progress.
            </h1>
            <div className="mt-8 h-1 w-16 bg-brand-cyan" aria-hidden="true" />
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-brand-ice/85">
              Integrity Swift is a founder-led creative technology studio
              offering website design, website development and translation
              services — considered work, delivered with integrity.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/services" variant="accent">
                Explore services
              </Button>
              <Button href="/about" variant="inverse">
                Meet the founder
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src="/brand/logo.webp"
              alt="Integrity Swift logo — purple and turquoise shield with swift wing"
              width={700}
              height={500}
              priority
              captionClassName="text-brand-ice/75"
              caption="The official Integrity Swift logo, preserved at its native proportions."
            />
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-heading">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="What we do"
            title="Three services, one studio"
            description="Each service has its own dedicated experience on this site — with its own navigation, work and enquiry path — presented within one studio and one standard of care."
          />
          <div id="services-heading" className="sr-only" aria-hidden="true" />

          <ul className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {SERVICES.map((service) => (
              <li key={service.name} className={`border-t-2 ${service.accent} pt-6`}>
                <h3 className="font-display text-xl font-bold text-brand-navy">
                  {service.name}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                  {service.description}
                </p>

                {service.points.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 text-sm text-brand-navy/70">
                    {service.points.map((point) => (
                      <li key={point}>
                        <span aria-hidden="true" className="mr-2 text-brand-cyan-ink">
                          —
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4">
                    <p className="text-xs font-semibold tracking-[0.14em] text-brand-navy/60 uppercase">
                      Confirmed language pairs
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {LANGUAGE_PAIRS.map((pair) => (
                        <li key={pair}>
                          <StatusPill tone="muted">{pair}</StatusPill>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder */}
      <section
        id="founder"
        aria-labelledby="founder-heading"
        className="border-y border-brand-navy/10 bg-white"
      >
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <MediaFrame
              src="/brand/founder-portrait.webp"
              alt="Portrait of Oluwatobiloba Bolarinwa, founder of Integrity Swift"
              width={896}
              height={1120}
              aspectClassName="aspect-[4/5]"
              caption="Oluwatobiloba Bolarinwa — Founder, Integrity Swift"
            />
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Founder-led"
              title="Led personally, by its founder"
            />
            <h3 id="founder-heading" className="sr-only">
              About the founder
            </h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-navy/80 sm:text-lg">
              Integrity Swift is led by its founder, Oluwatobiloba Bolarinwa.
              Every engagement is approached directly and personally — and the
              studio is structured to grow around that same standard of care.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusPill tone="purple">Founder-led studio</StatusPill>
              <StatusPill tone="cyan">Design · Development · Translation</StatusPill>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-brand-navy/60">
              The founder&rsquo;s full biography and professional experience
              live on the About page — using only verified details supplied
              by the founder.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about" variant="secondary">
                More about the founder
              </Button>
              <Button href="/contact">Start a conversation</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="Contact"
            title="Start a project"
            description="Tell us what you are looking to achieve — a new website, a redesign, development work, or a translation between English, Japanese and Thai. We reply using your preferred contact method."
          />
          <h3 id="contact-heading" className="sr-only">
            Send an enquiry
          </h3>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Send an enquiry</Button>
            <Button href="/services" variant="secondary">
              Review the services
            </Button>
          </div>

          <div className="mt-14 flex flex-col items-start gap-4 border-t border-brand-navy/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-40 shrink-0">
              <Logo className="h-auto w-full" />
            </div>
            <p className="text-sm text-brand-navy/60">
              Built with Integrity. Designed for Progress.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
