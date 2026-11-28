-- One atomic published set; no existing learning tables are modified.
begin;
create table if not exists public.quick_revision (
 id smallint primary key check (id = 1),
 questions jsonb not null check (case when jsonb_typeof(questions) = 'array' then jsonb_array_length(questions) = 10 else false end),
 updated_at timestamptz not null default now(),
 updated_by text not null check (char_length(updated_by) between 1 and 128)
);
alter table public.quick_revision enable row level security;
revoke all on public.quick_revision from public, anon, authenticated;
grant select,insert,update on public.quick_revision to service_role;
commit;
-- No direct browser reads or writes. The public server page returns only validated published questions.
-- No seed insert: the application provides starter questions until the first publish.
