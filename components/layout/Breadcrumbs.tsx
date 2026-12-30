import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

type BreadcrumbTone = "default" | "light" | "onTeal";

const TONE_CLASSES: Record<
  BreadcrumbTone,
  { list: string; link: string; current: string; separator: string }
> = {
  default: {
    list: "text-brand-navy/70",
    link: "text-brand-cyan-ink hover:text-brand-purple",
    current: "font-semibold text-brand-navy",
    separator: "text-brand-navy/40",
  },
  light: {
    list: "text-brand-ice/80",
    link: "text-brand-teal hover:text-white",
    current: "font-semibold text-white",
    separator: "text-white/50",
  },
  onTeal: {
    list: "text-brand-navy/75",
    link: "text-brand-purple hover:text-brand-navy",
    current: "font-semibold text-brand-navy",
    separator: "text-brand-navy/50",
  },
};

/**
 * Accessible breadcrumb trail. `tone` adapts contrast to the surface it
 * sits on (light surfaces, purple bands, turquoise bands).
 */
export function Breadcrumbs({
  items,
  tone = "default",
}: {
  items: BreadcrumbItem[];
  tone?: BreadcrumbTone;
}) {
  const classes = TONE_CLASSES[tone];

  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${classes.list}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className={classes.separator}>
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`font-medium underline-offset-4 hover:underline ${classes.link}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={classes.current}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
