/**
 * Central portfolio data layer.
 *
 * Status (Sprint 7): the typed contract, filtering UI and the case-study
 * template at /work/[slug] are complete, but no projects exist yet —
 * publishing begins when real, founder-approved work is entered through
 * the admin dashboard (Sprint 9), which reads/writes the Supabase
 * `projects` table. Nothing here is hardcoded demo content, and optional
 * case-study fields (challenge, approach, outcome, dates, live URL)
 * render only when genuine data is supplied for a project.
 */
export interface ProjectSummary {
  slug: string;
  title: string;
  shortDescription: string;
  services: string[];
  platforms: string[];
  /** Development solution tags (e.g. "E-commerce development"). */
  solutions?: string[];
  industries: string[];
  projectType: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Case-study body paragraphs (rendered when supplied). */
  description?: string[];
  challenge?: string;
  approach?: string;
  /** Verified outcome summary — never invented; omitted until evidenced. */
  outcome?: string;
  /** e.g. "2026" — only when known. */
  year?: string;
  liveUrl?: string;
}

/** All published projects (Supabase-backed from Sprint 9). */
export async function getAllProjects(): Promise<ProjectSummary[]> {
  return [];
}

export async function getProjectsByService(
  serviceSlug: string,
): Promise<ProjectSummary[]> {
  const projects = await getAllProjects();
  return projects.filter((project) => project.services.includes(serviceSlug));
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectSummary | undefined> {
  const projects = await getAllProjects();
  return projects.find((project) => project.slug === slug);
}
