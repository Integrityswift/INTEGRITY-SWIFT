import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Design experience shell — gallery-led presentation, Integrity Purple lead,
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
      <header className="border-b-2 border-brand-purple bg-brand-ice">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <p className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-brand-purple">Website</span>{" "}
            <span className="text-brand-navy">Design</span>
            <span className="mt-0.5 block text-[0.625rem] font-semibold tracking-[0.22em] text-brand-navy/55 uppercase">
              Integrity Swift
            </span>
          </p>
          <nav aria-label="Design experience">
            <ul className="flex flex-wrap items-center gap-1.5">
              {DESIGN_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded px-3.5 text-sm font-medium text-brand-navy/80 transition-colors hover:bg-brand-purple/10 hover:text-brand-purple"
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
      <footer className="bg-brand-navy text-brand-ice">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-brand-ice/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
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
