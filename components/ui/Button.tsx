import type { ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "accent" | "inverse";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-purple text-white hover:bg-brand-navy focus-visible:outline-brand-purple",
  secondary:
    "border border-brand-navy/30 bg-transparent text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white",
  accent: "bg-brand-teal text-brand-navy hover:bg-brand-purple hover:text-white",
  inverse:
    "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-navy",
};

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit";
}

/** Minimum 44px touch target, visible focus ring, WCAG-checked colour pairings. */
export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded px-6 text-[0.9375rem] font-semibold transition-colors ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
