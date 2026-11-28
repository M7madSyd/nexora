-- هذاكر معاك: member management (emails + ban) and broadcast announcements
-- Run in the Supabase SQL editor. Idempotent.

alter table profiles add column if not exists email text;
alter table profiles add column if not exists banned boolean not null default false;

-- admins can update any profile (ban/unban); members keep editing only their own
drop policy if exists "admins update any profile" on profiles;
create policy "admins update any profile" on profiles
  for update using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- broadcast announcements: everyone signed in reads, only admins write
create table if not exists announcements (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now()
);

alter table announcements enable row level security;

create policy "members read announcements" on announcements for select using (true);

drop policy if exists "admins insert announcements" on announcements;
create policy "admins insert announcements" on announcements
  for insert with check (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "admins delete announcements" on announcements;
create policy "admins delete announcements" on announcements
  for delete using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

grant select on public.announcements to authenticated;
grant insert, delete on public.announcements to authenticated;

-- backfill the platform owner's email on his profile
update profiles set email = 'botosayed11@gmail.com'
where id = (select id from auth.users where email = 'botosayed11@gmail.com');
