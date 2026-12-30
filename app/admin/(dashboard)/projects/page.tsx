import Link from "next/link";
import { deleteProjectAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import {
  contentStatusLabel,
  contentStatusTone,
  formatDate,
  serviceLabel,
} from "@/components/admin/fields";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { ProjectRow } from "@/types/database";

export default async function AdminProjectsPage() {
  let projects: ProjectRow[] = [];
  let databaseError = false;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      databaseError = true;
    } else {
      projects = (data ?? []) as ProjectRow[];
    }
  } catch {
    databaseError = true;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
            Admin · Portfolio
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
            Projects
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
            One central portfolio, entered once. Published projects appear
            on /portfolio, their case-study page, and each relevant
            service&apos;s filtered view.
          </p>
        </div>
        <Button href="/admin/projects/new">New project</Button>
      </div>

      {databaseError ? (
        <p
          role="alert"
          className="mt-8 border-2 border-brand-navy bg-white px-5 py-4 text-sm leading-relaxed text-brand-navy/80"
        >
          <strong className="text-brand-navy">Couldn&apos;t load projects.</strong>{" "}
          The database could not be reached from this environment. On the
          deployed website this list will load normally.
        </p>
      ) : null}

      {projects.length > 0 ? (
        <ul className="mt-10 space-y-4">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 border-2 border-brand-navy bg-white px-5 py-4"
            >
              <div className="min-w-0 flex-1 basis-64">
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="font-display text-lg font-extrabold tracking-tight text-brand-navy underline-offset-4 hover:text-brand-purple hover:underline"
                >
                  {project.title}
                </Link>
                <p className="mt-0.5 text-xs text-brand-navy/55">
                  /work/{project.slug} · updated {formatDate(project.updated_at)}
                </p>
                <p className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.services.map((service) => (
                    <StatusPill key={service} tone="muted">
                      {serviceLabel(service)}
                    </StatusPill>
                  ))}
                </p>
              </div>
              <StatusPill tone={contentStatusTone(project.status)}>
                {contentStatusLabel(project.status)}
              </StatusPill>
              <div className="flex items-center gap-3">
                <Button
                  href={`/admin/projects/${project.id}`}
                  variant="secondary"
                  className="px-4"
                >
                  Edit
                </Button>
                <DeleteButton
                  action={deleteProjectAction}
                  id={project.id}
                  confirmMessage={`Delete "${project.title}" permanently? This cannot be undone.`}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : databaseError ? null : (
        <div className="mt-10">
          <EmptyState title="No projects yet">
            <p>
              Add the studio&apos;s first project — it will start as a draft,
              invisible to visitors, until you move it through pending
              review and publish it. Only genuine, documented work belongs
              here.
            </p>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
