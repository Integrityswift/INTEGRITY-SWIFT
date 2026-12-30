# Sprint 0 — Proposed Database Schema & Relationships

> **Status:** Design specification only. No migration has been executed. The SQL below will be formalised as `supabase/migrations/0001_initial_schema.sql` and applied after founder approval (Sprint 7).

## 1. Entity relationship overview

```
auth.users ──1:1── profiles ──1:N── media_assets (uploaded_by)
     │                              ▲
     └──1:N── user_roles             │ (featured_image_asset_id)
                                     │
services ──1:N── testimonials        │
     │                │              │
     │                └──0:1── projects
     │                                 │
platforms ──┐                          ├──1:N── project_media ──N:1── media_assets
industries ─┼── M:N join tables ───────┤
            │   project_services       ├──1:N── testimonials (optional project link)
            │   project_platforms      │
            └── project_industries     │
                                       │
blog_categories ──1:N── blog_posts ──N:N── blog_tags (blog_post_tags)
                        │
                        └──0:1── media_assets (featured image)

enquiries ──0:1── services
site_settings (key/value)
rate_limit_events (spam/rate protection)
```

## 2. Core tables

| Table | Primary key | Key columns | Purpose |
| --- | --- | --- | --- |
| `profiles` | `id uuid` → `auth.users(id)` | `display_name`, `headline`, `bio`, `avatar_asset_id`, `public_email`, `location`, `social_links jsonb` | Founder & future team profiles |
| `user_roles` | `(user_id, role)` | `granted_by`, `created_at` | RBAC: `superadmin`, `editor`, `viewer` |
| `services` | `id uuid` | `slug` UQ, `name`, `experience_path`, `short_description`, `sort_order`, `is_active` | The three canonical services |
| `platforms` | `id uuid` | `slug` UQ, `name`, `vendor_url`, `sort_order`, `is_active`, `design_content jsonb`, `development_content jsonb` | Structured platform taxonomy + differentiated page content (nullable until written) |
| `industries` | `id uuid` | `slug` UQ, `name`, `sort_order`, `is_active`, `page_content text` | Industry filter taxonomy; page content required before route generation |
| `projects` | `id uuid` | `title`, `slug` UQ, `short_description`, `case_study`, `featured_image_asset_id`, `video_url`, `role`, `deliverables text[]`, `technologies text[]`, `live_url`, `verified_results`, `is_featured`, `is_sample`, `confidential`, `status`, `seo_title`, `meta_description`, `published_at` | **Single source of truth for all portfolio items** |
| `project_services` | `(project_id, service_id)` | — | Many-to-many service assignment |
| `project_platforms` | `(project_id, platform_id)` | — | Many-to-many platform assignment |
| `project_industries` | `(project_id, industry_id)` | — | Many-to-many industry assignment |
| `project_media` | `id uuid` | `project_id`, `asset_id`, `caption`, `alt_text`, `sort_order`, `is_primary` | Additional screenshots / gallery |
| `media_assets` | `id uuid` | `storage_bucket`, `storage_path` UQ, `mime_type`, `byte_size`, `width`, `height`, `alt_text`, `title`, `is_public`, `uploaded_by` | Central media library metadata |
| `testimonials` | `id uuid` | `client_name`, `client_email` *(private)*, `client_role_company`, `testimonial`, `rating` (nullable 1–5), `service_id`, `project_id`, `review_date`, `consent_status`, `status`, `source`, `moderated_by`, `moderated_at` | Admin-managed + client-submitted reviews |
| `enquiries` | `id uuid` | `name`, `email`, `service_id`, `project_description`, `budget_range`, `preferred_contact_method`, `status`, `internal_notes`, `ip_hash`, `created_at` | Contact & service enquiry inbox |
| `blog_categories` | `id uuid` | `name`, `slug` UQ, `description` | Insights categories |
| `blog_tags` | `id uuid` | `name`, `slug` UQ | Insights tags |
| `blog_posts` | `id uuid` | `title`, `slug` UQ, `excerpt`, `content`, `featured_image_asset_id`, `category_id`, `author_profile_id`, `status`, `seo_title`, `meta_description`, `published_at` | SEO insights/articles |
| `blog_post_tags` | `(post_id, tag_id)` | — | Many-to-many tags |
| `site_settings` | `key text` | `value jsonb`, `description`, `updated_by`, `updated_at` | Contact email, social profiles, global SEO defaults, enabled features |
| `rate_limit_events` | `id bigint` | `action`, `ip_hash`, `created_at` | Server-side form/API rate limiting (indexed on `(action, ip_hash, created_at)`) |

