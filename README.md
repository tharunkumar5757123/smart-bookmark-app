# Smart Bookmark App

A private, real-time bookmark manager built with Next.js App Router, Supabase (Auth + Postgres + Realtime), and Tailwind CSS.

## Features

- Google OAuth only (no email/password auth)
- Signed-in users can add bookmarks (`title`, `url`)
- Bookmarks are private per user (RLS enforced)
- Real-time bookmark updates across tabs
- Users can delete only their own bookmarks
- Ready to deploy on Vercel

## Tech Stack

- Next.js 14 (App Router)
- Supabase Auth + Database + Realtime
- Tailwind CSS

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env file:

```bash
cp .env.example .env.local
```

3. Fill values in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. In Supabase SQL editor, run `supabase/schema.sql`.

5. Configure Google OAuth in Supabase:
- Supabase Dashboard -> Authentication -> Providers -> Google -> Enable
- Add your Google OAuth client ID/secret
- Set authorized redirect URL in Google Cloud to:
  - `https://<SUPABASE_PROJECT_REF>.supabase.co/auth/v1/callback`

6. Configure Supabase Auth URL settings:
- Site URL:
  - `http://localhost:3000` (local)
  - `https://your-vercel-domain.vercel.app` (production)
- Additional Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - `https://your-vercel-domain.vercel.app/auth/callback`

7. Run dev server:

```bash
npm run dev
```

## Deploy to Vercel

1. Push repository to GitHub.
2. Import repo in Vercel.
3. Add env vars in Vercel project settings:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.
5. Update Supabase Auth `Site URL` and redirect URLs to the final Vercel domain.

## Project Structure

- `app/page.tsx` -> Auth gate + home page
- `components/bookmark-manager.tsx` -> Add/list/delete bookmarks + realtime sync
- `app/auth/callback/route.ts` -> OAuth code exchange
- `middleware.ts` -> Session refresh for SSR
- `supabase/schema.sql` -> DB schema + RLS + realtime table publication

## Problems Faced and Fixes

1. **Google OAuth with App Router sessions**
- Problem: Session cookie was not always available in server components.
- Fix: Added `@supabase/ssr` server client and `middleware.ts` to refresh/auth-sync cookies.

2. **Private bookmarks per user**
- Problem: Client-side filtering alone is insecure.
- Fix: Enforced RLS policies so every query is scoped by `auth.uid()` in Postgres.

3. **Reliable real-time updates**
- Problem: Local state can drift when inserts/deletes happen in another tab.
- Fix: Added `postgres_changes` subscription and re-fetch on each event for consistency.
