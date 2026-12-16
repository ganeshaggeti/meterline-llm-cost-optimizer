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

-- Daily UTC budget reservations are atomic across concurrent server instances.
-- Amounts are integer USD micros: $0.50/request and $5.00/day.
create table if not exists public.ai_daily_budget(
 budget_day date primary key,
 reserved_micros bigint not null check(reserved_micros >= 0),
 updated_at timestamptz not null default now()
);
alter table public.ai_daily_budget enable row level security;

create or replace function public.reserve_ai_daily_budget(
 p_reservation_micros bigint,
 p_daily_limit_micros bigint
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
 v_reserved bigint;
 v_today date := (now() at time zone 'utc')::date;
begin
 if p_reservation_micros <= 0 or p_daily_limit_micros <= 0
    or p_reservation_micros > p_daily_limit_micros then
  return false;
 end if;
 insert into public.ai_daily_budget(budget_day,reserved_micros)
 values(v_today,p_reservation_micros)
 on conflict(budget_day) do update
 set reserved_micros=public.ai_daily_budget.reserved_micros + excluded.reserved_micros,
     updated_at=now()
 where public.ai_daily_budget.reserved_micros + excluded.reserved_micros <= p_daily_limit_micros
 returning reserved_micros into v_reserved;
 return found;
end;
$$;

revoke all on function public.consume_api_limit(text,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_api_limit(text,integer,integer) to service_role;
revoke all on function public.reserve_ai_daily_budget(bigint,bigint) from public, anon, authenticated;
grant execute on function public.reserve_ai_daily_budget(bigint,bigint) to service_role;
-- No public table policies: service-role access is server-side only.
