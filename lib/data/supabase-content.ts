import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { getPublicEnv } from "@/lib/env";
import { createTimeoutFetch } from "@/lib/supabase/fetch";
import type { Article } from "@/lib/data/insights";
import type { ProjectSummary } from "@/lib/data/projects";
import type { ArticleRow, ProjectRow } from "@/types/database";

/**
 * Public (published-only) content reads from Supabase — Sprint 8.
 *
 * Uses the publishable key with an unauthenticated client; RLS restricts
 * anon reads to rows with status = 'published'. Every failure mode
 * (missing env, unreachable database, query error) returns null so the
 * data-layer getters in projects.ts / insights.ts can fall back to the
 * static content without breaking builds or page renders.
 */

type PublicContentClient = ReturnType<typeof createSupabaseClient>;

function createPublicContentClient(): PublicContentClient | null {
  try {
    const { supabaseUrl, publishableKey } = getPublicEnv();
    return createSupabaseClient(supabaseUrl, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: createTimeoutFetch(2500) },
    });
  } catch {
    return null;
  }
}

function mapProject(row: ProjectRow): ProjectSummary {
  return {
    slug: row.slug,
    title: row.title,
    shortDescription: row.short_description,
    services: row.services,
    platforms: row.platforms,
    ...(row.solutions.length > 0 ? { solutions: row.solutions } : {}),
    industries: row.industries,
    projectType: row.project_type,
    ...(row.image_url ? { imageUrl: row.image_url } : {}),
    ...(row.image_alt ? { imageAlt: row.image_alt } : {}),
    ...(row.description.length > 0 ? { description: row.description } : {}),
    ...(row.challenge ? { challenge: row.challenge } : {}),
    ...(row.approach ? { approach: row.approach } : {}),
    ...(row.outcome ? { outcome: row.outcome } : {}),
    ...(row.year ? { year: row.year } : {}),
    ...(row.live_url ? { liveUrl: row.live_url } : {}),
  };
}

function mapArticle(row: ArticleRow): Article {
  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    tags: row.tags,
    ...(row.published_at ? { publishedAt: row.published_at } : {}),
    updatedAt: row.updated_at,
    ...(row.image_url ? { imageUrl: row.image_url } : {}),
    ...(row.image_alt ? { imageAlt: row.image_alt } : {}),
    ...(row.excerpt ? { excerpt: row.excerpt } : {}),
    content: row.content,
  };
}

/** Published projects from Supabase, or null when unavailable. */
export async function fetchPublishedProjects(): Promise<
  ProjectSummary[] | null
> {
  const client = createPublicContentClient();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) return null;
    return (data as ProjectRow[]).map(mapProject);
  } catch {
    return null;
  }
}

/** Published articles from Supabase, or null when unavailable. */
export async function fetchPublishedArticles(): Promise<Article[] | null> {
  const client = createPublicContentClient();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from("articles")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (error || !data) return null;
    return (data as ArticleRow[]).map(mapArticle);
  } catch {
    return null;
  }
}
