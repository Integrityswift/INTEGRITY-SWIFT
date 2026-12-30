import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
}

/** Editorial section heading: small tracked eyebrow, strong Manrope title, measured copy. */
export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-purple uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance text-brand-navy sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-brand-navy/75 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
