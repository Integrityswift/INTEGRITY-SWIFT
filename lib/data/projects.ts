/**
 * Central portfolio data layer.
 *
 * Sprint 4 status: the typed contract and filtering UI are in place, but no
 * projects exist yet — publishing begins when real, founder-approved work is
 * entered through the admin dashboard (Sprint 7/9), which reads/writes the
 * Supabase `projects` table. Nothing here is hardcoded demo content.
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
}

export async function getProjectsByService(
  _serviceSlug: string,
): Promise<ProjectSummary[]> {
  void _serviceSlug;
  return [];
}
