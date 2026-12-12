# Client Portal

Clients sign in with an email link and see their website progress, business setup checklist and updates. The admin adds clients, ticks off steps and posts updates.

## Set up
1. Create a free Supabase project.
2. Supabase → SQL Editor → paste `supabase/schema.sql` → Run.
3. In the same editor, add yourself as admin: `insert into admins (email) values ('you@example.com');`
4. Supabase → Authentication → URL Configuration: set Site URL to the app's address and add `<address>/auth/callback` to Redirect URLs.
5. Copy `.env.example` to `.env.local` and fill in the two values from Supabase → Project Settings → API.
6. `npm install`, then `npm run dev`.

## Deploy
Import the GitHub repo in Vercel and add the same two environment variables.
