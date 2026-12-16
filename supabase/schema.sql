create extension if not exists pgcrypto;
create table if not exists public.public_reports(id uuid primary key default gen_random_uuid(),payload jsonb not null,created_at timestamptz not null default now());
alter table public.public_reports enable row level security;
create table if not exists public.leads(id uuid primary key default gen_random_uuid(),email text not null,company text,role text,spend_band text,created_at timestamptz not null default now());
alter table public.leads enable row level security;
-- No public read/write policies. Access is server-side only via service-role key.