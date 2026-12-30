import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Development experience shell — structured, engineering-led presentation,
 * Midnight Navy + Swift Cyan lead. Shares backend/admin with the other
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
      <header className="border-b-2 border-brand-cyan bg-brand-navy text-brand-ice">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <p className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-white">Website</span>{" "}
            <span className="text-brand-teal">Development</span>
            <span className="mt-0.5 block text-[0.625rem] font-semibold tracking-[0.22em] text-brand-ice/55 uppercase">
              Integrity Swift
            </span>
          </p>
          <nav aria-label="Development experience">
            <ul className="flex flex-wrap items-center gap-1.5">
              {DEV_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded px-3.5 text-sm font-medium text-brand-ice/80 transition-colors hover:bg-white/10 hover:text-white"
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
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-brand-ice/65 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <span className="font-semibold text-brand-teal">Integrity Swift</span> — Website Development
          </p>
          <p>Built with Integrity. Designed for Progress.</p>
        </div>
      </footer>
    </div>
  );
}
