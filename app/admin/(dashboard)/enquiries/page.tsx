import Link from "next/link";
import {
  ENQUIRY_STATUS_FILTERS,
  enquiryStatusLabel,
  enquiryStatusTone,
  formatDateTime,
  serviceLabel,
} from "@/components/admin/fields";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryRow, EnquiryStatus } from "@/types/database";

const VALID_STATUSES: EnquiryStatus[] = ["new", "in_progress", "resolved", "spam"];

interface EnquiriesPageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function AdminEnquiriesPage({
  searchParams,
}: EnquiriesPageProps) {
  const { status: statusParam } = await searchParams;
  const activeStatus = VALID_STATUSES.includes(
    statusParam as EnquiryStatus,
  )
    ? (statusParam as EnquiryStatus)
    : null;

  let enquiries: EnquiryRow[] = [];
  let databaseError = false;

  try {
    const supabase = await createClient();
    let query = supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (activeStatus) {
      query = query.eq("status", activeStatus);
    }

    const { data, error } = await query;
    if (error) {
      databaseError = true;
    } else {
      enquiries = (data ?? []) as EnquiryRow[];
    }
  } catch {
    databaseError = true;
  }

  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin · Inbox
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
        Enquiries
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Messages sent through the website contact form and service pages.
        Open an enquiry to reply context and update its status.
      </p>

      <nav aria-label="Filter enquiries by status" className="mt-8 flex flex-wrap gap-2">
        {ENQUIRY_STATUS_FILTERS.map((filter) => {
          const isActive =
            filter.value === null
              ? activeStatus === null
              : activeStatus === filter.value;
          return (
            <Link
              key={filter.label}
              href={
                filter.value === null
                  ? "/admin/enquiries"
                  : `/admin/enquiries?status=${filter.value}`
              }
              aria-current={isActive ? "true" : undefined}
              className={`inline-flex min-h-11 items-center border-2 px-4 text-sm font-bold transition-colors ${
                isActive
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-brand-navy/25 bg-white text-brand-navy hover:border-brand-purple hover:text-brand-purple"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      {databaseError ? (
        <p
          role="alert"
          className="mt-8 border-2 border-brand-navy bg-white px-5 py-4 text-sm leading-relaxed text-brand-navy/80"
        >
          <strong className="text-brand-navy">Couldn&apos;t load enquiries.</strong>{" "}
          The database could not be reached from this environment. On the
          deployed website this inbox will load normally.
        </p>
      ) : enquiries.length > 0 ? (
        <ul className="mt-8 border-t-2 border-brand-navy/10">
          {enquiries.map((enquiry) => (
            <li key={enquiry.id} className="border-b-2 border-brand-navy/10">
              <Link
                href={`/admin/enquiries/${enquiry.id}`}
                className="group grid items-center gap-2 py-5 sm:grid-cols-12"
              >
                <span className="sm:col-span-3">
                  <span className="block font-display text-base font-extrabold tracking-tight text-brand-navy group-hover:text-brand-purple">
                    {enquiry.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-brand-navy/60">
                    {enquiry.email}
                  </span>
                </span>
                <span className="text-sm font-medium text-brand-navy/75 sm:col-span-2">
                  {serviceLabel(enquiry.service_interest)}
                </span>
                <span className="line-clamp-2 text-sm leading-relaxed text-brand-navy/65 sm:col-span-4">
                  {enquiry.message}
                </span>
                <span className="text-sm text-brand-navy/60 sm:col-span-2">
                  {formatDateTime(enquiry.created_at)}
                </span>
                <span className="sm:col-span-1 sm:justify-self-end">
                  <StatusPill tone={enquiryStatusTone(enquiry.status)}>
                    {enquiryStatusLabel(enquiry.status)}
                  </StatusPill>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 max-w-2xl leading-relaxed text-brand-navy/70">
          {activeStatus
            ? `No enquiries with status "${enquiryStatusLabel(activeStatus).toLowerCase()}".`
            : "No enquiries yet. New website enquiries will appear here."}
        </p>
      )}
    </div>
  );
}
