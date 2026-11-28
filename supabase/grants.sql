-- هذاكر معاك: table grants for the anonymous/authenticated API roles (run in Supabase SQL editor)
-- RLS policies decide the rows; these GRANTs decide table-level access. Idempotent.

grant select on public.documents to anon;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.documents to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, insert, delete on public.favorites to authenticated;
