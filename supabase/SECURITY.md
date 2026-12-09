# Opening Lab: security and data handling

Opening Lab is a static single-page app on GitHub Pages (`https://chess.vinays.dev`). Optional Google sign-in through
Supabase syncs learning progress between devices. Children (5–12) and adults use it, so the rule is: **store as
little as possible, and treat everything that comes back from storage or the network as untrusted.**

## What is stored where

| Data | Where | Notes |
|---|---|---|
| Learning progress (lessons, openings seen, puzzles, streaks, kids map, settings) | Browser `localStorage` (`openingLab.v1`); if signed in, also `public.progress.data` (one jsonb row per user) | No free text except what's listed below. |
| Certificate name (`P.name`) | **Device only** | May be a child's real name. Never synced (the client skips it and the server strips it). |
| chess.com username + game-analysis cache (`P.mygames`) | **Device only** | Re-fetchable public data. Never synced. |
| Learning profile: age bracket (`u8`, `8-12`, `13-17`, `18+`), experience, goals, minutes/day | `public.profiles` + device | CHECK constraints allow only these values. Never a birthdate. |
| Google identity (email, name, photo URL) | Supabase `auth.users` / `auth.identities` (managed by Supabase) | Not copied into our tables. The app keeps name/email/photo **in memory only** for display. |
| Session | Browser `localStorage` (`openingLab.auth`): access token, refresh token, expiry, user id | No email/name/photo, no Google `provider_token`. |
| PKCE verifier, return route | `sessionStorage` (this tab only), deleted after use | |
| Rate-limit counter | `private.rate_limits` (not reachable through the API) | Deleted with the account. |

**Deletion:** "Delete my data" calls `delete_my_account()`, which deletes the caller's `auth.users` row; `profiles`,
`progress` and `rate_limits` rows go with it (`ON DELETE CASCADE`). "Delete and clear this device too" also wipes
local progress. Signing out keeps local progress but revokes the session.

## Threat model

