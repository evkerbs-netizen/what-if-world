-- WHAT IF WORLD — private owner analytics.
-- Apply after the generation quota migration. All writes and reads go through server-only service-role APIs.

create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  event_name text not null check (event_name in ('page_view')),
  visitor_id uuid not null,
  page_path text not null default '/',
  language text not null default 'en',
  country_code text,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_created_idx
  on public.analytics_events (created_at desc);
create index if not exists analytics_events_visitor_created_idx
  on public.analytics_events (visitor_id, created_at desc);
create index if not exists analytics_events_country_created_idx
  on public.analytics_events (country_code, created_at desc);

alter table public.analytics_events enable row level security;
revoke all on public.analytics_events from anon, authenticated;
grant all on public.analytics_events to service_role;

create or replace function public.get_admin_dashboard_stats()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_today date := (now() at time zone 'utc')::date;
  v_start timestamptz := ((now() at time zone 'utc')::date::timestamp at time zone 'utc');
  v_result jsonb;
begin
  select jsonb_build_object(
    'as_of', now(),
    'timezone', 'UTC',
    'online_window_minutes', 5,
    'visitors_today', (
      select count(distinct visitor_id)
      from public.analytics_events
      where event_name = 'page_view' and created_at >= v_start
    ),
    'online_now', (
      select count(distinct visitor_id)
      from public.analytics_events
      where event_name = 'page_view' and created_at >= now() - interval '5 minutes'
    ),
    'visitors_total', (
      select count(distinct visitor_id) from public.analytics_events
      where event_name = 'page_view'
    ),
    'registrations_today', (
      select count(*) from auth.users where created_at >= v_start
    ),
    'registrations_total', (
      select count(*) from auth.users
    ),
    'generations_today', (
      select coalesce(sum(used), 0) from public.generation_usage where usage_date = v_today
    ),
    'generations_total', (
      select coalesce(sum(used), 0) from public.generation_usage
    ),
    'countries', coalesce((
      select jsonb_agg(jsonb_build_object('country', country_code, 'visitors', visitors)
                       order by visitors desc)
      from (
        select coalesce(country_code, 'Unknown') as country_code,
               count(distinct visitor_id) as visitors
        from public.analytics_events
        where event_name = 'page_view' and created_at >= now() - interval '30 days'
        group by 1 order by 2 desc limit 8
      ) c
    ), '[]'::jsonb),
    'languages', coalesce((
      select jsonb_agg(jsonb_build_object('language', language, 'visitors', visitors)
                       order by visitors desc)
      from (
        select language, count(distinct visitor_id) as visitors
        from public.analytics_events
        where event_name = 'page_view' and created_at >= now() - interval '30 days'
        group by language order by 2 desc limit 8
      ) l
    ), '[]'::jsonb),
    'daily', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'date', d.day::date::text,
        'visitors', (select count(distinct e.visitor_id) from public.analytics_events e
                    where e.event_name = 'page_view'
                      and e.created_at >= (d.day::date::timestamp at time zone 'utc')
                      and e.created_at < ((d.day::date + 1)::timestamp at time zone 'utc')),
        'registrations', (select count(*) from auth.users u
                          where u.created_at >= (d.day::date::timestamp at time zone 'utc')
                            and u.created_at < ((d.day::date + 1)::timestamp at time zone 'utc')),
        'generations', (select coalesce(sum(g.used), 0) from public.generation_usage g
                        where g.usage_date = d.day)
      ) order by d.day), '[]'::jsonb)
      from generate_series(v_today - 29, v_today, interval '1 day') as d(day)
    )
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.get_admin_dashboard_stats() from public, anon, authenticated;
grant execute on function public.get_admin_dashboard_stats() to service_role;
