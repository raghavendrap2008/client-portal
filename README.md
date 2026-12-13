# Raghavendra studio and client portal

Two apps in one Next.js project:

- **The studio** (`/` and `/start`): the public site. Visitors pick a service, choose from 180 themes, a first-screen layout, page structure, animation, taste and features, watch a live preview of their own site, and send the brief to WhatsApp. The brief is written so it can be pasted to Claude as a build prompt, and it carries a link that reopens the client's exact choices.
- **The portal** (`/portal`, `/dashboard`, `/admin`): clients sign in with an email link and follow their project. The admin adds clients, ticks off steps and posts updates.

## Change the name, number or offer
Everything the studio offers lives in `src/lib/studio.ts`:

- `OWNER`: name, the phone number as shown, and the WhatsApp number (country code, no `+`).
- `SERVICES`, `EXTRAS`, `PALETTES` (x 5 type styles = the themes), `HEROES`, `STRUCTURES`, `MOTION`, `FEATURE_GROUPS`.
- `buildPrompt()`: the brief text sent to WhatsApp.

Check after editing: `node --experimental-strip-types src/lib/studio.check.ts` (prints `ok`).

## Set up the portal
1. Create a free Supabase project.
2. Supabase → SQL Editor → paste `supabase/schema.sql` → Run.
3. In the same editor, add yourself as admin: `insert into admins (email) values ('you@example.com');`
4. Supabase → Authentication → URL Configuration: set Site URL to the app's address and add `<address>/auth/callback` to Redirect URLs.
5. Copy `.env.example` to `.env.local` and fill in the two values from Supabase → Project Settings → API (the publishable key only, never the secret key).
6. `npm install`, then `npm run dev`.

## Deploy
Import the GitHub repo in Vercel and add the same two environment variables. Optional: `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) so share cards use your own domain; on Vercel the production domain is used without it.

## What is where
- `src/app/page.tsx`: the studio home page. `src/app/start/`: the builder page.
- `src/components/studio/`: builder, live site preview, theme preview, landing widgets, icons, scroll motion.
- `src/app/studio.css`: all studio styling (warm white, charcoal and bronze).
- `src/app/opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx`: the share card and icons.
- `next.config.ts`: security headers. `src/proxy.ts`: signed-out visitors are sent to `/login` from the portal pages.
