// Pique settings. Fill in the two values from your Supabase project
// (Project Settings > API Keys). The publishable/anon key is meant to be public;
// your data is protected by the row-level security rules in setup.sql.
// NEVER paste the "secret" or "service_role" key here.
window.PIQUE_CONFIG = {
  SUPABASE_URL: "https://pekbqmikqzhlrbbabnzg.supabase.co",       // looks like https://abcdefghijkl.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_wiZfb9jBKphquHjN-je8WA_Sq1ojphm", // starts with sb_publishable_ (or a long eyJ... anon key)
  EMAIL_DOMAIN: "pique.test"                          // usernames sign in as username@pique.test
};
