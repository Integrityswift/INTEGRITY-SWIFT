import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Shared services shell for the three service experiences.
 * Every service page shows a persistent "Back to Integrity Swift" link and
 * a compact service switcher on a turquoise bar; each experience adds its
 * own sub-navigation and visual identity in its nested layout.
 */
const SERVICE_SWITCHER = [
  { label: "Design", href: "/design" },
  { label: "Development", href: "/development" },
  { label: "Translation", href: "/translation" },
] as const;

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <div className="bg-brand-teal px-5 text-brand-navy sm:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 py-2.5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-extrabold tracking-wide transition-colors hover:text-brand-purple"
            aria-label="Back to Integrity Swift main site"
          >
            <span aria-hidden="true" className="mr-2">←</span>
            Back to Integrity Swift
          </Link>

          <nav aria-label="Service experiences">
            <ul className="flex flex-wrap items-center gap-1.5">
              {SERVICE_SWITCHER.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-11 items-center px-3.5 text-sm font-bold text-brand-navy/85 transition-colors hover:bg-brand-purple hover:text-white"
                  >
                    <span className="sr-only">{service.label}</span>
                    <span aria-hidden="true" className="roll-link">
                      <span className="roll-inner">
                        <span>{service.label}</span>
                        <span>{service.label}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
