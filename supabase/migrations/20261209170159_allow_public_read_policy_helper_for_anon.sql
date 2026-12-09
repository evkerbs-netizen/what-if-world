-- The unified world_shares SELECT policy is also evaluated for anonymous readers.
-- The helper always returns false when auth.uid() is null, so this does not
-- reveal any private ownership information to anonymous users.
grant execute on function public.wiw_is_world_owner(uuid) to anon;
