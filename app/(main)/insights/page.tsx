import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles and guides from Integrity Swift on website design, website development and translation — published only when there is something genuinely useful to share.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          Insights
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
          Articles & guides
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-brand-navy/80">
          Practical writing on building better websites and communicating
          across languages — published when it&rsquo;s ready, not to fill
          space.
        </p>
      </div>

      <div className="mt-12">
        <EmptyState title="First articles coming soon">
          <p>
            The studio&rsquo;s insights section is in preparation. Articles
            will cover website design, development and translation topics in
            depth — written and approved by the founder.
          </p>
        </EmptyState>
      </div>

      <div className="mt-10">
        <Button href="/contact" variant="secondary">
          Ask us a question instead
        </Button>
      </div>
    </Container>
  );
}
