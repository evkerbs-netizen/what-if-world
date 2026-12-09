-- WHAT IF WORLD — accounts and cloud-save foundation
-- Run this in the SQL Editor of a NEW Supabase project dedicated to WHAT IF WORLD.
-- Do not run this in the Alice's English World project.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.worlds (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  world_id text not null,
  title text not null default '',
  world_data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, world_id)
);

create index if not exists worlds_user_updated_idx
  on public.worlds (user_id, updated_at desc);

alter table public.profiles enable row level security;
alter table public.worlds enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can read their own worlds" on public.worlds;
create policy "Users can read their own worlds"
  on public.worlds for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own worlds" on public.worlds;
create policy "Users can create their own worlds"
  on public.worlds for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own worlds" on public.worlds;
create policy "Users can update their own worlds"
  on public.worlds for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own worlds" on public.worlds;
create policy "Users can delete their own worlds"
  on public.worlds for delete
  using (auth.uid() = user_id);

-- The account page needs these operations; row-level policies still restrict
-- each authenticated user to their own profile and worlds.
grant select, insert, update on table public.profiles to authenticated;
grant select on table public.worlds to anon;
grant select, insert, update, delete on table public.worlds to authenticated;

-- Keep profile rows in sync with Supabase Auth registrations.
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

-- No service-role key is needed in the browser. Never expose that secret.
