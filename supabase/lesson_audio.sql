-- هذاكر معاك: bucket صوت الشرح (run in Supabase SQL editor)
-- الدرس بيتحول لصوت مرة واحدة بس، والملف بيتقرأ للجميع عبر اللينك العام،
-- والكتابة على المتصفح المسجل بس.

insert into storage.buckets (id, name, public)
values ('lesson-audio', 'lesson-audio', true)
on conflict (id) do update set public = true;

drop policy if exists "lesson audio read" on storage.objects;
create policy "lesson audio read" on storage.objects
  for select to public using (bucket_id = 'lesson-audio');

drop policy if exists "lesson audio insert" on storage.objects;
create policy "lesson audio insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'lesson-audio');

drop policy if exists "lesson audio update" on storage.objects;
create policy "lesson audio update" on storage.objects
  for update to authenticated using (bucket_id = 'lesson-audio') with check (bucket_id = 'lesson-audio');
