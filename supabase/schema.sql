-- Opening Lab: optional Google sign-in + cross-device progress sync.
-- Run once in a NEW, dedicated Supabase project: Dashboard -> SQL Editor -> New query -> paste -> Run,
-- THEN run supabase/hardening.sql the same way. Both are safe to re-run (idempotent).
--
-- Privacy / COPPA: only an AGE BRACKET is stored (never a birthdate), plus experience, goals and minutes/day.
-- No names, emails or photos are copied into these tables (Supabase's auth.users keeps the Google identity).
-- Users can delete everything themselves via delete_my_account() (the "Delete my data" button).

-- ---------- tables ----------
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  age_bracket text check (age_bracket in ('u8','8-12','13-17','18+')),
  experience text check (experience in ('new','rules','casual','club')),
  goals text[] not null default '{}'
    check (goals <@ array['rules','friends','openings','tactics','rating','teach']::text[] and cardinality(goals) <= 6),
  minutes_per_day int check (minutes_per_day between 1 and 600),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One row per user: the app's persisted progress object (minus the device-only game cache).
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint progress_is_object check (jsonb_typeof(data) = 'object'),
  constraint progress_size check (pg_column_size(data) < 2000000)
);

-- Indexes: every query filters on user_id, which is each table's primary key (a unique b-tree index), so no
-- extra index is needed. This one supports admin housekeeping (e.g. finding stale rows) without a scan.
create index if not exists progress_updated_at_idx on public.progress (updated_at);

-- ---------- row-level security: each user can only read and write their own rows ----------
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

drop policy if exists "own profile select" on public.profiles;
drop policy if exists "own profile insert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
drop policy if exists "own profile delete" on public.profiles;
-- (select auth.uid()) is evaluated once per statement instead of per row (Supabase performance advice).
create policy "own profile select" on public.profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "own profile insert" on public.profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own profile delete" on public.profiles for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "own progress select" on public.progress;
drop policy if exists "own progress insert" on public.progress;
drop policy if exists "own progress update" on public.progress;
drop policy if exists "own progress delete" on public.progress;
create policy "own progress select" on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "own progress insert" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own progress update" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own progress delete" on public.progress for delete to authenticated using ((select auth.uid()) = user_id);

-- Signed-out visitors (the anon role) get nothing at all. Signed-in users get only what the app uses: profiles are
-- upserted directly (RLS + CHECK constraints above), progress is read directly but written ONLY via merge_progress().
revoke all on public.profiles, public.progress from public, anon, authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, delete on public.progress to authenticated;

-- ---------- functions ----------
-- merge_progress(patch) and delete_my_account() (plus the private schema, rate limit and default-privilege lockdown)
-- live in supabase/hardening.sql. Run it right after this file; both are idempotent.
-- (Earlier versions defined public.merge_progress as a SECURITY INVOKER table write and public.delete_my_account as
-- SECURITY DEFINER here; hardening.sql replaces both with invoker wrappers around private.* definer functions.)
