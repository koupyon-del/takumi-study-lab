-- Private, append-only student responses; independent of quiz and drill history.
create table public.daily_lesson_feedback (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_date date not null,
  response_id uuid not null,
  reaction text not null check (reaction in ('understood','explain','stuck')),
  note text not null default '' check (char_length(note) <= 160),
  received_at timestamptz not null default now(),
  primary key(user_id, lesson_date, response_id)
);
alter table public.daily_lesson_feedback enable row level security;
revoke all on table public.daily_lesson_feedback from public, anon, authenticated;
grant select on table public.daily_lesson_feedback to authenticated;
grant insert (user_id, lesson_date, response_id, reaction, note)
  on table public.daily_lesson_feedback to authenticated;
create policy feedback_read_own on public.daily_lesson_feedback for select to authenticated
  using ((select auth.uid()) = user_id);
create policy feedback_add_own on public.daily_lesson_feedback for insert to authenticated
  with check ((select auth.uid()) = user_id);
