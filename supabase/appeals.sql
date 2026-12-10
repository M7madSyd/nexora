-- هذاكر معاك: appeals queue (run in Supabase SQL editor)
-- Holds an appeal on one essay answer: the student's text, the AI grade and its
-- reasoning, and the reviewer's final mark. The UI that creates appeals stays
-- hidden until the AI grader exists; the table, the admin view and the status
-- field are ready now.

create table if not exists appeals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  quiz_id text not null,                 -- e.g. comp/physics/abc123
  attempt_at timestamptz,                -- when the paper was submitted
  question_id text not null,             -- question the essay belongs to
  question_text text not null,
  essay_text text not null,
  ai_grade numeric,                      -- mark the AI gave
  ai_max numeric,                        -- out of
  ai_reason text,                        -- the AI's reasoning, shown to the reviewer
  ai_model text,
  status text not null default 'pending' check (status in ('pending','regraded','closed')),
  final_mark numeric,                    -- reviewer's mark
  admin_note text,
  reviewed_by uuid references profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists appeals_pending_idx on appeals (created_at) where status = 'pending';
create index if not exists appeals_user_idx on appeals (user_id, created_at desc);
create index if not exists appeals_quiz_idx on appeals (quiz_id);

alter table appeals enable row level security;

-- student: create their own appeal, read their own appeals (status shows on the result screen)
drop policy if exists "appeals insert own" on appeals;
create policy "appeals insert own" on appeals
  for insert with check (auth.uid() = user_id);

drop policy if exists "appeals select own" on appeals;
create policy "appeals select own" on appeals
  for select using (auth.uid() = user_id);

-- admin: see every appeal, set the final mark and status
drop policy if exists "appeals admin select" on appeals;
create policy "appeals admin select" on appeals
  for select using (public.is_admin());

drop policy if exists "appeals admin update" on appeals;
create policy "appeals admin update" on appeals
  for update using (public.is_admin()) with check (public.is_admin());

-- RLS بتحدد الصفوف، والـGRANT دي بتحدد الوصول للجدول نفسه (زي باقي الجداول في grants.sql)
grant select, insert on public.appeals to authenticated;
grant update on public.appeals to authenticated;
