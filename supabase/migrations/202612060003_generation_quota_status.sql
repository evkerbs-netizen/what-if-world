-- Read-only quota status for the WHAT IF WORLD counter.
-- Apply after 202612060001_generation_quotas.sql.
create or replace function public.get_generation_quota_status(
  p_subject_type text,
  p_subject_id text,
  p_daily_limit integer
)
returns table (used integer, remaining integer, resets_at timestamptz)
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
  select gu.used into v_used from public.generation_usage gu
   where gu.usage_date = v_date and gu.subject_type = p_subject_type and gu.subject_id = p_subject_id;
  return query select coalesce(v_used,0), greatest(p_daily_limit-coalesce(v_used,0),0),
    ((v_date + 1)::timestamp at time zone 'utc');
end;
$$;
revoke all on function public.get_generation_quota_status(text,text,integer) from public, anon, authenticated;
grant execute on function public.get_generation_quota_status(text,text,integer) to service_role;
