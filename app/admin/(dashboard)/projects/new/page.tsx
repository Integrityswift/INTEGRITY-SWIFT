import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-brand-teal" />
        Admin · Portfolio
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-navy">
        New project
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-navy/75">
        Start as a draft. When the details are complete, set the status to
        pending review for checks, then publish when verified.
      </p>
      <div className="mt-10">
        <ProjectForm initial={null} />
      </div>
    </div>
  );
}
