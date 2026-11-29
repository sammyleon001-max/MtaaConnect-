# MtaaConnect

Kenya-focused Expo + React Native app connecting employees and employers.

## Included

- Intro and role selection
- Employee and employer registration
- Profile editing
- Job and service offer posting
- Search and category filtering
- Chat interface
- Kenya-focused responsive design
- Supabase database schema and secure row-level-security policies

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Add `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` to the Expo environment.
4. Install dependencies with `npm install`, then run `npx expo start`.
5. Never commit a Supabase service-role key. Use only the public anon key in the mobile app.

The current UI remains previewable without environment variables; connect the data actions to `lib/supabase.js` when the Supabase project credentials are available.
