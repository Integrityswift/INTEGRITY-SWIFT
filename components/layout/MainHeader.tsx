"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Main site header — light (white) surface so the full purple + turquoise
 * official logo shows with its transparent background (founder direction).
 * Purple/turquoise wing stripe closes the header.
 */
export function MainHeader() {
  const [open, setOpen] = useState(false);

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
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex min-h-11 items-center border-2 border-brand-navy/40 px-4 text-sm font-bold text-brand-navy md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-brand-navy/10 md:hidden"
        >
          <ul className="mx-auto w-full max-w-7xl px-5 py-3 sm:px-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-semibold text-brand-navy transition-colors hover:text-brand-purple"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div aria-hidden="true" className="swift-stripes h-1.5 w-full" />
    </header>
  );
}
