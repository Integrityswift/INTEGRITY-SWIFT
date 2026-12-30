import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Design experience shell — Integrity Purple lead with turquoise accents,
 * its own sub-navigation. Shares backend/admin with the other experiences.
 */
const DESIGN_NAV = [
  { label: "Design overview", href: "/design" },
  { label: "Design work", href: "/design/work" },
  { label: "Platforms", href: "/design#platforms" },
  { label: "Process & FAQs", href: "/design#process" },
] as const;

export default function DesignLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-brand-purple text-white shadow-[0_3px_0_0_var(--color-brand-teal)]">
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
              <span className="text-white">Website</span>{" "}
              <span className="text-brand-teal">Design</span>
              <span className="mt-0.5 block text-[0.625rem] font-semibold tracking-[0.22em] text-brand-ice/70 uppercase">
                Integrity Swift
              </span>
            </p>
          </div>
          <nav aria-label="Design experience">
            <ul className="flex flex-wrap items-center gap-1.5">
              {DESIGN_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3.5 text-sm font-semibold text-brand-ice/85 transition-colors hover:bg-white/10 hover:text-brand-teal"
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
            <span className="font-semibold text-brand-teal">Swift</span> — Website Design
          </p>
          <p>Built with Integrity. Designed for Progress.</p>
        </div>
      </footer>
    </div>
  );
}
