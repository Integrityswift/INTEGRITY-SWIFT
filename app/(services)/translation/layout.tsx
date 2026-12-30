import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Translation experience shell — calm editorial presentation on Ice with
 * Integrity Purple + turquoise accents and a turquoise footer. Distinct
 * from the gallery-led Design and grid-led Development experiences;
 * same shared backend.
 */
const TRANSLATION_NAV = [
  { label: "Overview", href: "/translation" },
  { label: "Languages & industries", href: "/translation#languages" },
  { label: "Language pairs", href: "/translation/language-pairs" },
  { label: "Solutions & samples", href: "/translation/samples" },
  { label: "Workflow & FAQs", href: "/translation#workflow" },
] as const;

export default function TranslationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-brand-ice">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <p className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-brand-purple">Translation</span>{" "}
            <span className="text-brand-navy">Services</span>
            <span className="mt-0.5 block text-[0.625rem] font-semibold tracking-[0.22em] text-brand-navy/55 uppercase">
              Integrity Swift
            </span>
          </p>
          <nav aria-label="Translation experience">
            <ul className="flex flex-wrap items-center gap-1.5">
              {TRANSLATION_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3.5 text-sm font-semibold text-brand-navy/80 transition-colors hover:bg-brand-purple hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div aria-hidden="true" className="swift-stripes h-2 w-full" />
      </header>
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <footer className="bg-brand-teal text-brand-navy">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <span className="font-bold text-brand-purple">Integrity Swift</span> — Translation Services
          </p>
          <p className="font-medium text-brand-navy/75">Built with Integrity. Designed for Progress.</p>
        </div>
      </footer>
    </div>
  );
}
