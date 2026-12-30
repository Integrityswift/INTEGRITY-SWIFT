-- Sprint 8: admin-managed content (projects + articles) with a content
-- governance workflow, plus admin RLS policies for enquiries.
--
-- Governance: rows start as 'draft', move to 'pending_review' when ready
-- to be checked, and only 'published' rows are publicly readable.
-- Authenticated users (signup is disabled, so only founder-created admin
-- accounts exist) have full CRUD. Service-role server code (enquiry
-- submissions) is unaffected.

create extension if not exists pgcrypto;

-- updated_at maintenance for content tables
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- Projects (central portfolio; published rows feed /portfolio,
-- /work/[slug] and each service's filtered portfolio view)
-- ---------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
      and char_length(slug) between 3 and 80),
  title text not null check (char_length(title) between 2 and 160),
  short_description text not null
    check (char_length(short_description) between 10 and 600),
  services text[] not null default '{}'
    check (cardinality(services) >= 1
      and services <@ array[
        'website-design', 'website-development', 'translation'
      ]::text[]),
  platforms text[] not null default '{}',
  solutions text[] not null default '{}',
  industries text[] not null default '{}',
  project_type text not null default ''
    check (char_length(project_type) <= 120),
  image_url text check (image_url is null or char_length(image_url) <= 2048),
  image_alt text check (image_alt is null or char_length(image_alt) <= 300),
  description text[] not null default '{}',
  challenge text check (challenge is null or char_length(challenge) <= 5000),
  approach text check (approach is null or char_length(approach) <= 5000),
  outcome text check (outcome is null or char_length(outcome) <= 2000),
  year text check (year is null
    or (char_length(year) <= 9 and year ~ '^[0-9]{4}.*$')),
  live_url text check (live_url is null or char_length(live_url) <= 2048),
  status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'published', 'archived')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create index if not exists projects_status_sort_idx
  on public.projects (status, sort_order, created_at desc);

-- ---------------------------------------------------------------------
-- Articles (Insights; published rows feed /insights and /insights/[slug])
-- ---------------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
      and char_length(slug) between 3 and 80),
  title text not null check (char_length(title) between 2 and 200),
  description text not null
    check (char_length(description) between 10 and 600),
  category text not null
    check (category in ('Design', 'Development', 'Translation')),
  tags text[] not null default '{}',
  excerpt text check (excerpt is null or char_length(excerpt) <= 600),
  content text[] not null default '{}'
    check (cardinality(content) >= 1),
  image_url text check (image_url is null or char_length(image_url) <= 2048),
  image_alt text check (image_alt is null or char_length(image_alt) <= 300),
  published_at date,
  status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

create index if not exists articles_status_created_idx
  on public.articles (status, created_at desc);

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.projects enable row level security;
alter table public.articles enable row level security;

-- Public visitors (anon + signed-in) can read published rows only.
create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (status = 'published');

create policy "Public can read published articles"
  on public.articles for select
  to anon, authenticated
  using (status = 'published');

-- Admins (authenticated founder accounts) manage all content.
create policy "Admins manage projects"
  on public.projects for all
  to authenticated
  using (true) with check (true);

create policy "Admins manage articles"
  on public.articles for all
  to authenticated
  using (true) with check (true);

-- Enquiries: admin inbox reads + status updates (inserts stay
-- service-role only via the validated public API route).
create policy "Admins can read enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (true) with check (true);

-- Table privileges (RLS policies alone are not enough — PostgREST roles
-- also need GRANTs). Anon may SELECT (RLS limits rows to published);
-- authenticated admins get full content CRUD + enquiry read/update.
grant select on public.projects, public.articles to anon;
grant select, insert, update, delete
  on public.projects, public.articles to authenticated;
grant select, update on public.enquiries to authenticated;
