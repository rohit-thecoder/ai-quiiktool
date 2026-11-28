-- Run in the Supabase SQL editor, after enabling Clerk third-party auth.
-- Clerk subject is text, not a Supabase auth.users UUID.
create table if not exists public.test_attempts (
 id uuid primary key,
 user_id text not null,
 topic_slug text not null,
 score integer not null check(score between 0 and 100),
 correct integer not null check(correct >= 0),
 total integer not null check(total between 1 and 100),
 answers jsonb not null,
 created_at timestamptz not null default now(),
 check(correct <= total)
);
create index if not exists attempts_user_date on public.test_attempts(user_id,created_at desc);
create table if not exists public.study_progress (
 user_id text not null,
 topic_slug text not null,
 completed boolean not null default false,
 bookmarked boolean not null default false,
 note text not null default '' check(char_length(note)<=5000),
 updated_at timestamptz not null default now(),
 primary key(user_id,topic_slug)
);
alter table public.test_attempts enable row level security;
alter table public.study_progress enable row level security;
revoke all on public.test_attempts,public.study_progress from anon,authenticated;
grant select on public.test_attempts,public.study_progress to authenticated;
grant select,insert,update,delete on public.test_attempts,public.study_progress to service_role;
drop policy if exists own_attempts on public.test_attempts;
create policy own_attempts on public.test_attempts for select to authenticated using (user_id=(select auth.jwt()->>'sub'));
drop policy if exists own_progress on public.study_progress;
create policy own_progress on public.study_progress for select to authenticated using (user_id=(select auth.jwt()->>'sub'));
-- All writes use verified Clerk sessions in server routes. Direct browser writes are denied.
