import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import {
  contentStatusLabel,
  contentStatusTone,
} from "@/components/admin/fields";
import { StatusPill } from "@/components/ui/StatusPill";
import { createClient } from "@/lib/supabase/server";
import type { ProjectRow } from "@/types/database";

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;

  let project: ProjectRow | null = null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();
    if (!error) {
      project = data as ProjectRow;
    }
  } catch {
    project = null;
  }

  if (!project) {
    notFound();
  }

  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin · Portfolio
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-navy">
          Edit project
        </h1>
        <StatusPill tone={contentStatusTone(project.status)}>
          {contentStatusLabel(project.status)}
        </StatusPill>
      </div>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Public address:{" "}
        <span className="font-mono text-sm">/work/{project.slug}</span>
        {project.status === "published" ? (
          <>
            {" "}
            ·{" "}
            <a
              href={`/work/${project.slug}`}
              className="font-medium text-brand-cyan-ink underline underline-offset-2"
            >
              view live page
            </a>
          </>
        ) : (
          <> · not visible publicly until published</>
        )}
      </p>
      <div className="mt-10">
        <ProjectForm initial={project} />
      </div>
    </div>
  );
}
