import type { ReactNode } from "react";
import type { ContentStatus, EnquiryStatus } from "@/types/database";

/** Shared admin form styling — sharp corners, navy borders, purple focus. */
export const inputClassName =
  "w-full border-2 border-brand-navy/20 bg-white px-3.5 py-2.5 text-[0.9375rem] leading-relaxed text-brand-navy placeholder:text-brand-navy/35 focus:border-brand-purple focus:outline-none";

export const labelClassName =
  "block text-xs font-bold tracking-[0.14em] text-brand-navy/70 uppercase";

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className={labelClassName}>
        {label}
      </label>
      {children}
      {hint ? (
        <p className="text-xs leading-relaxed text-brand-navy/55">{hint}</p>
      ) : null}
    </div>
  );
}

export function FormError({ error }: { error?: string | null }) {
  if (!error) return null;
  return (
    <p
      role="alert"
      className="border-2 border-red-800 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
    >
      {error}
    </p>
  );
}

export type StatusTone = "purple" | "cyan" | "teal" | "navy" | "muted";

/** Governance workflow colours: published stands out, pending-review calls for attention. */
export function contentStatusTone(status: ContentStatus): StatusTone {
  switch (status) {
    case "published":
      return "teal";
    case "pending_review":
      return "purple";
    case "archived":
      return "navy";
    default:
      return "muted";
  }
}

export function contentStatusLabel(status: ContentStatus): string {
  switch (status) {
    case "pending_review":
      return "Pending review";
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
}

export function enquiryStatusTone(status: EnquiryStatus): StatusTone {
  switch (status) {
    case "new":
      return "purple";
    case "in_progress":
      return "cyan";
    case "resolved":
      return "teal";
    default:
      return "navy";
  }
}

export const ENQUIRY_STATUS_FILTERS: {
  label: string;
  value: EnquiryStatus | null;
}[] = [
  { label: "All", value: null },
  { label: "New", value: "new" },
  { label: "In progress", value: "in_progress" },
  { label: "Resolved", value: "resolved" },
  { label: "Spam", value: "spam" },
];

export function enquiryStatusLabel(status: EnquiryStatus): string {
  switch (status) {
    case "in_progress":
      return "In progress";
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
}

const SERVICE_LABELS: Record<string, string> = {
  general: "General",
  "website-design": "Website Design",
  "website-development": "Website Development",
  translation: "Translation",
  other: "Other",
};

export function serviceLabel(slug: string): string {
  return SERVICE_LABELS[slug] ?? slug;
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
