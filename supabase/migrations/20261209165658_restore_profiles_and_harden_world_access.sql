-- WHAT IF WORLD: restore Auth profile provisioning and tighten owner access policies.
-- This migration is additive and preserves existing room/share behavior.

-- 1) Automatically provision a public profile when an Auth user is created.
create or replace function public.wiw_handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    nullif(btrim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), '')
  )
  on conflict (id) do update
    set display_name = coalesce(public.profiles.display_name, excluded.display_name),
        updated_at = now();

  return new;
end;
$function$;

revoke all on function public.wiw_handle_new_user_profile() from public, anon, authenticated;

drop trigger if exists wiw_on_auth_user_created_profile on auth.users;
create trigger wiw_on_auth_user_created_profile
  after insert on auth.users
  for each row execute function public.wiw_handle_new_user_profile();

-- Backfill Auth accounts that predate the trigger.
insert into public.profiles (id, display_name)
select
  u.id,
  nullif(btrim(coalesce(u.raw_user_meta_data ->> 'display_name', '')), '')
from auth.users u
on conflict (id) do nothing;


-- 2) Replace the exposed two-argument ownership probe with a private helper
-- that always checks the currently authenticated user.
create or replace function private.wiw_is_world_owner(p_world_row_id uuid)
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

revoke all on function private.wiw_is_world_owner(uuid) from public, anon, authenticated;
grant execute on function private.wiw_is_world_owner(uuid) to authenticated;
revoke all on function public.wiw_is_world_owner(uuid, uuid) from public, anon, authenticated;


-- 3) Make RLS auth lookups use init plans rather than per-row calls.
alter policy "Users can create their own profile"
  on public.profiles
  with check ((select auth.uid()) = id);

alter policy "Users can read their own profile"
  on public.profiles
  using ((select auth.uid()) = id);

alter policy "Users can update their own profile"
  on public.profiles
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

alter policy "Users can create their own worlds"
  on public.worlds
  with check ((select auth.uid()) = user_id);

alter policy "Users can update their own worlds"
  on public.worlds
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

alter policy "Users can delete their own worlds"
  on public.worlds
  using ((select auth.uid()) = user_id);

alter policy wiw_follows_owner_manage
  on public.creator_follows
  using ((select auth.uid()) = follower_id)
  with check ((select auth.uid()) = follower_id);

alter policy wiw_life_owner_manage
  on public.user_life_profiles
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);


-- 4) Consolidate overlapping SELECT policies while preserving all current access.
drop policy if exists "Users can read their own worlds" on public.worlds;
drop policy if exists wiw_public_world_read on public.worlds;

create policy wiw_worlds_read_owner_or_public
  on public.worlds
  for select
  to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1
      from public.world_shares s
      where s.world_row_id = worlds.id
        and s.is_published = true
        and s.visibility = 'public'
    )
  );


-- world_branches: owner CRUD; public SELECT only when both linked worlds are public.
drop policy if exists wiw_branch_owner_manage on public.world_branches;
drop policy if exists wiw_public_branch_read on public.world_branches;

create policy wiw_branch_read_owner_or_public
  on public.world_branches
  for select
  to anon, authenticated
  using (
    (
      (select auth.uid()) = owner_id
      and exists (
        select 1
        from public.worlds w
        where w.id = world_branches.child_world_row_id
          and w.user_id = (select auth.uid())
      )
    )
    or
    (
      exists (
        select 1
        from public.world_shares s
        where s.world_row_id = world_branches.child_world_row_id
          and s.is_published = true
          and s.visibility = 'public'
      )
      and exists (
        select 1
        from public.world_shares s
        where s.world_row_id = world_branches.parent_world_row_id
          and s.is_published = true
          and s.visibility = 'public'
      )
    )
  );

create policy wiw_branch_owner_insert
  on public.world_branches
  for insert
  to authenticated
  with check (
    (select auth.uid()) = owner_id
    and exists (
      select 1
      from public.worlds w
      where w.id = world_branches.child_world_row_id
        and w.user_id = (select auth.uid())
    )
  );

create policy wiw_branch_owner_update
  on public.world_branches
  for update
  to authenticated
  using (
    (select auth.uid()) = owner_id
    and exists (
      select 1
      from public.worlds w
      where w.id = world_branches.child_world_row_id
        and w.user_id = (select auth.uid())
    )
  )
  with check (
    (select auth.uid()) = owner_id
    and exists (
      select 1
      from public.worlds w
      where w.id = world_branches.child_world_row_id
        and w.user_id = (select auth.uid())
    )
  );

create policy wiw_branch_owner_delete
  on public.world_branches
  for delete
  to authenticated
  using (
    (select auth.uid()) = owner_id
    and exists (
      select 1
      from public.worlds w
      where w.id = world_branches.child_world_row_id
        and w.user_id = (select auth.uid())
    )
  );


-- world_shares: owners can manage all their rows; anyone can read published public rows.
drop policy if exists wiw_share_owner_manage on public.world_shares;
drop policy if exists wiw_share_public_read on public.world_shares;

create policy wiw_share_read_owner_or_public
  on public.world_shares
  for select
  to anon, authenticated
  using (
    (is_published = true and visibility = 'public')
    or (
      (select auth.uid()) = owner_id
      and (select private.wiw_is_world_owner(world_row_id))
    )
  );

create policy wiw_share_owner_insert
  on public.world_shares
  for insert
  to authenticated
  with check (
    (select auth.uid()) = owner_id
    and (select private.wiw_is_world_owner(world_row_id))
  );

create policy wiw_share_owner_update
  on public.world_shares
  for update
  to authenticated
  using (
    (select auth.uid()) = owner_id
    and (select private.wiw_is_world_owner(world_row_id))
  )
  with check (
    (select auth.uid()) = owner_id
    and (select private.wiw_is_world_owner(world_row_id))
  );

create policy wiw_share_owner_delete
  on public.world_shares
  for delete
  to authenticated
  using (
    (select auth.uid()) = owner_id
    and (select private.wiw_is_world_owner(world_row_id))
  );


-- 5) Cover the foreign keys identified by the database linter.
create index if not exists team_progress_updated_by_idx
  on public.team_progress (updated_by);

create index if not exists world_branches_owner_id_idx
  on public.world_branches (owner_id);

create index if not exists world_shares_owner_id_idx
  on public.world_shares (owner_id);
