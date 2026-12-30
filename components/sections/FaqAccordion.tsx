export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ accordion built on native <details>/<summary> for reliable keyboard
 * and screen-reader behaviour without client JavaScript.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-extrabold tracking-tight text-brand-navy marker:hidden [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="shrink-0 text-2xl font-extrabold text-brand-purple transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-[0.9375rem] leading-relaxed text-brand-navy/80">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
