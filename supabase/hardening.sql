-- Opening Lab: security hardening. Run AFTER schema.sql, in Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Idempotent: safe to run any number of times. (schema.sql already contains the same definitions for fresh installs.)
--
-- What it does
--  1. Locks down privileges: anon gets nothing; authenticated gets only the exact table rights the app uses (no
--     TRUNCATE/REFERENCES/TRIGGER), and progress rows can be written ONLY through merge_progress().
--  2. Moves the SECURITY DEFINER code into a non-exposed schema `private` (PostgREST only serves `public`), leaving thin
--     SECURITY INVOKER wrappers in public. Clears the Security Advisor warnings for delete_my_account().
--  3. merge_progress(): payload validation (object, <= 64 keys, safe key names, <= 900 KB), strips device-only keys
--     (name, mygamesLast, mygames) and a per-user rate limit (60 writes/minute).
--  4. Removes device-only keys already stored by older app builds (child's certificate name, chess.com username).
--  5. Revokes EXECUTE on the dashboard-created event-trigger helper public.rls_auto_enable() from API roles.
--  6. Default privileges: future tables/functions/sequences created by `postgres` in public are NOT auto-granted to
--     anon/authenticated (grant explicitly when you add something).

begin;

-- ---------- 1. table privileges ----------
revoke all on table public.profiles, public.progress from public, anon, authenticated;
grant select, insert, update, delete on table public.profiles to authenticated;   -- direct upsert from the app; RLS + CHECKs
grant select, delete on table public.progress to authenticated;                   -- writes only via merge_progress()

-- RLS stays on (schema.sql).
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
-- Progress insert/update policies are no longer reachable (no grant), but keep them harmless and explicit.

-- ---------- 2. private schema for privileged code ----------
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;   -- needed by the invoker wrappers; `private` is NOT in the API's exposed schemas

-- Rate-limit bookkeeping (not reachable through the API at all).
create table if not exists private.rate_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_start timestamptz not null default now(),
  calls int not null default 0
);
alter table private.rate_limits enable row level security;  -- no policies: only the definer functions (owner) touch it
revoke all on table private.rate_limits from public, anon, authenticated;

-- ---------- 3. merge_progress ----------
create or replace function private.merge_progress(patch jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  ts timestamptz;
  k text;
  n int := 0;
  n_calls int;
begin
  if me is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if patch is null or jsonb_typeof(patch) <> 'object' then raise exception 'patch must be a JSON object' using errcode = '22023'; end if;
  if octet_length(patch::text) > 921600 then raise exception 'patch too large' using errcode = 'PT413'; end if;
  for k in select jsonb_object_keys(patch) loop
    n := n + 1;
    if n > 64 then raise exception 'too many keys' using errcode = '22023'; end if;
    if k !~ '^[A-Za-z_][A-Za-z0-9_]{0,40}$' then raise exception 'bad key' using errcode = '22023'; end if;
  end loop;

  -- per-user rate limit: 60 calls per rolling minute window
  insert into private.rate_limits as r (user_id, window_start, calls) values (me, now(), 1)
  on conflict (user_id) do update
    set calls = case when r.window_start < now() - interval '1 minute' then 1 else r.calls + 1 end,
        window_start = case when r.window_start < now() - interval '1 minute' then now() else r.window_start end
  returning r.calls into n_calls;
  -- PTxxx error codes make PostgREST answer with that HTTP status (429 Too Many Requests)
  if n_calls > 60 then raise exception 'rate limited, try again in a minute' using errcode = 'PT429'; end if;

  -- device-only keys are never stored (see SKIP in src/auth.js)
  patch := patch - 'name' - 'mygamesLast' - 'mygames' - '_ts';

  insert into public.progress as p (user_id, data, updated_at)
    values (me, patch, now())
  on conflict (user_id) do update
    set data = (p.data || excluded.data) - 'name' - 'mygamesLast' - 'mygames' - '_ts', updated_at = now()
  returning p.updated_at into ts;
  return ts;
end $$;
revoke all on function private.merge_progress(jsonb) from public, anon;
grant execute on function private.merge_progress(jsonb) to authenticated;

-- Public API stays the same: POST /rest/v1/rpc/merge_progress {"patch": {...}}
create or replace function public.merge_progress(patch jsonb)
returns timestamptz
language sql
security invoker
set search_path = ''
as $$ select private.merge_progress(patch) $$;
revoke all on function public.merge_progress(jsonb) from public, anon;
grant execute on function public.merge_progress(jsonb) to authenticated;

-- ---------- delete_my_account ----------
-- Deletes only the caller (auth.uid(); takes no argument, so it can't be pointed at anyone else).
-- profiles/progress/rate_limits rows go with it via ON DELETE CASCADE.
create or replace function private.delete_current_user()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function private.delete_current_user() from public, anon;
grant execute on function private.delete_current_user() to authenticated;

create or replace function public.delete_my_account()
returns void
language sql
security invoker
set search_path = ''
as $$ select private.delete_current_user() $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ---------- 4. purge device-only keys stored by older builds ----------
update public.progress
   set data = data - 'name' - 'mygamesLast' - 'mygames' - '_ts'
 where data ?| array['name', 'mygamesLast', 'mygames', '_ts'];

-- ---------- 5. dashboard event-trigger helper ----------
-- public.rls_auto_enable() is created by "Enable RLS on new tables automatically". It is an event-trigger function:
-- Postgres never checks EXECUTE when firing an event trigger (and such functions can't be called directly), so
-- revoking EXECUTE from the API roles keeps the trigger working while clearing the advisor warning.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end $$;

-- ---------- 6. no implicit grants on future objects ----------
-- Supabase's defaults grant every new public table/function/sequence to anon + authenticated. Turn that off for objects
-- created by `postgres` (the dashboard/SQL editor role). Grant explicitly when you add something.
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke execute on functions from public, anon, authenticated;
alter default privileges for role postgres in schema private revoke all on tables from public, anon, authenticated;
alter default privileges for role postgres in schema private revoke execute on functions from public, anon, authenticated;

-- Existing sequences/functions in public: anon gets nothing.
revoke all on all sequences in schema public from anon;
revoke execute on all functions in schema public from anon;

commit;

-- ---------- verify (optional; run separately) ----------
-- select grantee, table_name, privilege_type from information_schema.role_table_grants
--   where table_schema = 'public' and grantee in ('anon','authenticated') order by 1,2,3;
--   -> authenticated: profiles SELECT/INSERT/UPDATE/DELETE, progress SELECT/DELETE. No anon rows.
-- select p.proname, p.prosecdef, p.proconfig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--   where n.nspname in ('public','private') order by 1;
--   -> public.* prosecdef=false; private.merge_progress / private.delete_current_user prosecdef=true, search_path="".
-- Then: Dashboard -> Advisors -> Security Advisor -> Refresh (expect 0 errors, 0 warnings from these functions).