## 3. Enums & constraints (draft SQL excerpt)

```sql
CREATE TYPE public.user_role AS ENUM ('superadmin', 'editor', 'viewer');
CREATE TYPE public.content_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE public.review_status AS ENUM ('pending', 'approved', 'rejected', 'archived');
CREATE TYPE public.consent_status AS ENUM ('pending', 'granted', 'withdrawn');
CREATE TYPE public.review_source AS ENUM ('admin', 'client');
CREATE TYPE public.enquiry_status AS ENUM ('new', 'in_progress', 'resolved', 'spam');

CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 160),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  short_description text NOT NULL CHECK (char_length(short_description) <= 400),
  case_study text NOT NULL DEFAULT '',
  featured_image_asset_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  video_url text,
  role text,
  deliverables text[] NOT NULL DEFAULT '{}',
  technologies text[] NOT NULL DEFAULT '{}',
  live_url text,
  verified_results text,
  is_featured boolean NOT NULL DEFAULT false,
  is_sample boolean NOT NULL DEFAULT false,
  confidential boolean NOT NULL DEFAULT false,
  status public.content_status NOT NULL DEFAULT 'draft',
  seo_title text CHECK (char_length(seo_title) <= 70),
  meta_description text CHECK (char_length(meta_description) <= 160),
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
-- All other tables follow the same pattern: PK, FKs, CHECK constraints, defaults, timestamps.
-- Indexes: projects(status, published_at DESC), projects(is_featured) WHERE status='published';
--          join-table FK indexes; testimonials(status, service_id);
--          enquiries(status, created_at DESC); blog_posts(status, published_at DESC).
-- Triggers: updated_at auto-touch on every mutable table.
```

## 4. Row Level Security (policy matrix)

RLS enabled on **every** public-schema table. Public anon uses the publishable key for SSR reads only.

| Table | Anon (public) | Authenticated `superadmin` / `editor` |
| --- | --- | --- |
| `services`, `platforms`, `industries`, `blog_categories`, `blog_tags` | SELECT where `is_active = true` | Full CRUD |
| `projects`, `project_*` joins, `project_media` | SELECT where `status = 'published'` | Full CRUD (incl. draft/archived) |
| `media_assets` | SELECT where `is_public = true` AND referenced by published content (or public brand assets) | Full CRUD |
| `testimonials` | SELECT where `status = 'approved' AND consent_status = 'granted'` | Full CRUD / moderation |
| `blog_posts`, `blog_post_tags` | SELECT where `status = 'published'` | Full CRUD |
| `enquiries` | **No access** (submitted only via validated server route) | SELECT / UPDATE / DELETE |
| `profiles` | SELECT founder public profile fields only (view `public_founder_profiles`) | SELECT all; UPDATE own; superadmin manages all |
| `user_roles`, `site_settings`, `rate_limit_events` | **No access** | SELECT (superadmin); superadmin-only writes |
| Storage `public-media` | SELECT (public URLs) | INSERT/UPDATE/DELETE via server route (service role) |
| Storage `private-media` | **No access** | Signed URLs / server-side access only |

Helper function:
```sql
CREATE FUNCTION public.is_admin() RETURNS boolean
  LANGUAGE sql SECURITY DEFINER STABLE AS $$
    SELECT EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role IN ('superadmin', 'editor')
    );
  $$;
```
Additional `require_superadmin()` for roles, settings and user management. Every admin page and API route also verifies the role in Next.js server code (defence in depth).

## 5. Migration plan
- `0001_initial_schema.sql` — enums, tables, constraints, indexes, triggers, RLS policies, storage buckets & policies, `is_admin()` helper.
- `0002_seed_taxonomy.sql` — the three services, six design platforms, eight development platforms, core industries (no fabricated projects, testimonials or posts).
- Later migrations added via `supabase db diff` / versioned SQL files as features evolve. Seed data for real projects/reviews entered through `/admin`, never hardcoded in code.
