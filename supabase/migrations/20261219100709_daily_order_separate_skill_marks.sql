-- Keep existing first-pass score and all stored history unchanged.
alter table public.daily_order_answers
  add column skill_marks jsonb,
  add constraint daily_order_skill_marks_shape check (
    skill_marks is null or (
      study_date >= date '2026-12-20'
      and jsonb_typeof(skill_marks) = 'object'
      and skill_marks <> '{}'::jsonb
      and (skill_marks - array['order','role','spelling']::text[]) = '{}'::jsonb
      and (not (skill_marks ? 'order') or jsonb_typeof(skill_marks->'order') = 'boolean')
      and (not (skill_marks ? 'role') or jsonb_typeof(skill_marks->'role') = 'boolean')
      and (not (skill_marks ? 'spelling') or jsonb_typeof(skill_marks->'spelling') = 'boolean')
    )
  );
grant insert(skill_marks) on public.daily_order_answers to authenticated;
comment on column public.daily_order_answers.skill_marks is
  'First scored attempt for each exercised skill; an absent key means not scored. Same private append-only policy as the answer.';
