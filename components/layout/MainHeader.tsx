import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
] as const;

/**
 * Main site header — light (white) surface so the full purple + turquoise
 * official logo shows with its transparent background (founder direction).
 * Navigation pages sit in the header at every screen size: inline on
 * desktop, as a horizontally scrollable row on mobile. Purple/turquoise
 * wing stripe closes the header.
 */
export function MainHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white text-brand-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          href="/"
          aria-label="Integrity Swift — home"
          className="inline-flex"
        >
          <Image
            src="/brand/logo-transparent.png"
            alt=""
            width={484}
            height={169}
            priority
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold tracking-wide text-brand-navy/80 transition-colors hover:text-brand-purple"
                >
                  <span className="sr-only">{link.label}</span>
                  <span aria-hidden="true" className="roll-link">
                    <span className="roll-inner">
                      <span>{link.label}</span>
                      <span>{link.label}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="wing-btn inline-flex min-h-11 items-center bg-brand-purple px-5 text-sm font-bold text-white transition-colors hover:bg-brand-teal hover:text-brand-navy"
              >
                Let&apos;s Connect
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile navigation — always visible in the header, scrolls sideways */}
      <nav
        aria-label="Primary mobile"
        className="border-t border-brand-navy/10 md:hidden"
      >
        <ul className="mx-auto flex w-full max-w-7xl gap-1 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.label} className="shrink-0">
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center px-3 text-sm font-semibold whitespace-nowrap text-brand-navy/80 transition-colors hover:text-brand-purple"
              >
                <span className="sr-only">{link.label}</span>
                <span aria-hidden="true" className="roll-link">
                  <span className="roll-inner">
                    <span>{link.label}</span>
                    <span>{link.label}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="shrink-0">
            <Link
              href="/contact"
              className="wing-btn inline-flex min-h-11 items-center bg-brand-purple px-4 text-sm font-bold whitespace-nowrap text-white"
            >
              Let&apos;s Connect
            </Link>
          </li>
        </ul>
      </nav>

      <div aria-hidden="true" className="swift-stripes h-1.5 w-full" />
    </header>
  );
}
