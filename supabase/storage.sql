-- هذاكر معاك: storage bucket + policies for the file library (run in Supabase SQL editor)

insert into storage.buckets (id, name, public)
values ('documents', 'documents', true)
on conflict (id) do nothing;

drop policy if exists "public read documents" on storage.objects;
drop policy if exists "members upload documents" on storage.objects;
drop policy if exists "owners delete own documents" on storage.objects;

create policy "public read documents" on storage.objects
  for select using (bucket_id = 'documents');

create policy "members upload documents" on storage.objects
  for insert with check (bucket_id = 'documents' and auth.role() = 'authenticated');

create policy "owners delete own documents" on storage.objects
  for delete using (bucket_id = 'documents' and auth.uid() = owner);
