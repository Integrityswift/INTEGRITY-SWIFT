import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  /** Oversized index numeral shown beside the heading (e.g. "01"). */
  index?: string;
  /** "dark" = navy type on light surfaces; "light" = white type on purple. */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Editorial section heading: oversized index numeral, turquoise square
 * bullet + tracked eyebrow, split turquoise/purple wing rule, strong
 * Manrope title. Deliberately asymmetrical — no centred template header.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div className={`max-w-3xl ${className}`}>
      <div className="flex items-start gap-4 sm:items-center sm:gap-6">
        {index ? (
          <span
            aria-hidden="true"
            className={`font-display text-5xl leading-none font-extrabold sm:text-6xl ${
              isLight ? "text-brand-teal" : "text-brand-purple"
            }`}
          >
            {index}
          </span>
        ) : null}
        <div>
          {eyebrow ? (
            <p
              className={`flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase ${
                isLight ? "text-brand-teal" : "text-brand-purple"
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 bg-brand-teal"
              />
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={`mt-3 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-5xl ${
              isLight ? "text-white" : "text-brand-navy"
            }`}
          >
            {title}
          </h2>
        </div>
      </div>

      <div aria-hidden="true" className="mt-6 flex h-1.5 w-28">
        <span className="w-16 bg-brand-teal" />
        <span className="flex-1 bg-brand-purple" />
      </div>

      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isLight ? "text-brand-ice/85" : "text-brand-navy/75"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
