-- هذاكر معاك database schema (run in Supabase SQL editor)

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  owner uuid references profiles(id) on delete set null,
  title text not null,
  subject text not null,
  kind text not null default 'مذكرة',
  storage_path text not null,
  created_at timestamptz default now()
);

create table if not exists quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  quiz_id text not null,
  score int not null,
  total int not null,
  created_at timestamptz default now()
);

create table if not exists favorites (
  user_id uuid references profiles(id) on delete cascade,
  lesson_id text not null,
  created_at timestamptz default now(),
  primary key (user_id, lesson_id)
);

-- Row level security
alter table profiles enable row level security;
alter table documents enable row level security;
alter table quiz_attempts enable row level security;
alter table favorites enable row level security;

create policy "profiles are viewable by members" on profiles for select using (true);
create policy "users edit own profile" on profiles for update using (auth.uid() = id);
create policy "users insert own profile" on profiles for insert with check (auth.uid() = id);

create policy "documents viewable by members" on documents for select using (true);
create policy "users upload own documents" on documents for insert with check (auth.uid() = owner);
create policy "users delete own documents" on documents for delete using (auth.uid() = owner);

create policy "attempts visible to owner" on quiz_attempts for select using (auth.uid() = user_id);
create policy "users record own attempts" on quiz_attempts for insert with check (auth.uid() = user_id);

create policy "favorites visible to owner" on favorites for select using (auth.uid() = user_id);
create policy "users manage own favorites" on favorites for insert with check (auth.uid() = user_id);
create policy "users delete own favorites" on favorites for delete using (auth.uid() = user_id);

-- Storage bucket for PDFs (run once):
-- insert into storage.buckets (id, name, public) values ('documents', 'documents', true);
