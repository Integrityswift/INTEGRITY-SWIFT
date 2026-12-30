import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Website Development — Coming Soon",
  description:
    "The Integrity Swift development experience is in preparation. Website development enquiries are welcome now.",
  robots: { index: false, follow: true },
};

/** Placeholder until the full Sprint 5 development experience. */
export default function DevelopmentPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Container className="py-12 sm:py-16 lg:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Website Development" },
          ]}
        />
        <div className="mt-10 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-cyan-ink uppercase">
            Website Development · Integrity Swift
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-balance text-brand-navy sm:text-5xl">
            The development experience is being built
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
            A dedicated, engineering-led experience — capabilities,
            platforms, filtered portfolio and process — arrives in the next
            sprint. Development enquiries are welcome in the meantime.
          </p>
        </div>
        <div className="mt-10 max-w-3xl">
          <EmptyState title="Coming next: website development">
            <p>
              Next.js, React, WordPress, Wix, Wix Studio, Shopify,
              Squarespace and GoDaddy development — with integrations,
              performance and maintenance covered in depth.
            </p>
          </EmptyState>
        </div>
        <div className="mt-10">
          <Button href="/contact?service=website-development">
            Enquire about development
          </Button>
        </div>
      </Container>
    </main>
  );
}
