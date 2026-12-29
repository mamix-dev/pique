# FAQ and troubleshooting

**It says "That username and password didn't match."**
Type just the username (no `@pique.test`), check capitals in the password, and make sure the user exists and is confirmed in Supabase. If the admin used a real email address instead, type the full address.

**It says the online setup isn't finished.**
`config.js` doesn't have the Supabase URL and key, so progress only saves on that device. The admin needs to fill in `config.js` (see SETUP.md).

**Scores won't load / sign-in hangs.**
Check your connection. If it's everyone, the free Supabase project may be paused: see [Admin guide](Admin.md#the-free-plan-pause).

**I don't see my rival on the scoreboard.**
They appear after they've signed in and saved their name once.

**The microphone doesn't work.**
Allow microphone access when asked. Voice checking works in Chrome, Edge and Safari. Firefox doesn't support it, so use self-check there. On iPhone, check Settings > Safari > Microphone.

**I hear no audio in listening questions.**
Turn up the volume and turn off silent mode. Audio uses your device's built-in Spanish voice; if your device has none, add a Spanish voice in its settings.

**I already played today's duel by accident.**
It's one try per day by design. A new duel starts at midnight.

**Will updates or reinstalling lose my progress?**
No. Progress lives in your account, not on the device. If you used Pique on a device before signing in, that progress is merged into your account the first time you sign in there, keeping the further-along copy of each unit.

**Can I keep my own copy of my progress?**
Yes. Me > Backup and restore > Download my backup. Restoring a backup later only adds progress, it never undoes anything. See [Workouts, trainers, exams and games](Workouts-exams-and-games.md#backup-and-restore-me).

**Is the certificate official?**
No. It's a Pique course certificate showing you passed Pique's level exam. For an official qualification, look at the DELE or SIELE exams.

**I signed in on the iPhone home-screen app and it asked again.**
The installed app keeps its own sign-in, separate from Safari. Sign in once there.

**Pique marked my answer wrong but it was right.**
Tap **I was right, count it**.

**Can more than two people play?**
Yes. Add more users in Supabase. The scoreboard shows everyone; the duel tab compares you with the rival who played most recently.
