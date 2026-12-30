import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

const SERVICES = [
  { label: "Website Design", href: "/design" },
  { label: "Website Development", href: "/development" },
  { label: "Translation Services", href: "/translation" },
] as const;

/** Main site footer — purple surface, turquoise wing stripe, oversized outlined wordmark. */
export function MainFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-brand-purple text-brand-ice">
      <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pt-14 sm:px-8 md:grid-cols-3">
        <div>
          <span className="inline-flex bg-white px-3 py-2">
            <Image
              src="/brand/logo-transparent.png"
              alt="Integrity Swift"
              width={484}
              height={169}
              className="h-11 w-auto sm:h-12"
            />
          </span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-ice/75">
            Built with Integrity. Designed for Progress.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-brand-ice/85 transition-colors hover:text-brand-teal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-brand-teal uppercase">
            Services
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="text-brand-ice/85 transition-colors hover:text-brand-teal"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="ghost-outline ghost-outline-white mt-10 px-5 font-display text-[11.5vw] leading-[0.85] font-extrabold tracking-tight whitespace-nowrap select-none sm:px-8"
      >
        INTEGRITY SWIFT
      </p>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-5 py-5 text-xs text-brand-ice/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Integrity Swift. All rights reserved.</p>
          <p>Founder-led creative technology studio.</p>
        </div>
      </div>
    </footer>
  );
}
