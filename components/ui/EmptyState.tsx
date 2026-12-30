import type { ReactNode } from "react";

/**
 * Honest empty state for sections whose verified content has not been
 * published yet — never filled with invented material. Sharp-cornered panel
 * with the purple/turquoise wing stripe instead of a generic dashed card.
 */
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-2 border-brand-navy/15 bg-white">
      <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <p className="font-display text-xl font-extrabold tracking-tight text-brand-navy sm:text-2xl">
          {title}
        </p>
        {children ? (
          <div className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-brand-navy/70">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
