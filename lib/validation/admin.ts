import { z } from "zod";
import type { ContentStatus } from "@/types/database";

/**
 * Validation for admin forms (Sprint 8). Schemas mirror the database
 * checks in supabase/migrations/0002 so bad input is rejected with a
 * friendly message before it reaches Postgres. Kept free of server-only
 * imports so client form components can share the types/helpers.
 */

export type { ContentStatus };

export const CONTENT_STATUSES: ContentStatus[] = [
  "draft",
  "pending_review",
  "published",
  "archived",
];

export const ENQUIRY_STATUSES = [
  "new",
  "in_progress",
  "resolved",
  "spam",
] as const;

export type EnquiryStatusInput = (typeof ENQUIRY_STATUSES)[number];

export const PROJECT_SERVICES = [
  "website-design",
  "website-development",
  "translation",
] as const;

export const ARTICLE_CATEGORIES = [
  "Design",
  "Development",
  "Translation",
] as const;

/** useActionState return shape shared by all admin forms. */
export type ActionState = { error: string } | null;

/** "Wix, Shopify" -> ["Wix", "Shopify"] (capped for sanity). */
export function parseCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 40);
}

/** Textarea blocks separated by blank lines -> paragraph array. */
export function parseParagraphs(value: string): string[] {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function toCommaList(values: string[]): string {
  return values.join(", ");
}

export function toParagraphText(paragraphs: string[]): string {
  return paragraphs.join("\n\n");
}

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Slug must be at least 3 characters.")
  .max(80, "Slug must be at most 80 characters.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug: lowercase letters, numbers and hyphens only (e.g. acme-redesign).",
  );

const stringList = (maxItemLength: number) =>
  z
    .array(z.string().trim().min(1).max(maxItemLength))
    .max(40, "Too many entries — keep the list to 40 or fewer.");

const optionalText = (max: number) =>
  z.string().trim().min(1).max(max).optional();

const statusSchema = z.enum(
  ["draft", "pending_review", "published", "archived"],
  { message: "Choose a valid status." },
);

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export const projectSchema = z.object({
  slug: slugSchema,
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(160, "Title must be at most 160 characters."),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters.")
    .max(600, "Short description must be at most 600 characters."),
  services: z
    .array(z.enum(PROJECT_SERVICES))
    .min(1, "Select at least one service."),
  platforms: stringList(120),
  solutions: stringList(120),
  industries: stringList(120),
  projectType: z.string().trim().max(120),
  imageUrl: optionalText(2048),
  imageAlt: optionalText(300),
  description: z
    .array(z.string().trim().min(1).max(5000))
    .max(40, "Keep the case study to 40 paragraphs or fewer."),
  challenge: optionalText(5000),
  approach: optionalText(5000),
  outcome: optionalText(2000),
  year: z
    .string()
    .trim()
    .max(9)
    .regex(/^[0-9]{4}/, "Year should look like 2026.")
    .optional(),
  liveUrl: optionalText(2048),
  status: statusSchema,
  sortOrder: z.coerce.number().int().min(0).max(9999),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const articleSchema = z.object({
  slug: slugSchema,
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(200, "Title must be at most 200 characters."),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(600, "Description must be at most 600 characters."),
  category: z.enum(ARTICLE_CATEGORIES, {
    message: "Choose a category.",
  }),
  tags: stringList(60),
  excerpt: optionalText(600),
  content: z
    .array(z.string().trim().min(1).max(10000))
    .min(1, "Add at least one paragraph of content.")
    .max(100, "Keep the article to 100 paragraphs or fewer."),
  imageUrl: optionalText(2048),
  imageAlt: optionalText(300),
  publishedAt: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date should look like 2026-01-31.")
    .optional(),
  status: statusSchema,
});

export type ArticleFormValues = z.infer<typeof articleSchema>;

export const enquiryUpdateSchema = z.object({
  id: z.string().uuid("Invalid enquiry id."),
  status: z.enum(ENQUIRY_STATUSES, { message: "Choose a valid status." }),
  internalNotes: z.string().trim().max(5000).optional(),
});

export function firstError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form and try again.";
}
