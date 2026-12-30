-- Sprint 3: enquiries inbox + form rate-limit events.
-- The full schema (services, projects, reviews, RLS policies) follows in
-- Sprint 7 migrations; `service_id` is added there as a foreign key.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 5 and 254),
  phone text check (phone is null or char_length(phone) <= 32),
  service_interest text not null default 'general'
    check (service_interest in (
      'general', 'website-design', 'website-development', 'translation', 'other'
    )),
  service_id uuid,
  budget_range text check (budget_range is null or char_length(budget_range) <= 40),
  preferred_contact_method text not null default 'email'
    check (preferred_contact_method in ('email', 'phone')),
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'resolved', 'spam')),
  internal_notes text,
  source_path text check (source_path is null or char_length(source_path) <= 200),
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enquiries_status_created_idx
  on public.enquiries (status, created_at desc);

create table if not exists public.rate_limit_events (
  id bigint generated always as identity primary key,
  action text not null,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limit_events_action_ip_created_idx
  on public.rate_limit_events (action, ip_hash, created_at desc);

-- Row Level Security: no public policies. Submissions are written only by
-- validated server routes using the service-role key (bypasses RLS);
-- the admin dashboard (Sprint 9) reads via authenticated server code.
alter table public.enquiries enable row level security;
alter table public.rate_limit_events enable row level security;