| Threat | Mitigation |
|---|---|
| Reading or changing another user's data | RLS on every table, policies `auth.uid() = user_id` for `authenticated` only; `anon` has no grants; definer functions only ever act on `auth.uid()`. |
| XSS (stealing tokens from localStorage, defacing) | All untrusted text goes through `esc()`/`textContent`; URLs are allow-listed (`safeUrl`, `safeAvatar` → https `*.googleusercontent.com` / `chess.com` only); a strict **Content-Security-Policy** allows only the app's own inline script by SHA-256 hash, so injected `<script>`, `on*=""` handlers and `javascript:` URLs don't run. |
| Malicious data coming back from storage (a tampered row, a crafted "progress code" someone shares, an older build's data) | `sanitizeProgress()` (src/security.js) runs on the Supabase row, on pasted progress codes and on `localStorage` at load: drops `__proto__`/`constructor`/`prototype` keys (prototype pollution), non-JSON values, oversize/over-deep data, bad top-level key names, and strips `< > " \`` and control characters from strings. Profile rows are checked against the allowed values. |
| Hostile API responses (chess.com) | Archive links must start with `https://api.chess.com/pub/player/`; ratings/dates coerced to numbers; game links must be https chess.com; all names escaped. CSP `connect-src` limits where the app can talk to at all. |
| OAuth attacks: token leakage via URL/history/Referer, login CSRF, session fixation | Authorization code + **PKCE** (S256); verifier lives in this tab's sessionStorage and is single-use; `?code=` is removed from the address bar before the router runs; tokens arriving in a `#hash` (implicit flow or a crafted link) are ignored; a code with no matching verifier is never exchanged. `redirect_to` is always the site root and must be on Supabase's exact allow-list. `<meta name="referrer" content="no-referrer">`. |
| Refresh-token theft / reuse | Supabase rotates refresh tokens and detects reuse. The app refreshes single-flight, adopts tokens another tab already rotated, follows sign-out across tabs (`storage` event), and revokes the session on sign-out (`/auth/v1/logout?scope=local`). |
| Abuse / resource exhaustion through the API | Progress writes only through `merge_progress()`: JSON object, ≤ 64 keys, key names `^[A-Za-z_][A-Za-z0-9_]{0,40}$`, ≤ 900 KB per call, ≤ 2 MB per row (table constraint), 60 calls/minute/user (HTTP 429). Profiles limited by CHECK constraints. Supabase Auth rate limits cover sign-in. |
| Leaked secrets | Only the **publishable** key ships (public by design). No `service_role`/secret key or Google client secret anywhere in the repo or build (checked by grepping `dist` for `service_role`, `sb_secret_`, `GOCSPX`, `eyJ…`). The Google client secret lives only in the Supabase dashboard. |
| Clickjacking | `frame-ancestors` can't be set from a `<meta>` CSP and GitHub Pages can't send headers. Low impact here (no one-click destructive actions; delete needs a confirm step). To fully fix, put the site behind a proxy/CDN that adds `Content-Security-Policy: frame-ancestors 'none'` (e.g. Cloudflare in front of Pages). |
| Supply chain | Dependencies: chess.js 1.4.0, chessground 9.2.1, esbuild 0.28.2 (build only); `npm audit`: 0 vulnerabilities. No remote scripts; the only third-party resource is the Google Fonts stylesheet/fonts (CSS can't run script). Stockfish is self-hosted. |

## What Supabase handles

- TLS for all API traffic; data encrypted at rest (AES-256) on managed Postgres, with encrypted backups.
- Google OAuth: the client secret, the Google callback, and token verification stay inside Supabase Auth.
- JWT signing, refresh-token rotation and reuse detection, Auth rate limits.

## What the app does

- `src/auth.js`: PKCE flow, minimal session storage, validated token/user responses, sanitized sync, device-only
  keys never synced, `credentials: "omit"` and `referrerPolicy: "no-referrer"` on API calls.
- `src/security.js`: `sanitizeProgress`, `safeUrl`, `safeAvatar`, `safeRoute`, `isUuid`, and a CSP-friendly image
  fallback (`data-fb`, replacing inline `onerror`).
- `build.mjs`: CSP + referrer `<meta>` tags. The script hash is computed at build time, so any change to the bundle
  is picked up automatically. Policy:
  `default-src 'none'; script-src 'sha256-…'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src https://fonts.gstatic.com; img-src 'self' data: https://*.googleusercontent.com;
  connect-src 'self' https://api.chess.com https://<ref>.supabase.co; worker-src 'self'; manifest-src 'self';
  media-src 'self'; base-uri 'self'; form-action 'none'; object-src 'none'`.
  Adding a new external host (video, analytics, images) needs an explicit CSP change.
  Not settable via `<meta>`: `frame-ancestors`, `report-uri`/`report-to`, `sandbox`.
- `supabase/schema.sql` + `supabase/hardening.sql`: tables, RLS, exact grants, private definer functions with
  `search_path = ''`, payload validation and rate limit, and default-privilege lockdown.

## Database design notes

- `public.merge_progress(patch)` and `public.delete_my_account()` are **SECURITY INVOKER** SQL wrappers. The privileged
  bodies are `private.merge_progress()` and `private.delete_current_user()`, **SECURITY DEFINER** with
  `set search_path = ''` and fully qualified names, in schema `private`, which is not exposed by the Data API (keep it
  out of *Settings → Data API → Exposed schemas*). They take no user id: they only ever act on `auth.uid()`.
- `authenticated` has `select, insert, update, delete` on `profiles` and only `select, delete` on `progress`; no
  `truncate/references/trigger`. `anon` has nothing.
- `public.rls_auto_enable()` (created by the dashboard's "Enable RLS on new tables automatically") is an event-trigger
  function. `hardening.sql` revokes EXECUTE on it from `public`, `anon`, `authenticated`. Postgres doesn't check EXECUTE
  when firing event triggers, so automatic RLS keeps working (verified locally: tables created after the revoke still
  fire the trigger).
- Default privileges for objects created by `postgres` in `public`/`private` no longer auto-grant to `anon` /
  `authenticated`. When you add a table or function, grant exactly what's needed and add RLS policies.
- No views, no sequences exposed, no `security definer` functions in `public`.

## Recommended dashboard settings

1. **Advisors → Security Advisor**: run after every schema change; expect 0 errors and 0 warnings (after
   hardening.sql). Also check the Performance Advisor.
2. **Authentication → Sign In / Providers**: enable **Google** only. Turn **Email** off (or at least disable "Allow new
   users to sign up" for email), turn off Phone, Anonymous sign-ins and any other provider. Leave "Skip nonce checks" off.
3. **Authentication → URL Configuration**: Site URL `https://chess.vinays.dev`; Redirect URLs exactly
   `https://chess.vinays.dev/` (plus `http://localhost:8808/` only while testing). No `/**` wildcards.
4. **Authentication → Sessions** (paid plans): consider *Time-box user sessions* (e.g. 30 days) and *Inactivity timeout*
   (e.g. 14 days); keep *Detect and revoke potentially compromised refresh tokens* on with the default reuse interval
   (10 s). JWT expiry: keep the default 3600 s (shorter is fine; the app refreshes automatically).
5. **Authentication → Rate Limits**: keep the defaults or lower them (token refreshes and sign-ins per IP). There are no
   email/SMS flows, so set email/SMS sends to the minimum.
6. **Authentication → Attack Protection**: CAPTCHA is not needed for Google-only sign-in. Leaked-password protection
   doesn't apply (no passwords).
7. **Settings → Data API**: Exposed schemas = `public` (and `graphql_public` only if used). Never add `private` or
   `auth`. Consider disabling GraphQL (`pg_graphql`) if unused.
8. **Settings → API Keys**: use the publishable key in `src/config.js`. If a secret/service_role key is ever exposed,
   rotate it immediately (and roll the JWT secret / move to the new API keys).
9. **Database → Network restrictions / SSL enforcement**: enforce SSL for direct connections; restrict direct DB access
   to your IPs if you ever connect with a client.
10. **Google Cloud OAuth client**: scopes `openid`, `email`, `profile` only; authorized redirect URI = the Supabase
    callback only; keep the client secret only in Supabase.
11. **Backups/PITR** per plan, and periodically delete inactive rows if you want data minimization by age (index
    `progress_updated_at_idx` supports it).

## Kids / COPPA notes

- Accounts are optional; everything works without one. Google accounts for under-13s are Family Link-managed, so a
  parent decides whether "Sign in with Google" is allowed. Under-13 brackets see an "ask a grown-up" note.
- Our tables hold no names, emails, photos, birthdates, usernames or free text, only an age bracket and chess
  progress. The certificate name and chess.com username stay on the device.
- No analytics, ads, trackers or third-party scripts. The Google Fonts request is the only third-party request a
  signed-out visitor makes (self-hosting the two fonts would remove it).
- Consider publishing a short privacy notice (what's stored, deletion, contact) and linking it from the account page
  and the Google consent screen.
