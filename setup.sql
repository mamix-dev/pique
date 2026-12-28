-- Pique: paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- Safe to run again if you need to.

create table if not exists public.players (
  id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.srs (
  id uuid primary key references auth.users(id) on delete cascade,
  items jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Keep rows a sensible size.
alter table public.players drop constraint if exists players_size;
alter table public.players add constraint players_size check (pg_column_size(data) < 200000);
alter table public.srs drop constraint if exists srs_size;
alter table public.srs add constraint srs_size check (pg_column_size(items) < 400000);

-- Row-level security: nobody gets in unless signed in,
-- everyone signed in can see the scoreboard, and each person writes only their own rows.
alter table public.players enable row level security;
alter table public.srs enable row level security;

drop policy if exists "read scoreboard" on public.players;
drop policy if exists "insert own player row" on public.players;
drop policy if exists "update own player row" on public.players;
drop policy if exists "read own review data" on public.srs;
drop policy if exists "insert own review data" on public.srs;
drop policy if exists "update own review data" on public.srs;

create policy "read scoreboard" on public.players
  for select to authenticated using (true);
create policy "insert own player row" on public.players
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "update own player row" on public.players
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "read own review data" on public.srs
  for select to authenticated using ((select auth.uid()) = id);
create policy "insert own review data" on public.srs
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "update own review data" on public.srs
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

revoke all on public.players, public.srs from anon;
grant select, insert, update on public.players, public.srs to authenticated;

-- Live scoreboard updates (your rival's score changes without a refresh).
do $$
begin
  alter publication supabase_realtime add table public.players;
exception when duplicate_object then null;
end $$;
