-- SEVEN Public Website Database Schema (PostgreSQL / Supabase)
-- Run this migration in your Supabase SQL editor or PostgreSQL database.

create table if not exists public.waitlist_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  phone text,
  interest_area text,
  consent_accepted boolean not null default false,
  source text not null default 'public_website',
  created_at timestamptz not null default now()
);

create index if not exists idx_waitlist_submissions_email
  on public.waitlist_submissions (lower(email));

create table if not exists public.partnership_enquiries (
  id uuid primary key default gen_random_uuid(),
  organisation_name text not null,
  contact_name text not null,
  business_email text not null,
  category text not null,
  message text not null,
  consent_accepted boolean not null default false,
  source text not null default 'public_website',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security so anon keys cannot read or enumerate submissions.
-- Server routes use SUPABASE_SERVICE_ROLE_KEY exclusively on the server.
alter table public.waitlist_submissions enable row level security;
alter table public.partnership_enquiries enable row level security;
