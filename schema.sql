-- Canonical schema for the BatchIQ waitlist database.
-- Identical to db/migrations/001 + 002 combined (kept in sync manually).

create extension if not exists "pgcrypto";

create type industry_type as enum ('chemical', 'textile', 'food', 'other');
create type company_size_type as enum ('1-20', '21-50', '51-200', '200+');

create table waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  company_name text,
  industry industry_type,
  company_size company_size_type,
  source text,
  created_at timestamptz not null default now()
);

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
