import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import {
  CONTACT_EMAIL,
  CONTACT_PHONES,
  WHATSAPP_DISPLAY,
  WHATSAPP_UK_DISPLAY,
  whatsappUkLink,
  whatsappLink,
} from "@/lib/data/contact";

const SERVICES = [
  {
    index: "01",
    name: "Website Design",
    href: "/design",
    bar: "bg-brand-purple",
    numberClass: "text-brand-purple",
    description:
      "Bespoke website design across leading platforms, shaped around each business and its audience.",
    points: ["Business websites", "Landing pages", "Redesigns"],
  },
  {
    index: "02",
    name: "Website Development",
    href: "/development",
    bar: "bg-brand-teal",
    numberClass: "text-brand-cyan-ink",
    description:
      "Robust, maintainable development with clean code, sensible integrations and room to grow.",
    points: ["Custom functionality", "E-commerce", "Ongoing maintenance"],
  },
  {
    index: "03",
    name: "Translation Services",
    href: "/translation",
    bar: "bg-brand-purple",
    numberClass: "text-brand-purple",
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
      {/* Hero — light reference layout: headline left, frosted logo card right */}
      <section id="top" className="relative overflow-hidden bg-brand-ice text-brand-navy">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand-purple/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-brand-teal/20 blur-3xl"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-56 w-full text-brand-purple/10"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-40 140 C 240 60, 480 200, 760 120 S 1240 40, 1480 120"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M-40 180 C 260 100, 520 220, 800 150 S 1260 80, 1480 160"
            stroke="currentColor"
            strokeWidth="2"
            className="text-brand-teal/25"
          />
        </svg>
        <Container className="relative grid items-center gap-16 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
              Integrity Swift · Creative Technology Studio
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Built with Integrity. Designed for{" "}
              <span className="text-brand-purple">Progress.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-navy/75">
              Integrity Swift is a founder-led creative technology studio
              offering website design, website development and translation
              services — considered work, delivered with integrity.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/services">Explore services</Button>
              <Button href="/about" variant="secondary">
                Meet the founder
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-brand-purple/25 via-transparent to-brand-teal/30 blur-2xl"
              />
              <div className="relative flex items-center justify-center rounded-[2rem] border border-brand-navy/10 bg-white/70 px-8 py-14 shadow-[0_24px_60px_-24px_rgba(89,22,187,0.35)] backdrop-blur sm:px-14 sm:py-16">
                <Image
                  src="/brand/logo-transparent.png"
                  alt="Integrity Swift logo — purple and turquoise shield with swift wing"
                  width={484}
                  height={169}
                  priority
                  className="h-36 w-auto sm:h-48"
                />
              </div>
              <div className="absolute -bottom-6 left-2 rounded-2xl border border-brand-navy/10 bg-white px-4 py-3 shadow-lg sm:-left-6">
                <p className="font-display text-sm font-extrabold text-brand-purple">
                  Founder-led studio
                </p>
                <p className="text-xs text-brand-navy/60">
                  Design · Development · Translation
                </p>
              </div>
              <div className="absolute -top-5 right-2 rounded-2xl border border-brand-navy/10 bg-white px-4 py-3 shadow-lg sm:-right-4">
                <p className="font-display text-sm font-extrabold text-brand-cyan-ink">
                  <span className="sr-only">English, Japanese, Thai — </span>
                  <span aria-hidden="true" className="word-rotator">
                    <span className="word-rotator-track">
                      <span>English</span>
                      <span>Japanese</span>
                      <span>Thai</span>
                      <span>English</span>
                    </span>
                  </span>
                </p>
                <p className="text-xs text-brand-navy/60">Translation, both ways</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Service index strip — turquoise band */}
      <nav aria-label="Service experiences" className="bg-brand-teal text-brand-navy">
        <Container className="flex flex-wrap items-center gap-x-10 gap-y-1 py-3">
          {SERVICES.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="group inline-flex min-h-11 items-center gap-3 text-sm font-extrabold tracking-wide uppercase transition-colors hover:text-brand-purple"
            >
              <span className="font-display text-base text-brand-purple">{service.index}</span>
              {service.name}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </Container>
      </nav>

      {/* Services — numbered index rows */}
      <section id="services" aria-labelledby="services-heading" className="bg-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading
            index="01"
            eyebrow="What we do"
            title="Three services, one studio"
            description="Each service has its own dedicated experience on this site — with its own navigation, work and enquiry path — presented within one studio and one standard of care."
          />
          <h2 id="services-heading" className="sr-only">
            Integrity Swift services
          </h2>

          <ul className="mt-14 border-t-2 border-brand-navy/10">
            {SERVICES.map((service) => (
              <li key={service.name} className="group relative border-b-2 border-brand-navy/10">
                <div aria-hidden="true" className={`absolute inset-y-0 left-0 w-2 ${service.bar}`} />
                <div className="grid gap-6 py-10 pl-8 sm:pl-12 lg:grid-cols-12 lg:items-center">
                  <p
                    aria-hidden="true"
                    className={`font-display text-6xl leading-none font-extrabold lg:col-span-2 ${service.numberClass}`}
                  >
                    {service.index}
                  </p>
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-3xl font-extrabold tracking-tight text-brand-navy">
                      {service.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-brand-navy/75">
                      {service.description}
                    </p>

                    {service.points.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-brand-navy/75">
                        {service.points.map((point, pointIndex) => (
                          <li key={point} className="flex items-center gap-3">
                            {pointIndex > 0 ? (
                              <span aria-hidden="true" className="font-extrabold text-brand-cyan-ink">/</span>
                            ) : null}
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-5">
                        <p className="text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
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
                  </div>
                  <div className="lg:col-span-4 lg:justify-self-end">
                    <Link
                      href={service.href}
                      className="wing-btn inline-flex min-h-11 items-center bg-brand-purple px-6 text-[0.9375rem] font-bold tracking-wide text-white transition-colors hover:bg-brand-teal hover:text-brand-navy"
                    >
                      Enter the experience
                      <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder — turquoise field */}
      <section id="founder" aria-labelledby="founder-heading" className="bg-brand-teal text-brand-navy">
        <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <MediaFrame
              src="/brand/founder-portrait.webp"
              alt="Portrait of Oluwatobiloba Bolarinwa, founder of Integrity Swift"
              width={896}
              height={1120}
              aspectClassName="aspect-[4/5]"
              accent="purple"
              captionClassName="font-medium text-brand-navy/80"
              caption="Oluwatobiloba Bolarinwa — Founder, Integrity Swift"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-purple" />
              Founder-led
            </p>
            <h2
              id="founder-heading"
              className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl"
            >
              Led personally, by its founder
            </h2>
            <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
              <span className="w-16 bg-brand-purple" />
              <span className="flex-1 bg-brand-navy" />
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy/85">
              Integrity Swift is led by its founder, Oluwatobiloba Bolarinwa.
              Every engagement is approached directly and personally — and the
              studio is structured to grow around that same standard of care.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusPill tone="purple">Founder-led studio</StatusPill>
              <StatusPill tone="navy">Design · Development · Translation</StatusPill>
            </div>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-brand-navy/75">
              The founder&rsquo;s full biography and professional experience
              live on the About page — using only verified details supplied
              by the founder.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about">More about the founder</Button>
              <Button href="/contact" variant="secondary">
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact — purple field */}
      <section id="contact" aria-labelledby="contact-heading" className="bg-brand-purple text-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading
            tone="light"
            index="02"
            eyebrow="Contact"
            title="Start a project"
            description="Tell us what you are looking to achieve — a new website, a redesign, development work, or a translation between English, Japanese and Thai. We reply using your preferred contact method."
          />
          <h3 id="contact-heading" className="sr-only">
            Send an enquiry
          </h3>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" variant="accent">
              Send an enquiry
            </Button>
            <Button href="/services" variant="inverse">
              Review the services
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-sm font-semibold">
            <li>
              <span className="mr-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                Email
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all text-white underline-offset-4 transition-colors hover:text-brand-teal hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            {CONTACT_PHONES.map((phone) => (
              <li key={phone.href}>
                <span className="mr-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                  {phone.label}
                </span>
                <a
                  href={phone.href}
                  className="text-white underline-offset-4 transition-colors hover:text-brand-teal hover:underline"
                >
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <span className="mr-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                WhatsApp
              </span>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline-offset-4 transition-colors hover:text-brand-teal hover:underline"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <span className="mr-2.5 text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
                WhatsApp UK
              </span>
              <a
                href={whatsappUkLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline-offset-4 transition-colors hover:text-brand-teal hover:underline"
              >
                {WHATSAPP_UK_DISPLAY}
              </a>
            </li>
          </ul>

          <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl font-extrabold tracking-tight">
              <span className="text-white">Integrity</span>{" "}
              <span className="text-brand-teal">Swift</span>
            </p>
            <p className="text-sm text-brand-ice/75">
              Built with Integrity. Designed for Progress.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
