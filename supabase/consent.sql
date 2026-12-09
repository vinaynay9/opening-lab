-- Opening Lab: parent/guardian consent for under-13 accounts (COPPA).
-- Run AFTER schema.sql: Dashboard -> SQL Editor -> New query -> paste -> Run. Safe to re-run (idempotent).
--
-- consent_at   : when a parent or guardian confirmed consent (set by the onboarding "Parent or guardian check").
-- parent_email : optional; stored only if the parent ticked "email me about my child's progress". Never required.
-- RLS is unchanged: the existing "own profile ..." policies already limit every column to the row's owner.
-- delete_my_account() still removes these with the rest of the row (ON DELETE CASCADE from auth.users).

alter table public.profiles add column if not exists consent_at timestamptz;
alter table public.profiles add column if not exists parent_email text;

-- Same rule as isValidEmail() in src/legal.js; lower-case only (the app lower-cases before saving).
alter table public.profiles drop constraint if exists profiles_parent_email_format;
alter table public.profiles add constraint profiles_parent_email_format check (
  parent_email is null or (
    char_length(parent_email) <= 254
    and parent_email = lower(parent_email)
    and parent_email ~ '^[^[:space:]@]{1,64}@[^[:space:]@]+\.[^[:space:]@]{2,}$'
  )
);

-- A parent email can only exist alongside a recorded consent.
alter table public.profiles drop constraint if exists profiles_parent_email_needs_consent;
alter table public.profiles add constraint profiles_parent_email_needs_consent check (parent_email is null or consent_at is not null);

-- Optional, stricter: refuse NEW or UPDATED under-13 profiles without consent. NOT VALID skips rows that already exist,
-- but later updates to those rows are checked, so only enable this once the consent screen is live in auth.js.
-- alter table public.profiles drop constraint if exists profiles_kids_need_consent;
-- alter table public.profiles add constraint profiles_kids_need_consent
--   check (age_bracket is null or age_bracket not in ('u8','8-12') or consent_at is not null) not valid;

comment on column public.profiles.consent_at is 'When a parent/guardian gave consent for an under-13 learner (COPPA).';
comment on column public.profiles.parent_email is 'Optional parent email for future opt-in progress emails. Only set if the parent opted in.';
