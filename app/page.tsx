const SERVICES = [
  {
    name: "Website Design",
    accent: "border-brand-purple",
    description:
      "Bespoke website design across leading platforms, shaped around each business and its audience.",
  },
  {
    name: "Website Development",
    accent: "border-brand-cyan",
    description:
      "Robust, maintainable website development with clean code and thoughtful integrations.",
  },
  {
    name: "Translation Services",
    accent: "border-brand-violet",
    description:
      "Professional translation and localisation, delivered with care for meaning, tone and context.",
  },
] as const;

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24 sm:px-8">
        <p className="text-xs font-medium tracking-[0.18em] text-brand-purple uppercase">
          Integrity Swift · Creative Technology Studio
        </p>
        <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-balance text-brand-navy sm:text-6xl">
          Built with Integrity. Designed for Progress.
        </h1>
        <div className="mt-8 h-1 w-16 bg-brand-cyan" aria-hidden="true" />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-brand-navy/80">
          Integrity Swift is a creative technology studio led by founder
          Oluwatobiloba Bolarinwa, offering website design, website
          development and translation services.
        </p>

        <ul className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className={`border-t-2 ${service.accent} pt-5`}
            >
              <h2 className="font-display text-lg font-bold text-brand-navy">
                {service.name}
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-navy/75">
                {service.description}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-20 border-t border-brand-navy/10 pt-6 text-sm text-brand-navy/60">
          Project foundation in place. The full website is built sprint by
          sprint — design system, content and administration follow.
        </p>
      </main>

      <footer className="bg-brand-navy text-brand-ice">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display font-bold tracking-tight">
            Integrity Swift
          </p>
          <p className="text-brand-ice/70">
            © {year} Integrity Swift. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
