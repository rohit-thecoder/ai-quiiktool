-- Transactional reset and a per-user assessment write limit.
create or replace function public.reset_learning_data(p_user_id text)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  delete from public.test_attempts where user_id=p_user_id;
  delete from public.study_progress where user_id=p_user_id;
end;
$$;
revoke all on function public.reset_learning_data(text) from public,anon,authenticated;
grant execute on function public.reset_learning_data(text) to service_role;

create or replace function public.limit_assessment_writes()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id,0));
  if exists(select 1 from public.test_attempts where id=new.id) then return new; end if;
  if (select count(*) from public.test_attempts where user_id=new.user_id and created_at > now()-interval '1 hour') >= 30 then
    raise exception using errcode='P0001', message='assessment_rate_limit';
  end if;
  return new;
end;
$$;
revoke all on function public.limit_assessment_writes() from public,anon,authenticated;
grant execute on function public.limit_assessment_writes() to service_role;
drop trigger if exists assessment_write_limit on public.test_attempts;
create trigger assessment_write_limit before insert on public.test_attempts for each row execute function public.limit_assessment_writes();
