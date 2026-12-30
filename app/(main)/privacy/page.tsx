import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = {
  title: "Privacy Notice (Draft)",
  description:
    "Draft privacy notice for Integrity Swift — how enquiry details are handled.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          Privacy Notice
        </h1>
        <StatusPill tone="teal">Draft — pending founder & legal approval</StatusPill>
      </div>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-brand-navy/85">
        <p>
          This draft explains, in plain terms, how Integrity Swift handles
          personal information submitted through this website. It will be
          finalised and approved before launch.
        </p>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            What we collect
          </h2>
          <p className="mt-2">
            When you send an enquiry, we store the details you provide —
            your name, email address, optional phone number, the service you
            are interested in, your message, and your preferred contact
            method. We also record a hashed version of your IP address and a
            timestamp, solely to prevent spam and abuse of the form.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            How we use it
          </h2>
          <p className="mt-2">
            Your details are used only to respond to your enquiry and to
            manage any project that follows from it. We do not sell personal
            information, and we do not add enquirers to marketing lists
            without separate consent.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            Where it is stored
          </h2>
          <p className="mt-2">
            Enquiries are stored in our database (Supabase) with restricted,
            access-controlled storage. Confidential client material is never
            published publicly, and translation documents are handled only as
            needed to complete the work.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-brand-navy">
            Your rights
          </h2>
          <p className="mt-2">
            You may ask us at any time what information we hold about you, or
            ask us to correct or delete it. Contact details for privacy
            requests will be published with the final notice.
          </p>
        </section>
      </div>
    </Container>
  );
}
