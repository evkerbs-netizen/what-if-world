-- WHAT IF WORLD: atomic daily generation quotas.
-- Apply this file once in Supabase SQL Editor before enabling quota enforcement.

create table if not exists public.generation_usage (
  usage_date date not null,
  subject_type text not null check (subject_type in ('guest', 'user')),
  subject_id text not null,
  used integer not null default 0 check (used >= 0),
  updated_at timestamptz not null default now(),
  primary key (usage_date, subject_type, subject_id)
);

alter table public.generation_usage enable row level security;
revoke all on public.generation_usage from anon, authenticated;
grant all on public.generation_usage to service_role;

create or replace function public.consume_generation_quota(
  p_subject_type text,
  p_subject_id text,
  p_daily_limit integer
)
returns table (allowed boolean, used integer, remaining integer, resets_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_date date := (now() at time zone 'utc')::date;
  v_used integer;
begin
  if p_subject_type not in ('guest', 'user') or p_subject_id is null or length(p_subject_id) < 16
     or p_daily_limit < 1 or p_daily_limit > 1000 then
    raise exception 'Invalid quota arguments';
  end if;

  insert into public.generation_usage as gu (usage_date, subject_type, subject_id, used)
  values (v_date, p_subject_type, p_subject_id, 1)
  on conflict (usage_date, subject_type, subject_id)
  do update set used = gu.used + 1, updated_at = now()
  where gu.used < p_daily_limit
  returning gu.used into v_used;

  if v_used is not null then
    return query select true, v_used, greatest(p_daily_limit - v_used, 0),
      ((v_date + 1)::timestamp at time zone 'utc');
  else
    select gu.used into v_used
    from public.generation_usage gu
    where gu.usage_date = v_date
      and gu.subject_type = p_subject_type
      and gu.subject_id = p_subject_id;

    return query select false, coalesce(v_used, p_daily_limit), 0,
      ((v_date + 1)::timestamp at time zone 'utc');
  end if;
end;
$$;

revoke all on function public.consume_generation_quota(text, text, integer) from public, anon, authenticated;
grant execute on function public.consume_generation_quota(text, text, integer) to service_role;
