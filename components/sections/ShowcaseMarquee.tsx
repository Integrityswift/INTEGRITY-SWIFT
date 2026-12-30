import { Children, type ReactNode } from "react";

interface ShowcaseMarqueeProps {
  children: ReactNode;
  /** Accessible name for the strip. */
  ariaLabel: string;
  /** Screen-reader-only full listing of the flowing items. */
  srText?: string;
  /** Loop duration in seconds (longer lists need longer durations). */
  duration?: number;
  className?: string;
}

/**
 * Automated showcase strip (founder direction): tiles flow continuously
 * across the top of each service hero — platform names on Design,
 * programming languages on Development, language pairs on Translation.
 * Pure CSS loop (see .marquee-track in globals.css); pauses on hover and
 * is disabled for reduced-motion users by the global media query. The
 * duplicated half is aria-hidden so assistive tech hears each item once.
 */
export function ShowcaseMarquee({
  children,
  ariaLabel,
  srText,
  duration = 36,
  className = "",
}: ShowcaseMarqueeProps) {
  const tiles = Children.toArray(children);

  return (
    <div
      role="marquee"
      aria-label={ariaLabel}
      className={`marquee-paused relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      {srText ? <span className="sr-only">{srText}</span> : null}
      <div
        className="marquee-track flex w-max items-center gap-3 pr-3"
        style={{ animationDuration: `${duration}s` }}
      >
        {[...tiles, ...tiles].map((tile, index) => (
          <span
            key={index}
            className="shrink-0"
            aria-hidden={index >= tiles.length || undefined}
          >
            {tile}
          </span>
        ))}
      </div>
    </div>
  );
}
