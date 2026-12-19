-- Accept the expanded English bank without changing existing answers or access policies.
alter table public.daily_order_answers
  drop constraint daily_order_answers_bank_item_check,
  drop constraint daily_order_answers_bank_revision_check,
  add constraint daily_order_answers_bank_item_revision_check check (
    (bank_revision in ('legacy-v1', '20261213q14') and bank_item between 0 and 79)
    or (bank_revision = '20261219bank2' and bank_item between 0 and 119)
  );
