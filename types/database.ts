/**
 * Hand-written database types matching supabase/migrations/0001 + 0002.
 * (Regenerate with `supabase gen types typescript` when the CLI is
 * available; keep these in sync with the migrations until then.)
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type ContentStatus =
  | "draft"
  | "pending_review"
  | "published"
  | "archived";

export type EnquiryStatus = "new" | "in_progress" | "resolved" | "spam";

export interface EnquiryRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service_interest: string;
  service_id: string | null;
  budget_range: string | null;
  preferred_contact_method: string;
  message: string;
  status: EnquiryStatus;
  internal_notes: string | null;
  source_path: string | null;
  ip_hash: string | null;
  created_at: string;
  updated_at: string;
}

export interface RateLimitEventRow {
  id: number;
  action: string;
  ip_hash: string;
  created_at: string;
}

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  services: string[];
  platforms: string[];
  solutions: string[];
  industries: string[];
  project_type: string;
  image_url: string | null;
  image_alt: string | null;
  description: string[];
  challenge: string | null;
  approach: string | null;
  outcome: string | null;
  year: string | null;
  live_url: string | null;
  status: ContentStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ArticleRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: "Design" | "Development" | "Translation";
  tags: string[];
  excerpt: string | null;
  content: string[];
  image_url: string | null;
  image_alt: string | null;
  published_at: string | null;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
}

type InsertOf<Row> = Omit<Row, "id" | "created_at" | "updated_at"> & {
  id?: string;
  created_at?: string;
  updated_at?: string;
};

export interface Database {
  public: {
    Tables: {
      enquiries: {
        Row: EnquiryRow;
        Insert: InsertOf<EnquiryRow>;
        Update: Partial<EnquiryRow>;
      };
      rate_limit_events: {
        Row: RateLimitEventRow;
        Insert: Omit<RateLimitEventRow, "id" | "created_at"> & {
          id?: number;
          created_at?: string;
        };
        Update: Partial<RateLimitEventRow>;
      };
      projects: {
        Row: ProjectRow;
        Insert: InsertOf<ProjectRow>;
        Update: Partial<ProjectRow>;
      };
      articles: {
        Row: ArticleRow;
        Insert: InsertOf<ArticleRow>;
        Update: Partial<ArticleRow>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
