-- The account page reads and upserts only the signed-in user's own profile.
-- RLS policies enforce row ownership; these grants enable the required SQL operations.
grant select, insert, update on table public.profiles to authenticated;
