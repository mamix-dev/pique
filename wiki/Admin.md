# Admin guide

All of this is done in your Supabase project (supabase.com) or your GitHub repo.

## Add a user with an invite code
Open **Me, Invite friends** in Pique and make a code: one for a single friend, or one that works for up to 5 people. Codes last 30 days. Tap **Share** or **Copy** and send the invite. Your friend opens the link, taps **Create account**, and picks their own username and password. The list shows who used each code, and **Delete** stops a code from working. Accounts already made with it stay.

The code check runs inside Supabase, so nobody can sign up without a real code, even from outside the app.

### One-time setup
1. In Pique, **Me, Invite friends**, tap **Copy setup** (it's `setup-invites.sql` with your account filled in as the only one who can make codes).
2. Supabase > **SQL Editor > New query**, paste, **Run**.
3. Then Supabase > **Authentication > Sign In / Providers**: turn **on** "Allow new users to sign up" and keep "Confirm email" **off**.

Run step 2 before step 3, so the check is in place before sign-ups open.

## Add a user by hand
Without the invite setup: Supabase > **Authentication > Users > Add user > Create new user**. Email: `username@pique.test`. Set a password, tick **Auto Confirm User**, create. They sign in with just the username. Once the invite check is on, this is blocked, because the account has no code; make a code in Pique instead.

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
Turn **Allow new users to sign up** off in Supabase Authentication settings. Then only accounts that already exist can sign in, and invite codes stop working until you turn it back on.
