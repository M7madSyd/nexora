-- هذاكر معاك: AI usage caps (run in Supabase SQL editor)
-- One row per (student, day, kind). The counters are what keeps the free
-- Workers AI tier from being burned by one account, so the take/refund pair is
-- the only way in: there are no insert/update policies on the table itself.
-- kind: 'explain' (اشرحلي الدرس) | 'grade' (تصحيح مقالي)

create table if not exists ai_usage (
  user_id uuid not null references profiles(id) on delete cascade,
  day date not null default current_date,
  kind text not null check (kind in ('explain','grade')),
  count int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, day, kind)
);

create index if not exists ai_usage_day_idx on ai_usage (day, kind);

alter table ai_usage enable row level security;

-- admins can read the counters; students cannot read or write the table directly
drop policy if exists "ai_usage admin select" on ai_usage;
create policy "ai_usage admin select" on ai_usage
  for select using (public.is_admin());

-- Take one slot atomically. Returns ok + how many are left, or why it was refused.
create or replace function public.ai_usage_take(p_kind text, p_user_cap int, p_day_cap int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_user int;
  v_day int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'anon');
  end if;
  if p_kind not in ('explain','grade') or p_user_cap is null or p_day_cap is null then
    return jsonb_build_object('ok', false, 'reason', 'bad_request');
  end if;

  -- serialise callers per (day, kind) so the account-wide count is exact
  perform pg_advisory_xact_lock(hashtext('ai_usage:' || p_kind || ':' || current_date::text));

  select coalesce(sum(count), 0) into v_day
    from ai_usage where day = current_date and kind = p_kind;
  if v_day >= p_day_cap then
    return jsonb_build_object('ok', false, 'reason', 'day', 'used', v_day, 'cap', p_day_cap);
  end if;

  select coalesce(count, 0) into v_user
    from ai_usage where user_id = v_uid and day = current_date and kind = p_kind;
  v_user := coalesce(v_user, 0);
  if v_user >= p_user_cap then
    return jsonb_build_object('ok', false, 'reason', 'user', 'used', v_user, 'cap', p_user_cap);
  end if;

  insert into ai_usage (user_id, day, kind, count)
  values (v_uid, current_date, p_kind, 1)
  on conflict (user_id, day, kind)
  do update set count = ai_usage.count + 1, updated_at = now();

  return jsonb_build_object(
    'ok', true,
    'used', v_user + 1,
    'left', greatest(p_user_cap - (v_user + 1), 0),
    'day_used', v_day + 1,
    'day_cap', p_day_cap
  );
end $$;

-- Give the slot back when the model call failed after it was taken.
create or replace function public.ai_usage_refund(p_kind text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null or p_kind not in ('explain','grade') then
    return;
  end if;
  update ai_usage
     set count = greatest(count - 1, 0), updated_at = now()
   where user_id = v_uid and day = current_date and kind = p_kind;
end $$;

revoke all on function public.ai_usage_take(text, int, int) from public;
revoke all on function public.ai_usage_refund(text) from public;
grant execute on function public.ai_usage_take(text, int, int) to authenticated;
grant execute on function public.ai_usage_refund(text) to authenticated;

-- Peek at today's remaining slots without spending one. The lesson page calls
-- this before the student presses «اشرحلي الدرس» so the number shows up front,
-- not only after the explanation is done.
create or replace function public.ai_usage_left(p_kind text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_user int;
  v_day int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'anon');
  end if;
  select coalesce(count, 0) into v_user
    from ai_usage where user_id = v_uid and day = current_date and kind = p_kind;
  select coalesce(sum(count), 0) into v_day
    from ai_usage where day = current_date and kind = p_kind;
  return jsonb_build_object('ok', true, 'used', v_user, 'day_used', v_day);
end $$;

grant execute on function public.ai_usage_left(text) to authenticated;
