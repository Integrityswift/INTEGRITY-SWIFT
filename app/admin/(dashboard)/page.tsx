import Link from "next/link";
import {
  contentStatusLabel,
  enquiryStatusLabel,
  enquiryStatusTone,
  formatDateTime,
  serviceLabel,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { ContentStatus, EnquiryRow } from "@/types/database";

type StatusCounts = Record<ContentStatus, number>;

const EMPTY_COUNTS: StatusCounts = {
  draft: 0,
  pending_review: 0,
  published: 0,
  archived: 0,
};

function countByStatus(rows: { status: string }[]): StatusCounts {
  const counts = { ...EMPTY_COUNTS };
  for (const row of rows) {
    if (row.status in counts) {
      counts[row.status as ContentStatus] += 1;
    }
  }
  return counts;
}

function StatCard({
  label,
  value,
  href,
  note,
}: {
  label: string;
  value: number | null;
  href: string;
  note: string;
}) {
  return (
    <Link
      href={href}
      className="group border-2 border-brand-navy bg-white px-6 py-6 transition-colors hover:border-brand-purple"
    >
      <p className="font-display text-4xl leading-none font-extrabold text-brand-purple group-hover:text-brand-navy">
        {value === null ? "—" : value}
      </p>
      <p className="mt-3 text-xs font-bold tracking-[0.16em] text-brand-navy/70 uppercase">
        {label}
      </p>
      <p className="mt-1.5 text-sm text-brand-navy/60">{note}</p>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  let projectCounts: StatusCounts = EMPTY_COUNTS;
  let articleCounts: StatusCounts = EMPTY_COUNTS;
  let newEnquiries: number | null = null;
  let recentEnquiries: EnquiryRow[] = [];
  let databaseError = false;

  try {
    const supabase = await createClient();
    const [projectsRes, articlesRes, enquiriesRes, recentRes] =
      await Promise.all([
        supabase.from("projects").select("status"),
        supabase.from("articles").select("status"),
        supabase.from("enquiries").select("status"),
        supabase
          .from("enquiries")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

    if (projectsRes.error || articlesRes.error || enquiriesRes.error) {
      databaseError = true;
    } else {
      projectCounts = countByStatus(projectsRes.data ?? []);
      articleCounts = countByStatus(articlesRes.data ?? []);
      newEnquiries = (enquiriesRes.data ?? []).filter(
        (row) => row.status === "new",
      ).length;
      recentEnquiries = (recentRes.data ?? []) as EnquiryRow[];
    }
  } catch {
    databaseError = true;
  }

  const pendingReview =
    projectCounts.pending_review + articleCounts.pending_review;

  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin dashboard
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
        Studio overview
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Manage the portfolio and Insights from here. Content moves through
        the governance workflow — draft, pending review, then published —
        and only published entries appear on the public website.
      </p>

      {databaseError ? (
        <p
          role="alert"
          className="mt-8 border-2 border-brand-navy bg-white px-5 py-4 text-sm leading-relaxed text-brand-navy/80"
        >
          <strong className="text-brand-navy">Live counts unavailable.</strong>{" "}
          The database could not be reached from this environment, so figures
          below may be incomplete. On the deployed website this notice will
          not appear.
        </p>
      ) : null}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Published projects"
          value={databaseError ? null : projectCounts.published}
          href="/admin/projects"
          note={`${projectCounts.draft} draft · ${projectCounts.archived} archived`}
        />
        <StatCard
          label="Pending review"
          value={databaseError ? null : pendingReview}
          href="/admin/articles"
          note="Projects + articles awaiting checks"
        />
        <StatCard
          label="Published articles"
          value={databaseError ? null : articleCounts.published}
          href="/admin/articles"
          note={`${articleCounts.draft} draft · ${articleCounts.archived} archived`}
        />
        <StatCard
          label="New enquiries"
          value={newEnquiries}
          href="/admin/enquiries"
          note="Waiting for a first reply"
        />
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="/admin/projects/new">New project</Button>
        <Button href="/admin/articles/new" variant="accent">
          New article
        </Button>
        <Button href="/admin/enquiries" variant="secondary">
          Open enquiries inbox
        </Button>
      </div>

      <section aria-labelledby="recent-enquiries-heading" className="mt-16">
        <h2
          id="recent-enquiries-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-brand-navy"
        >
          Recent enquiries
        </h2>
        {recentEnquiries.length > 0 ? (
          <ul className="mt-6 border-t-2 border-brand-navy/10">
            {recentEnquiries.map((enquiry) => (
              <li key={enquiry.id} className="border-b-2 border-brand-navy/10">
                <Link
                  href={`/admin/enquiries/${enquiry.id}`}
                  className="group grid items-center gap-2 py-4 sm:grid-cols-12"
                >
                  <span className="font-bold text-brand-navy group-hover:text-brand-purple sm:col-span-3">
                    {enquiry.name}
                  </span>
                  <span className="text-sm text-brand-navy/70 sm:col-span-3">
                    {serviceLabel(enquiry.service_interest)}
                  </span>
                  <span className="text-sm text-brand-navy/60 sm:col-span-3">
                    {formatDateTime(enquiry.created_at)}
                  </span>
                  <span className="sm:col-span-3 sm:justify-self-end">
                    <StatusPill tone={enquiryStatusTone(enquiry.status)}>
                      {enquiryStatusLabel(enquiry.status)}
                    </StatusPill>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-navy/70">
            {databaseError
              ? "Recent enquiries could not be loaded in this environment."
              : "No enquiries yet. New website enquiries will appear here and in the enquiries inbox."}
          </p>
        )}
      </section>

      <p className="mt-16 text-sm text-brand-navy/55">
        Governance reminder: publish only genuine, verified work — projects
        in <em>pending review</em> stay off the public site until checked
        ({contentStatusLabel("pending_review").toLowerCase()}), per the
        Service Catalogue publishing rules.
      </p>
    </div>
  );
}
