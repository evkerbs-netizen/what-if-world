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

-- No service-role key is needed in the browser. Never expose that secret.
