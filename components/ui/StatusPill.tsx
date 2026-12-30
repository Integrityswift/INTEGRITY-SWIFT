import type { ReactNode } from "react";

type StatusTone = "purple" | "cyan" | "teal" | "navy" | "muted";

/* Sharp-cornered tags: purple/turquoise are filled and lead; cyan ink is used
   only as text on light surfaces for AA contrast. */
const TONE_CLASSES: Record<StatusTone, string> = {
  purple: "border-brand-purple bg-brand-purple text-white",
  cyan: "border-brand-cyan-ink bg-white text-brand-cyan-ink",
  teal: "border-brand-teal bg-brand-teal text-brand-navy",
  navy: "border-brand-navy bg-brand-navy text-white",
  muted: "border-brand-navy/30 bg-white text-brand-navy/80",
};

/** Small status/label tag used for content states (draft, pending, published…). */
export function StatusPill({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: StatusTone;
}) {
  return (
    <span
      className={`inline-flex items-center border-2 px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.12em] uppercase ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}
