create extension if not exists pgcrypto;

create table if not exists public.public_reports(
 id uuid primary key default gen_random_uuid(),
 payload jsonb not null,
 created_at timestamptz not null default now()
);
alter table public.public_reports enable row level security;

create table if not exists public.leads(
 id uuid primary key default gen_random_uuid(),
 email text not null,
 company text,
 role text,
 spend_band text,
 created_at timestamptz not null default now()
);
alter table public.leads enable row level security;

-- Server-only fixed-window rate limits. Keys are SHA-256 hashes of client IPs.
create table if not exists public.api_rate_limits(
 key_hash text primary key,
 window_started_at timestamptz not null,
 request_count integer not null check(request_count >= 0)
);
alter table public.api_rate_limits enable row level security;

create or replace function public.consume_api_limit(
 p_key text,
 p_limit integer,
 p_window_seconds integer
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
 v_started timestamptz;
 v_count integer;
begin
 if p_limit < 1 or p_window_seconds < 1 or length(p_key) <> 64 then
  return false;
 end if;
 insert into public.api_rate_limits(key_hash,window_started_at,request_count)
 values(p_key,now(),1)
 on conflict(key_hash) do nothing;
 select window_started_at,request_count into v_started,v_count
 from public.api_rate_limits where key_hash=p_key for update;
 if v_started + make_interval(secs => p_window_seconds) <= now() then
  update public.api_rate_limits set window_started_at=now(),request_count=1 where key_hash=p_key;
  return true;
 end if;
 if v_count >= p_limit then return false; end if;
 update public.api_rate_limits set request_count=request_count+1 where key_hash=p_key;
 return true;
end;
$$;

revoke all on function public.consume_api_limit(text,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_api_limit(text,integer,integer) to service_role;
-- No public table policies: service-role access is server-side only.
