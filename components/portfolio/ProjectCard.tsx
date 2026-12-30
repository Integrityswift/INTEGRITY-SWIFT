import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { StatusPill } from "@/components/ui/StatusPill";
import type { ProjectSummary } from "@/lib/data/projects";

/** Portfolio card linking to the canonical case study at /work/[slug]. */
export function ProjectCard({ project }: { project: ProjectSummary }) {
  const tags = [
    ...(project.solutions ?? []),
    ...project.platforms,
    ...project.industries,
  ].slice(0, 3);

  return (
    <article className="group">
      <Link href={`/work/${project.slug}`} aria-label={`View case study: ${project.title}`}>
        {project.imageUrl ? (
          <MediaFrame
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            width={1200}
            height={900}
            aspectClassName="aspect-[4/3]"
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-brand-navy/10 bg-white px-6 text-center">
            <span className="font-display text-lg font-bold text-brand-navy/50">
              {project.title}
            </span>
          </div>
        )}
        <h3 className="mt-4 font-display text-lg font-bold text-brand-navy group-hover:text-brand-purple">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-navy/70">
          {project.shortDescription}
        </p>
        {tags.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Project tags">
            {tags.map((tag) => (
              <li key={tag}>
                <StatusPill tone="muted">{tag}</StatusPill>
              </li>
            ))}
          </ul>
        ) : null}
      </Link>
    </article>
  );
}
