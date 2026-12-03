# MtaaConnect

Kenya-focused app connecting employees and employers. Free for job seekers, always.

## What's in this repo

- `web/` — the web app (runs in any phone browser):
  - `index.html` — introduction + sign up / login screens
  - `app.js` — connects the app to Supabase (auth + profiles)
  - `styles.css` — mobile-friendly design
- `supabase/schema.sql` — database tables + row-level security rules
- `App.js` — older Expo/React Native version (kept for reference)

## Setup (do these in order)

1. **Supabase project** — DONE (project "MtaaConnect-", status Healthy).
2. **Run the database script:** open `supabase/schema.sql` here on GitHub, copy all of it, paste into Supabase SQL Editor, and Run. This creates the tables AND the security rules (RLS) in one go.
3. **Get your anon key:** in Supabase go to Settings (gear icon) > API. Copy the **anon public** key (NOT the service-role key).
4. **Paste the key into `web/app.js`** on the line that says `PASTE_YOUR_ANON_KEY_HERE`.
5. **Open the app:** open `web/index.html` in a browser. Later we can host it free on GitHub Pages or Netlify so it has a real link to share.

## Security notes

- Passwords are handled by Supabase Auth — never stored by us.
- Row Level Security in `schema.sql` keeps each user's data private.
- Only the **anon public** key belongs in `app.js`. NEVER commit the service-role key.

## Next screens (planned)

- Profile screen
- Post & browse jobs
- Applications
- Chat
