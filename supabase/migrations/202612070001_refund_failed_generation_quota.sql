-- WHAT IF WORLD — return a reserved daily attempt when AI generation fails.
-- Apply once in Supabase SQL Editor.

create or replace function public.refund_generation_quota(
  p_subject_type text,
  p_subject_id text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_date date := (now() at time zone 'utc')::date;
begin
  if p_subject_type not in ('guest', 'user')
     or p_subject_id is null
     or length(p_subject_id) < 16 then
    raise exception 'Invalid quota refund arguments';
  end if;

  update public.generation_usage
  set used = greatest(used - 1, 0),
      updated_at = now()
  where usage_date = v_date
    and subject_type = p_subject_type
    and subject_id = p_subject_id
    and used > 0;
end;
$$;

revoke all on function public.refund_generation_quota(text, text) from public, anon, authenticated;
grant execute on function public.refund_generation_quota(text, text) to service_role;
