-- Separate private append-only storage; do not change existing quiz history.
create table public.daily_order_answers (
  user_id uuid not null references auth.users(id) on delete cascade,
  study_date date not null,
  run_id uuid not null,
  question_no smallint not null check (question_no between 1 and 20),
  bank_item smallint not null check (bank_item between 0 and 79),
  bank_revision text not null check (bank_revision in ('legacy-v1', '20261213q14')),
  independent_correct boolean not null,
  received_at timestamptz not null default now(),
  primary key (user_id, study_date, run_id, question_no)
);
alter table public.daily_order_answers enable row level security;
revoke all on table public.daily_order_answers from public, anon, authenticated;
grant select on table public.daily_order_answers to authenticated;
grant insert(user_id, study_date, run_id, question_no, bank_item, bank_revision, independent_correct)
  on table public.daily_order_answers to authenticated;
grant all on table public.daily_order_answers to service_role;
create policy daily_order_select_own on public.daily_order_answers for select to authenticated
  using ((select auth.uid()) = user_id);
create policy daily_order_insert_own on public.daily_order_answers for insert to authenticated
  with check ((select auth.uid()) = user_id);
comment on table public.daily_order_answers is
  'Private Study Lab daily bilingual order results. Each run is separate; resends never change prior answers. Legacy wrong results can include skips or hints.';
