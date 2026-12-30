/**
 * Central portfolio data layer.
 *
 * Status (Sprint 8): published projects are managed in the admin area
 * (/admin/projects) and stored in the Supabase `projects` table; only
 * rows with status 'published' are read here. When the database is
 * unreachable the getter falls back to an empty list, so empty states
 * render honestly. Nothing here is hardcoded demo content, and optional
 * case-study fields (challenge, approach, outcome, dates, live URL)
 * render only when genuine data is supplied for a project.
 */
import { fetchPublishedProjects } from "@/lib/data/supabase-content";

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

/** All published projects (Supabase `projects` table, status 'published'). */
export async function getAllProjects(): Promise<ProjectSummary[]> {
  const published = await fetchPublishedProjects();
  return published ?? [];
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
