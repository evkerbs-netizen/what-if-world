-- Keep the owner lookup outside the exposed public API schema.
-- This schema is not added to PostgREST's exposed schema list.
create schema if not exists wiw_internal;
revoke all on schema wiw_internal from public;
grant usage on schema wiw_internal to anon, authenticated;

create or replace function wiw_internal.wiw_is_world_owner(p_world_row_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = 'off'
as $function$
  select
    (select auth.uid()) is not null
    and exists (
      select 1
      from public.worlds w
      where w.id = p_world_row_id
        and w.user_id = (select auth.uid())
    );
$function$;

revoke all on function wiw_internal.wiw_is_world_owner(uuid) from public, anon, authenticated;
grant execute on function wiw_internal.wiw_is_world_owner(uuid) to anon, authenticated;

alter policy wiw_share_read_owner_or_public
  on public.world_shares
  using (
    (is_published = true and visibility = 'public')
    or (
      (select auth.uid()) = owner_id
      and (select wiw_internal.wiw_is_world_owner(world_row_id))
    )
  );

alter policy wiw_share_owner_insert
  on public.world_shares
  with check (
    (select auth.uid()) = owner_id
    and (select wiw_internal.wiw_is_world_owner(world_row_id))
  );

alter policy wiw_share_owner_update
  on public.world_shares
  using (
    (select auth.uid()) = owner_id
    and (select wiw_internal.wiw_is_world_owner(world_row_id))
  )
  with check (
    (select auth.uid()) = owner_id
    and (select wiw_internal.wiw_is_world_owner(world_row_id))
  );

alter policy wiw_share_owner_delete
  on public.world_shares
  using (
    (select auth.uid()) = owner_id
    and (select wiw_internal.wiw_is_world_owner(world_row_id))
  );

revoke all on function public.wiw_is_world_owner(uuid) from public, anon, authenticated;
drop function public.wiw_is_world_owner(uuid);
