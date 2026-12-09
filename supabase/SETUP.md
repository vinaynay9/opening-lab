# Opening Lab: Google sign-in + sync setup

Sign-in is optional. Until the two values in `src/config.js` are filled in, the site works fully offline: no
sign-in chip, and progress stays in the browser. About 15 minutes end to end.

Placeholders below:
- `<ref>` is your Supabase project ref, the subdomain in `https://<ref>.supabase.co`.
- Production site: `https://chess.vinays.dev`. Local test server: `http://localhost:8808`.

## 1. Create the Supabase project

1. Go to https://supabase.com/dashboard, click **New project**, and use a dedicated project for Opening Lab.
   Name it `opening-lab`, generate a strong database password and store it in your password manager (the app never
   needs it), and pick the region closest to your users (e.g. East US).
2. Wait for the project to finish provisioning.
3. **SQL Editor → New query**: paste all of `supabase/schema.sql` and click **Run**. You should see "Success. No rows
   returned". Then do the same with `supabase/hardening.sql` (functions, private schema, privilege lockdown). Both
   scripts are idempotent, so running them again is safe. See `supabase/SECURITY.md` for what they enforce.
4. Check **Table Editor**: `profiles` and `progress` should both show "RLS enabled".

## 2. Google Cloud OAuth client

In https://console.cloud.google.com:

1. Create a project (project picker → **New project**), e.g. `Opening Lab`, and select it.
2. Open **Google Auth Platform** (search "Google Auth Platform" or go to APIs & Services → OAuth consent screen).
   If asked, click **Get started**.
3. **Branding**
   - App name: `Opening Lab`. User support email: your address.
   - App logo: optional. Adding a logo triggers brand verification, which takes a few business days, so you can
     skip it at first.
   - App domain → Application home page: `https://chess.vinays.dev`. Add a privacy policy URL if you publish one.
   - Authorized domains: `vinays.dev` and `supabase.co`.
   - Developer contact email: your address.
4. **Audience**: User type **External**. Click **Publish app** to move it from "Testing" to "In production".
   While it is in Testing, only the test users you list can sign in. Our scopes are non-sensitive, so publishing
   needs no Google review.
5. **Data Access → Add or remove scopes**: make sure `openid`, `.../auth/userinfo.email` and
   `.../auth/userinfo.profile` are selected (add `openid` manually if it is missing), then **Save**. Add nothing else.
6. **Clients → Create client**
   - Application type: **Web application**. Name: `Opening Lab web`.
   - **Authorized JavaScript origins**: `https://chess.vinays.dev` and `http://localhost:8808` (remove the localhost
     entry later if you like).
   - **Authorized redirect URIs**: `https://<ref>.supabase.co/auth/v1/callback`. This must be the Supabase
     callback, not the site URL. The exact string is also shown on Supabase's Google provider page (step 3.2).
   - Click **Create** and copy the **Client ID** and **Client secret**.

## 3. Supabase auth settings

1. **Authentication → URL Configuration**
   - **Site URL**: `https://chess.vinays.dev`
   - **Redirect URLs** → Add URL, one at a time (exact URLs, no wildcards):
     - `https://chess.vinays.dev/`
     - `http://localhost:8808/` (local testing only; remove it if you don't need it)

   The app always sends `redirect_to` = the site root (`origin + "/"`) and remembers the page to return to in
   sessionStorage, so no wildcard is needed. Remove any older `/**` entries. A URL that isn't on this list is
   replaced by the Site URL.
2. **Authentication → Sign In / Providers → Google**: turn on **Enable Sign in with Google**, paste the Client ID
   and Client secret, leave "Skip nonce checks" off, and click **Save**. The **Callback URL (for OAuth)** shown here
   is the value for Google's "Authorized redirect URIs".
3. Recommended: in the same Providers list, turn **Email** off. The app only uses Google, and this blocks
   email/password sign-ups that nobody uses.

## 4. Put the URL and key in the app

1. **Project Settings → API Keys**. Copy the **anon** key (it may be under "Legacy API keys"); the
   **publishable** key (`sb_publishable_...`) also works. Never use the `service_role` / secret key.
2. Project URL: **Project Settings → Data API** (or the "Connect" button), `https://<ref>.supabase.co`.
3. Edit `src/config.js`:
   ```js
   export const SUPABASE_URL = "https://<ref>.supabase.co";
   export const SUPABASE_ANON_KEY = "<anon or publishable key>";
   ```
   This file is the only place they go. The key is public by design; RLS protects the data.
4. Rebuild and deploy as usual.

## 5. Smoke test

1. `OUT=/tmp/auth-dist node build.mjs && python3 -m http.server 8808 -d /tmp/auth-dist`, then open
   http://localhost:8808/#account.
2. Click **Sign in with Google**. You should come back to the welcome questions with no `code=` or tokens in the
   address bar.
   Answer the four questions.
3. In Supabase **Table Editor**, `profiles` should have one row (age bracket only, no birthday) and `progress`
   one row.
4. Open the site in another browser, sign in with the same account, and check that the progress shows up.
5. On `#account`, **Delete my data** should remove the auth user and both rows.

## How it works (for maintainers)

- **Auth**: OAuth authorization-code flow with PKCE against GoTrue REST
  (`/auth/v1/authorize?provider=google&redirect_to=...&code_challenge=...&code_challenge_method=s256`). Supabase
  redirects back with `?code=...`; `src/auth.js` strips it from the URL immediately and exchanges it with the
  tab's `code_verifier` at `/auth/v1/token?grant_type=pkce`. Tokens never appear in the URL; tokens in a `#hash`
  are ignored. Only the access/refresh token and user id go to localStorage (`openingLab.auth`); refresh goes
  through `/auth/v1/token?grant_type=refresh_token` (single-flight, cross-tab aware). Google's own
  `provider_token` is discarded. Sign-out revokes the session (`/auth/v1/logout?scope=local`). supabase-js is not
  used, because it would add about 230 KB to the bundle.
- **Sync**: one `progress` row per user holds the app's persisted state object `P`, minus device-only keys (the
  `mygames` cache, the chess.com username and the certificate name). Incoming rows are sanitized before merging.
  Each sync GETs the row, runs a three-way merge per top-level key against fingerprints of the last sync, and sends
  only the keys that differ to `merge_progress(patch)`, which validates the patch, rate-limits, and does
  `data = data || patch` atomically. Two devices
  that change different areas never overwrite each other. When both changed the same area, sets and arrays are
  unioned, counters take the max, dates take the latest, and other values take the newer side. Pushes are debounced
  by 2.5 s after any save. There is also a keepalive flush when the tab closes, a re-sync on `online`, and a re-sync
  when the tab is refocused after more than 60 s.
- **Privacy/COPPA**: only an age bracket (`u8`, `8-12`, `13-17`, `18+`), experience, goals and minutes/day are
  stored, with CHECK constraints. Under-13 brackets get an "ask a grown-up" note and start in the Kids tab. Google
  accounts for under-13s are Family Link-managed, so a parent controls whether the child can use Google sign-in.
  `delete_my_account()` lets users erase everything themselves.
