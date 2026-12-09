-- Move the world owner lookup behind a helper that checks only auth.uid().
-- This prevents callers from probing ownership for an arbitrary user ID.

create or replace function public.wiw_is_world_owner(p_world_row_id uuid)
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

revoke all on function public.wiw_is_world_owner(uuid) from public, anon, authenticated;
grant execute on function public.wiw_is_world_owner(uuid) to authenticated;

alter policy wiw_share_read_owner_or_public
  on public.world_shares
  using (
    (is_published = true and visibility = 'public')
    or (
      (select auth.uid()) = owner_id
      and (select public.wiw_is_world_owner(world_row_id))
    )
  );

alter policy wiw_share_owner_insert
  on public.world_shares
  with check (
    (select auth.uid()) = owner_id
    and (select public.wiw_is_world_owner(world_row_id))
  );

alter policy wiw_share_owner_update
  on public.world_shares
  using (
    (select auth.uid()) = owner_id
    and (select public.wiw_is_world_owner(world_row_id))
  )
  with check (
    (select auth.uid()) = owner_id
    and (select public.wiw_is_world_owner(world_row_id))
  );

alter policy wiw_share_owner_delete
  on public.world_shares
  using (
    (select auth.uid()) = owner_id
    and (select public.wiw_is_world_owner(world_row_id))
  );

drop function private.wiw_is_world_owner(uuid);
