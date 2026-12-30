import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Terms of Use (Draft)",
  description:
    "Draft terms of use for the Integrity Swift website.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          Terms of Use
        </h1>
        <StatusPill tone="teal">Draft — pending founder & legal approval</StatusPill>
      </div>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-brand-navy/85">
        <p>
          This draft sets out the terms for using the Integrity Swift
          website. It will be finalised and approved before launch.
        </p>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            About this website
          </h2>
          <p className="mt-2">
            This website presents Integrity Swift, a founder-led creative
            technology studio offering website design, website development
            and translation services. Content is provided for general
            information and does not constitute a binding offer.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            Enquiries & engagements
          </h2>
          <p className="mt-2">
            Submitting an enquiry form does not create a contract. Any
            engagement, scope, timeline and fees are agreed separately in
            writing before work begins.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            Accuracy
          </h2>
          <p className="mt-2">
            We aim for accurate, honest content. Portfolio items, case
            studies and testimonials are published only where they reflect
            genuine work and, where relevant, client consent.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            Intellectual property
          </h2>
          <p className="mt-2">
            The Integrity Swift name, logo and website content belong to the
            studio unless otherwise stated. Client material remains the
            property of the respective client and is used only as permitted.
          </p>
        </section>
      </div>
    </Container>
  );
}
