import type { ReactNode } from "react";
import Link from "next/link";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "inverse"
  | "ink";

/*
 * Purple and turquoise lead: primary/accent swap between purple (white text)
 * and turquoise (Navy text) on hover. Square corners with a wing-cut chamfer
 * replace the generic soft-rounded button.
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-purple text-white hover:bg-brand-teal hover:text-brand-navy",
  accent:
    "bg-brand-teal text-brand-navy hover:bg-brand-purple hover:text-white",
  secondary:
    "border-2 border-brand-navy bg-transparent text-brand-navy hover:border-brand-purple hover:bg-brand-purple hover:text-white",
  inverse:
    "border-2 border-brand-teal bg-transparent text-white hover:bg-brand-teal hover:text-brand-navy",
  ink: "bg-brand-navy text-white hover:bg-brand-purple",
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
  const classes = `wing-btn inline-flex min-h-11 items-center justify-center px-6 text-[0.9375rem] font-bold tracking-wide transition-colors ${VARIANT_CLASSES[variant]} ${className}`;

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
