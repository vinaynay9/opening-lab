// Opening Lab — deploy-time configuration (owned by the auth agent).
//
// Optional Google sign-in + cross-device sync. Fill these two values in from
// Supabase dashboard → Project Settings → API (see supabase/SETUP.md).
// Leave them empty and the site works fully offline: no sign-in chip, progress stays on the device.
//
// The anon key is public by design (it ships to every browser); row-level security in
// supabase/schema.sql is what keeps each person's rows private. Never put the service_role key here.

export const SUPABASE_URL = "https://pybuhiwgtruaapkvnwlh.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_w6WLnVzr0BxuMYBVFms00w_U9P9UKR-"; // publishable key (public by design)
