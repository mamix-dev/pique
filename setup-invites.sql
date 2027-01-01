-- Pique invite codes: friends can sign up on their own, but only with a code you made.
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- Pique's Me > Invite friends page gives you this file with your user id already filled in.
-- Safe to run again.

-- Who may make invite codes.
create table if not exists public.pique_admins (
  id uuid primary key references auth.users(id) on delete cascade
);
insert into public.pique_admins (id)
select id from auth.users where id::text = 'PASTE-YOUR-USER-ID'
on conflict do nothing;

-- The codes. uses_left counts how many more people can sign up with a code.
create table if not exists public.invite_codes (
  code text primary key check (code ~ '^[A-Z0-9]{8,24}$'),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  uses_left int not null default 1 check (uses_left >= 0 and uses_left <= 50),
  expires_at timestamptz,
  used_by text[] not null default '{}'
);

create or replace function public.is_pique_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.pique_admins where id = (select auth.uid()));
$$;

alter table public.pique_admins enable row level security;
alter table public.invite_codes enable row level security;

drop policy if exists "see own admin row" on public.pique_admins;
create policy "see own admin row" on public.pique_admins
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "admins read codes" on public.invite_codes;
drop policy if exists "admins make codes" on public.invite_codes;
drop policy if exists "admins delete codes" on public.invite_codes;
create policy "admins read codes" on public.invite_codes
  for select to authenticated using ((select public.is_pique_admin()));
create policy "admins make codes" on public.invite_codes
  for insert to authenticated with check ((select public.is_pique_admin()) and created_by = (select auth.uid()) and used_by = '{}');
create policy "admins delete codes" on public.invite_codes
  for delete to authenticated using ((select public.is_pique_admin()));

revoke all on public.pique_admins, public.invite_codes from anon, public;
revoke all on public.pique_admins, public.invite_codes from authenticated;
grant select on public.pique_admins to authenticated;
grant select, insert, delete on public.invite_codes to authenticated;
revoke all on function public.is_pique_admin() from anon, public;
grant execute on function public.is_pique_admin() to authenticated;

-- The gate: every new account must carry a valid, unused, unexpired code.
-- It runs inside the database, so nobody can skip it from a browser.
create or replace function public.pique_check_invite() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  c text := upper(btrim(coalesce(new.raw_user_meta_data ->> 'invite', '')));
  r public.invite_codes%rowtype;
begin
  if c = '' then
    raise exception 'PIQUE_INVITE_REQUIRED';
  end if;
  select * into r from public.invite_codes where code = c for update;
  if not found or r.uses_left < 1 or (r.expires_at is not null and r.expires_at < now()) then
    raise exception 'PIQUE_INVITE_INVALID';
  end if;
  update public.invite_codes
     set uses_left = uses_left - 1,
         used_by = used_by || split_part(coalesce(new.email, ''), '@', 1)
   where code = c;
  new.raw_user_meta_data := new.raw_user_meta_data - 'invite';
  return new;
end;
$$;
revoke all on function public.pique_check_invite() from anon, authenticated, public;

drop trigger if exists pique_invite_gate on auth.users;
create trigger pique_invite_gate
  before insert on auth.users
  for each row execute function public.pique_check_invite();
