import { notFound } from "next/navigation";
import { EnquiryUpdateForm } from "@/components/admin/EnquiryUpdateForm";
import {
  enquiryStatusLabel,
  enquiryStatusTone,
  formatDateTime,
  serviceLabel,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryRow } from "@/types/database";

interface EnquiryDetailPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}

export default async function EnquiryDetailPage({
  params,
  searchParams,
}: EnquiryDetailPageProps) {
  const { id } = await params;
  const { saved } = await searchParams;

  let enquiry: EnquiryRow | null = null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .eq("id", id)
      .single();
    if (!error) {
      enquiry = data as EnquiryRow;
    }
  } catch {
    enquiry = null;
  }

  if (!enquiry) {
    notFound();
  }

  const details: { label: string; value: string; href?: string }[] = [
    { label: "Name", value: enquiry.name },
    {
      label: "Email",
      value: enquiry.email,
      href: `mailto:${enquiry.email}`,
    },
    ...(enquiry.phone
      ? [
          {
            label: "Phone",
            value: enquiry.phone,
            href: `tel:${enquiry.phone}`,
          },
        ]
      : []),
    {
      label: "Service interest",
      value: `${serviceLabel(enquiry.service_interest)} (${enquiry.service_interest})`,
    },
    ...(enquiry.budget_range
      ? [{ label: "Budget range", value: enquiry.budget_range }]
      : []),
    {
      label: "Preferred contact",
      value:
        enquiry.preferred_contact_method === "phone" ? "Phone" : "Email",
    },
    ...(enquiry.source_path
      ? [{ label: "Sent from page", value: enquiry.source_path }]
      : []),
    { label: "Received", value: formatDateTime(enquiry.created_at) },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Button href="/admin/enquiries" variant="secondary" className="px-4">
          ← All enquiries
        </Button>
        <StatusPill tone={enquiryStatusTone(enquiry.status)}>
          {enquiryStatusLabel(enquiry.status)}
        </StatusPill>
      </div>

      {saved ? (
        <p
          role="status"
          className="mt-8 border-2 border-brand-teal bg-white px-5 py-4 text-sm font-medium text-brand-navy"
        >
          Changes saved.
        </p>
      ) : null}

      <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
        {enquiry.name}
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
            Message
          </h2>
          <div className="mt-3 border-2 border-brand-navy bg-white px-6 py-6">
            <p className="leading-relaxed whitespace-pre-line text-brand-navy/85">
              {enquiry.message}
            </p>
          </div>

          <h2 className="mt-10 text-xs font-bold tracking-[0.16em] text-brand-navy/60 uppercase">
            Details
          </h2>
          <dl className="mt-3 border-t-2 border-brand-navy/10">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="grid gap-1 border-b-2 border-brand-navy/10 py-3.5 sm:grid-cols-12"
              >
                <dt className="text-sm font-bold text-brand-navy/60 sm:col-span-3">
                  {detail.label}
                </dt>
                <dd className="text-sm text-brand-navy sm:col-span-9">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="font-medium text-brand-cyan-ink underline underline-offset-2"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="border-2 border-brand-navy bg-white px-6 py-6">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-brand-navy">
              Manage enquiry
            </h2>
            <div className="mt-6">
              <EnquiryUpdateForm enquiry={enquiry} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
