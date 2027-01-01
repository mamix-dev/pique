# Put Pique online with your own logins

About 15 minutes. You need a free Supabase account (stores logins and scores) and your GitHub account (hosts the site).

Files in this folder: `index.html`, `app.js`, `course.js`, `config.js`, `vendor/supabase.js`, `setup.sql`, this `SETUP.md`.

## 1. Make the database (Supabase)

1. Go to https://supabase.com, sign up for free, and click **New project**. Any name (for example `pique`), set a database password you'll keep, and pick the region nearest you (for Chicago, an East US region). Wait a minute or two while it starts.
2. In the left menu, open **SQL Editor**, click **New query**, paste everything in `setup.sql`, and press **Run**. It should say "Success. No rows returned."

## 2. Lock down sign-ups

1. Open **Authentication**, then **Sign In / Providers** (on some dashboards it's under Authentication settings).
2. Turn **off** "Allow new users to sign up". Only the two accounts you make in the next step can get in.
3. Under the **Email** provider, turn **off** "Confirm email", then save.

## 3. Make the two logins

1. Open **Authentication > Users > Add user > Create new user**.
2. Email: your username followed by `@pique.test`, for example `marnix@pique.test`. Pick a password. Tick **Auto Confirm User**. Create it.
3. Do the same for her, for example `sofia@pique.test`.
4. To sign in, each of you types just the username (`marnix`) and the password. She can change her password later on the **Me** tab.

If Supabase refuses the `@pique.test` address, use a real email address instead and type that full address in the Username box when signing in.

## 4. Connect the app to the database

1. Open **Project Settings > API Keys** (or click **Connect** at the top of the project).
2. Copy the **Project URL** (looks like `https://abcd1234.supabase.co`) and the **publishable** key (starts with `sb_publishable_`; on older dashboards it's the `anon` `public` key).
3. Open `config.js` in any text editor and paste them in place of `PASTE_YOUR_PROJECT_URL_HERE` and `PASTE_YOUR_PUBLISHABLE_KEY_HERE`. Keep the quotes. Save.

Never paste the **secret** or **service_role** key. The publishable key is meant to be public; the rules from `setup.sql` keep each person's data safe.

## 5. Put the site on GitHub Pages

1. On github.com, click **New repository**. Name it `pique`, set it to **Public** (free Pages needs a public repo), and create it.
2. Click **uploading an existing file** (or **Add file > Upload files**). Drag in `index.html`, `app.js`, `course.js`, `config.js`, `sw.js`, `manifest.webmanifest` and the `vendor` and `icons` folders. You can leave out `setup.sql` and `SETUP.md`. Click **Commit changes**.
3. Go to the repo's **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
4. After a minute or two the page shows your address, like `https://YOUR-GITHUB-NAME.github.io/pique/`.

## 6. Play

- Open the address on your phone, sign in, pick your name and color, and take the placement test.
- Send her the address, her username and her password.
- To install it like an app: on iPhone, open the site in Safari and tap **Share > Add to Home Screen**. On Android, open it in Chrome and tap **Install app** (or **Add to Home screen**). It opens full screen with its own icon, and works offline using your last saved progress.
- On iPhone, the home-screen app keeps its own sign-in, so sign in once more the first time you open it from the icon.
- Speaking practice uses the phone's microphone: allow it when asked. Voice checking works in Chrome, Edge and Safari. Listening uses the phone's built-in Spanish voice.

## Letting friends sign up with invite codes

You don't have to make every account by hand. Friends can make their own, but only with a code you give them, and the code check runs inside Supabase, so strangers can't get around it.

1. In Pique, open **Me, Invite friends** and tap **Copy setup**. This copies `setup-invites.sql` with your account already filled in as the one who makes codes.
2. In Supabase, open **SQL Editor > New query**, paste, and press **Run**.
3. Only after that, open **Authentication > Sign In / Providers** and turn **on** "Allow new users to sign up". Keep "Confirm email" **off**. Save.
4. Reopen Pique. **Me, Invite friends** now makes codes. A code for one friend works once; a code for up to 5 works five times. Codes last 30 days, and you can delete one any time.
5. Send the friend the invite (Share or Copy). They open the link, tap **Create account**, and pick their own username and password.

With the invite check on, **Authentication > Users > Add user** in Supabase won't work any more, because those accounts have no code. Make a code in Pique instead. To undo the whole thing, turn "Allow new users to sign up" back off.

## Changing things later

- To update the app, upload the changed file to the repo again; Pages refreshes in a minute or two.
- To reset someone's progress, delete their row in Supabase **Table Editor > players** (and **srs**).
- The free Supabase plan pauses a project after a week with no visits. If that happens, open the project in Supabase and click **Restore**.
