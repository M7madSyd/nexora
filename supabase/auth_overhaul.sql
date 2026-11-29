-- هذاكر معاك: auth overhaul (idempotent, additive; deletes no existing data)

-- 1) admin check without RLS recursion
create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin') $$;
grant execute on function public.is_admin() to authenticated;

-- 2) profiles: members read only their own row; admins read all
drop policy if exists "profiles are viewable by members" on profiles;
drop policy if exists "profiles select own or admin" on profiles;
create policy "profiles select own or admin" on profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "admins update any profile" on profiles;
create policy "admins update any profile" on profiles
  for update using (public.is_admin());

-- members must not self-promote or unban: lock role/banned columns for non-admins
create or replace function public.profiles_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    new.role := old.role;
    new.banned := old.banned;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_trg on profiles;
create trigger profiles_guard_trg before update on profiles
  for each row execute function public.profiles_guard();

-- 3) per-user synced data (lesson/story progress, settings): owner-only
create table if not exists user_data (
  user_id uuid not null references auth.users on delete cascade,
  key text not null check (char_length(key) <= 64),
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table user_data enable row level security;
drop policy if exists "user_data select own" on user_data;
drop policy if exists "user_data insert own" on user_data;
drop policy if exists "user_data update own" on user_data;
drop policy if exists "user_data delete own" on user_data;
create policy "user_data select own" on user_data for select using (auth.uid() = user_id);
create policy "user_data insert own" on user_data for insert with check (auth.uid() = user_id);
create policy "user_data update own" on user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_data delete own" on user_data for delete using (auth.uid() = user_id);
grant select, insert, update, delete on public.user_data to authenticated;

-- 4) owner delete policies for scores
drop policy if exists "attempts delete own" on quiz_attempts;
create policy "attempts delete own" on quiz_attempts for delete using (auth.uid() = user_id);
grant delete on public.quiz_attempts to authenticated;

-- 5) account deletion (own account only; cascades profile, scores, favorites, user_data)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  delete from public.documents where owner = auth.uid() and false; -- documents keep (owner set null); files removed client-side first
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 6) block self-promotion on first insert (applied live after the first run)
create or replace function public.profiles_guard_ins() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    new.role := 'student';
    new.banned := false;
  end if;
  return new;
end $$;
drop trigger if exists profiles_guard_ins_trg on profiles;
create trigger profiles_guard_ins_trg before insert on profiles
  for each row execute function public.profiles_guard_ins();
