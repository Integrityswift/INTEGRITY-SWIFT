import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import {
  CONTACT_EMAIL,
  CONTACT_PHONES,
  WHATSAPP_DISPLAY,
  WHATSAPP_UK_DISPLAY,
  whatsappUkLink,
  whatsappLink,
} from "@/lib/data/contact";
import {
  SERVICE_INTERESTS,
  SERVICE_LABELS,
  type ServiceInterest,
} from "@/lib/validation/enquiry";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Integrity Swift about website design, website development or translation services (English, Japanese and Thai).",
  alternates: { canonical: "/contact" },
};

function resolveService(value: string | string[] | undefined): ServiceInterest {
  const candidate = Array.isArray(value) ? value[0] : value;
  return SERVICE_INTERESTS.includes(candidate as ServiceInterest)
    ? (candidate as ServiceInterest)
    : "general";
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const service = resolveService(params.service);

  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
          Contact
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
          Tell us about your project
        </h1>
        <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
          <span className="w-16 bg-brand-teal" />
          <span className="flex-1 bg-brand-purple" />
        </div>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Whether it&rsquo;s a new website, a redesign, development work or a
          translation (English ↔ Japanese, English ↔ Thai, Japanese ↔ Thai) —
          send a few details and we&rsquo;ll take it from there.
          {service !== "general" ? (
            <>
              {" "}
              You&rsquo;re enquiring about{" "}
              <strong className="text-brand-navy">{SERVICE_LABELS[service]}</strong>.
            </>
          ) : null}
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-2 border-brand-navy bg-white px-5 py-4">
          <p className="text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            Email
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 block font-display text-sm font-bold break-all text-brand-navy transition-colors hover:text-brand-purple"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        {CONTACT_PHONES.map((phone) => (
          <div
            key={phone.href}
            className="border-2 border-brand-navy bg-white px-5 py-4"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
              Phone · {phone.label}
            </p>
            <a
              href={phone.href}
              className="mt-2 block font-display text-sm font-bold text-brand-navy transition-colors hover:text-brand-purple"
            >
              {phone.display}
            </a>
          </div>
        ))}
        <div className="border-2 border-brand-navy bg-white px-5 py-4">
          <p className="text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            WhatsApp
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block font-display text-sm font-bold text-brand-navy transition-colors hover:text-brand-purple"
          >
            {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-1 text-xs text-brand-navy/60">
            Nigeria — tap to chat
          </p>
          <a
            href={whatsappUkLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block font-display text-sm font-bold text-brand-navy transition-colors hover:text-brand-purple"
          >
            {WHATSAPP_UK_DISPLAY}
          </a>
          <p className="mt-1 text-xs text-brand-navy/60">
            United Kingdom — tap to chat
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="border-2 border-brand-navy bg-white lg:col-span-7">
        <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <EnquiryForm initialService={service} />
        </div>
        </div>
        <div className="lg:col-span-5">
          <SiteImage
            image="studioDiscussion"
            accent="purple"
            aspectClassName="aspect-[4/5]"
          />
          <figure className="mt-6 border-2 border-brand-navy bg-white p-5 text-center">
            <Image
              src="/images/whatsapp-qr.png"
              alt="QR code to start a WhatsApp chat with Integrity Swift"
              width={360}
              height={360}
              className="mx-auto h-auto w-40"
            />
            <figcaption className="mt-3 font-display text-sm font-bold text-brand-navy">
              Scan to chat on WhatsApp
            </figcaption>
          </figure>
        </div>
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-brand-navy/60">
        Enquiries are stored securely and only used to respond to your
        message. See our{" "}
        <a
          href="/privacy"
          className="font-medium text-brand-cyan-ink underline underline-offset-2"
        >
          privacy notice
        </a>
        .
      </p>
    </Container>
  );
}
