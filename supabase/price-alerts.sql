-- Run this migration in the Supabase SQL editor for the project.
create table if not exists public.price_alerts (
 id uuid primary key default gen_random_uuid(),
 email text not null,
 model_id text not null,
 baseline_input numeric not null,
 baseline_output numeric not null,
 change_percent numeric not null check(change_percent between 1 and 90),
 active boolean not null default true,
 created_at timestamptz not null default now(),
 notified_at timestamptz
);
alter table public.price_alerts enable row level security;
-- Server-side service role only; do not add anon/authenticated policies.
grant select, insert, update, delete on public.price_alerts to service_role;
