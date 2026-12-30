import type { ReactNode } from "react";

type StatusTone = "purple" | "cyan" | "teal" | "navy" | "muted";

const TONE_CLASSES: Record<StatusTone, string> = {
  purple: "border-brand-purple/30 bg-brand-purple/10 text-brand-purple",
  cyan: "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan-ink",
  teal: "border-brand-teal/60 bg-brand-teal/15 text-brand-navy",
  navy: "border-brand-navy/20 bg-brand-navy/5 text-brand-navy",
  muted: "border-brand-navy/15 bg-white text-brand-navy/70",
};

/** Small status/label pill used for content states (draft, pending, published…). */
export function StatusPill({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: StatusTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}
