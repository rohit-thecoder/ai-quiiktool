-- Run after 003. Change only the question count constraint; preserve all rows.
begin;
alter table public.quick_revision drop constraint if exists quick_revision_questions_check;
alter table public.quick_revision drop constraint if exists quick_revision_questions_count_check;
alter table public.quick_revision add constraint quick_revision_questions_count_check
 check (case when jsonb_typeof(questions) = 'array'
 then jsonb_array_length(questions) between 1 and 200 else false end);
commit;
-- RLS, grants, updated_by and existing published content remain unchanged.
