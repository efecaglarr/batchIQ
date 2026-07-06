-- Migration 002: contact form messages.
-- Run against the same database as migration 001.

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
