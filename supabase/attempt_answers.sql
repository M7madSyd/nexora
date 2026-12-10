-- إجابات كل محاولة: السؤال، اللي اختاره الطالب، الإجابة الصح، وهل صح ولا لأ.
-- بيتكتب مرة واحدة مع recordScore، وبيقرأه /review عشان يعيد الأسئلة اللي غلط فيها.
create table if not exists attempt_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  attempt_id uuid references quiz_attempts(id) on delete cascade,
  question_id text not null,
  chosen_index int,               -- null = الطالب ساب السؤال فاضي
  correct_index int not null,
  is_correct boolean not null,
  subject text,
  lesson text,
  queued_at timestamptz,          -- لما الطالب يضغط «اسألني على دول بعدين»
  created_at timestamptz default now()
);

create index if not exists attempt_answers_user_idx on attempt_answers (user_id, created_at desc);
create index if not exists attempt_answers_attempt_idx on attempt_answers (attempt_id);

alter table attempt_answers enable row level security;

drop policy if exists "answers visible to owner" on attempt_answers;
create policy "answers visible to owner" on attempt_answers for select using (auth.uid() = user_id);

drop policy if exists "users record own answers" on attempt_answers;
create policy "users record own answers" on attempt_answers for insert with check (auth.uid() = user_id);

drop policy if exists "users queue own answers" on attempt_answers;
create policy "users queue own answers" on attempt_answers for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- RLS بتحدد الصفوف، والـGRANT دي بتحدد الوصول للجدول نفسه (زي باقي الجداول في grants.sql)
grant select, insert, update on public.attempt_answers to authenticated;
