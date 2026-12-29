# Admin guide

All of this is done in your Supabase project (supabase.com) or your GitHub repo.

## Add a user
Supabase > **Authentication > Users > Add user > Create new user**. Email: `username@pique.test`. Set a password, tick **Auto Confirm User**, create. They sign in with just the username.

## Change someone's password
Users can change their own on the Me tab. To reset one for them: Supabase > **Authentication > Users**, open the user's menu (⋯) and use the option to set or change the password. Menu names can differ slightly in Supabase's dashboard.

## Remove a user
Supabase > **Authentication > Users** > user's menu > **Delete user**. Their progress rows are deleted with them.

## Reset someone's progress
Supabase > **Table Editor**: delete that person's row in **players** (profile, XP, units, duels) and in **srs** (review schedule). Their login stays; they set up their name again on next sign-in. This cannot be undone, so download a copy of the row first if you might want it back.

## The free-plan pause
Supabase pauses a free project after about a week with no activity. Pique then can't sign in or load scores. Open the project in Supabase and click **Restore**. Using Pique regularly keeps it awake.

## Update the site
Change files in the GitHub repo (or ask Claude). GitHub Pages republishes within a few minutes, and Pique picks up the new version next time it's opened online.

## Keep keys safe
`config.js` holds the project URL and the **publishable** key, which are meant to be public. Never put the **secret** or **service_role** key in any file in the repo. Row-level security (from `setup.sql`) makes sure each person can only change their own progress, and only signed-in users can read the scoreboard.

## Turn sign-ups off
Keep **Allow new users to sign up** off in Supabase Authentication settings, so only the accounts you create can get in.
