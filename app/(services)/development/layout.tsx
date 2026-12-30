import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Development experience shell — turquoise lead surface (Navy type) with
 * Integrity Purple accents. Shares backend/admin with the other
 * experiences; visually and structurally distinct from Design.
 */
const DEV_NAV = [
  { label: "Development overview", href: "/development" },
  { label: "Projects", href: "/development/work" },
  { label: "Platforms & solutions", href: "/development#platforms" },
  { label: "CRM & integrations", href: "/development#integrations" },
  { label: "Process & FAQs", href: "/development#process" },
] as const;

export default function DevelopmentLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-brand-teal text-brand-navy shadow-[0_3px_0_0_var(--color-brand-purple)]">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex bg-white px-2.5 py-1.5">
              <Image
                src="/brand/logo-transparent.png"
                alt="Integrity Swift"
                width={484}
                height={169}
                priority
                className="h-8 w-auto"
              />
            </span>
            <p className="font-display text-lg font-extrabold tracking-tight">
              <span className="text-brand-navy">Website</span>{" "}
              <span className="text-brand-purple">Development</span>
              <span className="mt-0.5 block text-[0.625rem] font-semibold tracking-[0.22em] text-brand-navy/60 uppercase">
                Integrity Swift
              </span>
            </p>
          </div>
          <nav aria-label="Development experience">
            <ul className="flex flex-wrap items-center gap-1.5">
              {DEV_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3.5 text-sm font-semibold text-brand-navy/85 transition-colors hover:bg-brand-purple hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
      <footer className="bg-brand-purple text-brand-ice">
        <div aria-hidden="true" className="swift-stripes h-2 w-full" />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-brand-ice/80 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <span className="font-semibold text-white">Integrity</span>{" "}
            <span className="font-semibold text-brand-teal">Swift</span> — Website Development
          </p>
          <p>Built with Integrity. Designed for Progress.</p>
        </div>
      </footer>
    </div>
  );
}
