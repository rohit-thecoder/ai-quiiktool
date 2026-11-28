-- Read-only checks in SQL Editor. No records or secrets are returned.
select table_name,column_name,data_type from information_schema.columns
where table_schema='public' and table_name in ('test_attempts','study_progress')
order by table_name,ordinal_position;
select tablename,rowsecurity from pg_tables where schemaname='public' and tablename in ('test_attempts','study_progress');
select grantee,table_name,privilege_type from information_schema.role_table_grants
where table_schema='public' and table_name in ('test_attempts','study_progress') and grantee in ('service_role','authenticated','anon')
order by table_name,grantee,privilege_type;
select trigger_name,event_object_table from information_schema.triggers where trigger_schema='public' and event_object_table='test_attempts';
