-- كاش شرح الدرس: الشرح بيتولد مرة واحدة لكل درس ويتقرأ لكل الطلبة، عشان الحد اليومي للموديل ما يتاكلش.
create table if not exists ai_explain_cache (
  lesson_key text primary key,      -- "<subject_id>:<lesson_id>"
  subject_id text not null,
  lesson_id text not null,
  text text not null,
  model text,
  created_at timestamptz default now()
);

alter table ai_explain_cache enable row level security;

drop policy if exists "explain cache readable by members" on ai_explain_cache;
create policy "explain cache readable by members" on ai_explain_cache for select using (true);

drop policy if exists "explain cache insert by members" on ai_explain_cache;
create policy "explain cache insert by members" on ai_explain_cache for insert with check (true);

grant select, insert on public.ai_explain_cache to authenticated;
