-- هذاكر معاك: roles + admin privileges (run in Supabase SQL editor)

alter table profiles add column if not exists role text not null default 'student';

-- admins can delete any library document
drop policy if exists "admins delete any documents" on documents;
create policy "admins delete any documents" on documents
  for delete using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- make the platform owner an admin (his signup email)
update profiles set role = 'admin'
where id = (select id from auth.users where email = 'botosayed11@gmail.com');
