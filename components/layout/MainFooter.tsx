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
  { label: "Website Design", href: "/services#design" },
  { label: "Website Development", href: "/services#development" },
  { label: "Translation Services", href: "/services#translation" },
] as const;

export function MainFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-brand-ice">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-white">Integrity</span>{" "}
            <span className="text-brand-teal">Swift</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-ice/70">
            Built with Integrity. Designed for Progress.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-ice/60 uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-brand-ice/85 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-ice/60 uppercase">
            Services
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="text-brand-ice/85 transition-colors hover:text-white"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-5 text-xs text-brand-ice/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Integrity Swift. All rights reserved.</p>
          <p>Founder-led creative technology studio.</p>
        </div>
      </div>
    </footer>
  );
}
