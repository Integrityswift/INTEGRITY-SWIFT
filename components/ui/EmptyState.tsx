import type { ReactNode } from "react";

/**
 * Honest empty state for sections whose verified content has not been
 * published yet — never filled with invented material.
 */
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-brand-navy/25 bg-white px-6 py-10 text-center sm:px-10">
      <p className="font-display text-lg font-bold text-brand-navy">{title}</p>
      {children ? (
        <div className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-brand-navy/70">
          {children}
        </div>
      ) : null}
    </div>
  );
}
