"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  articleSchema,
  enquiryUpdateSchema,
  firstError,
  loginSchema,
  parseCommaList,
  parseParagraphs,
  projectSchema,
  type ActionState,
} from "@/lib/validation/admin";

/**
 * Admin server actions (Sprint 8). Every mutating action re-checks the
 * admin session (requireAdmin) before touching the database; RLS
 * policies (migration 0002) enforce the same boundary in Postgres.
 * Public paths are revalidated after saves so published content appears
 * without a redeploy.
 */

function revalidatePublicContent() {
  revalidatePath("/portfolio");
  revalidatePath("/insights");
  revalidatePath("/design/work");
  revalidatePath("/development/work");
  revalidatePath("/translation/samples");
  revalidatePath("/sitemap.xml");
  revalidatePath("/insights/[slug]", "page");
  revalidatePath("/work/[slug]", "page");
}

function formString(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function formOptional(formData: FormData, name: string): string | undefined {
  const value = formString(formData, name).trim();
  return value === "" ? undefined : value;
}

function saveErrorMessage(error: { code?: string; message: string }): string {
  if (error.code === "23505") {
    return "That slug is already in use — choose a different one.";
  }
  console.error("Admin save failed:", error.message);
  return "Could not save. Please try again in a moment.";
}

// ---------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------

export async function loginAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: formString(formData, "email"),
    password: formString(formData, "password"),
  });

  if (!parsed.success) {
    return { error: firstError(parsed.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return {
      error:
        "Those details don't match an admin account. Check the email and password, then try again.",
    };
  }

  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------

export async function saveProjectAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = formOptional(formData, "id");

  const parsed = projectSchema.safeParse({
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    shortDescription: formString(formData, "shortDescription"),
    services: formData.getAll("services").map(String),
    platforms: parseCommaList(formString(formData, "platforms")),
    solutions: parseCommaList(formString(formData, "solutions")),
    industries: parseCommaList(formString(formData, "industries")),
    projectType: formString(formData, "projectType"),
    imageUrl: formOptional(formData, "imageUrl"),
    imageAlt: formOptional(formData, "imageAlt"),
    description: parseParagraphs(formString(formData, "descriptionText")),
    challenge: formOptional(formData, "challenge"),
    approach: formOptional(formData, "approach"),
    outcome: formOptional(formData, "outcome"),
    year: formOptional(formData, "year"),
    liveUrl: formOptional(formData, "liveUrl"),
    status: formString(formData, "status"),
    sortOrder:
      Number.parseInt(formString(formData, "sortOrder"), 10) || 0,
  });

  if (!parsed.success) {
    return { error: firstError(parsed.error) };
  }

  const v = parsed.data;
  const row = {
    slug: v.slug,
    title: v.title,
    short_description: v.shortDescription,
    services: v.services,
    platforms: v.platforms,
    solutions: v.solutions,
    industries: v.industries,
    project_type: v.projectType,
    image_url: v.imageUrl ?? null,
    image_alt: v.imageAlt ?? null,
    description: v.description,
    challenge: v.challenge ?? null,
    approach: v.approach ?? null,
    outcome: v.outcome ?? null,
    year: v.year ?? null,
    live_url: v.liveUrl ?? null,
    status: v.status,
    sort_order: v.sortOrder,
  };

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase
      .from("projects")
      .update(row)
      .eq("id", id);
    if (error) return { error: saveErrorMessage(error) };
    revalidatePublicContent();
    redirect(`/admin/projects/${id}`);
  } else {
    const { data, error } = await supabase
      .from("projects")
      .insert(row)
      .select("id")
      .single();
    if (error || !data) {
      return {
        error: error
          ? saveErrorMessage(error)
          : "Could not save. Please try again in a moment.",
      };
    }
    revalidatePublicContent();
    redirect(`/admin/projects/${data.id}`);
  }
}

export async function deleteProjectAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = formOptional(formData, "id");
  if (!id) redirect("/admin/projects");

  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) console.error("Admin project delete failed:", error.message);

  revalidatePublicContent();
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

// ---------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------

export async function saveArticleAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = formOptional(formData, "id");

  const parsed = articleSchema.safeParse({
    slug: formString(formData, "slug"),
    title: formString(formData, "title"),
    description: formString(formData, "description"),
    category: formString(formData, "category"),
    tags: parseCommaList(formString(formData, "tags")),
    excerpt: formOptional(formData, "excerpt"),
    content: parseParagraphs(formString(formData, "contentText")),
    imageUrl: formOptional(formData, "imageUrl"),
    imageAlt: formOptional(formData, "imageAlt"),
    publishedAt: formOptional(formData, "publishedAt"),
    status: formString(formData, "status"),
  });

  if (!parsed.success) {
    return { error: firstError(parsed.error) };
  }

  const v = parsed.data;
  const row = {
    slug: v.slug,
    title: v.title,
    description: v.description,
    category: v.category,
    tags: v.tags,
    excerpt: v.excerpt ?? null,
    content: v.content,
    image_url: v.imageUrl ?? null,
    image_alt: v.imageAlt ?? null,
    published_at: v.publishedAt ?? null,
    status: v.status,
  };

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase
      .from("articles")
      .update(row)
      .eq("id", id);
    if (error) return { error: saveErrorMessage(error) };
    revalidatePublicContent();
    redirect(`/admin/articles/${id}`);
  } else {
    const { data, error } = await supabase
      .from("articles")
      .insert(row)
      .select("id")
      .single();
    if (error || !data) {
      return {
        error: error
          ? saveErrorMessage(error)
          : "Could not save. Please try again in a moment.",
      };
    }
    revalidatePublicContent();
    redirect(`/admin/articles/${data.id}`);
  }
}

export async function deleteArticleAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = formOptional(formData, "id");
  if (!id) redirect("/admin/articles");

  const supabase = await createClient();
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) console.error("Admin article delete failed:", error.message);

  revalidatePublicContent();
  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

// ---------------------------------------------------------------------
// Enquiries
// ---------------------------------------------------------------------

export async function updateEnquiryAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = enquiryUpdateSchema.safeParse({
    id: formString(formData, "id"),
    status: formString(formData, "status"),
    internalNotes: formOptional(formData, "internalNotes"),
  });

  if (!parsed.success) {
    return { error: firstError(parsed.error) };
  }

  const { id, status, internalNotes } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase
    .from("enquiries")
    .update({ status, internal_notes: internalNotes ?? null })
    .eq("id", id);

  if (error) {
    console.error("Admin enquiry update failed:", error.message);
    return { error: "Could not save. Please try again in a moment." };
  }

  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${id}`);
  redirect(`/admin/enquiries/${id}?saved=1`);
}
