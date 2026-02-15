# Smart Bookmark App

A full-stack bookmark manager built with Next.js and Supabase.  
Users can sign in with Google, add bookmarks, view them in real-time, and manage their own private data securely.

## 🚀 Live Demo

https://smart-bookmark-app-neon-two.vercel.app

---

## 🛠 Tech Stack

- Next.js (App Router)
- Supabase (Authentication, Database, Realtime)
- PostgreSQL
- Google OAuth 2.0
- Tailwind CSS
- Vercel (Deployment)

---

## ✨ Features

- 🔐 Google Authentication (OAuth only)
- ➕ Add bookmarks (Title + URL)
- 🔒 Private user-specific bookmarks (Row Level Security enabled)
- ⚡ Real-time updates across multiple tabs
- 🗑 Delete own bookmarks
- 🌍 Deployed on Vercel

---

## 🔐 Authentication

Users authenticate using Google OAuth via Supabase.

- No email/password login
- Secure session management
- Production redirect handling configured properly

---

## 🗄 Database Design

Bookmarks table includes:

- `id`
- `title`
- `url`
- `user_id` (linked to `auth.users`)
- `created_at`

Row Level Security (RLS) policies ensure:
- Users can only access their own bookmarks.
- Insert/Delete restricted to authenticated user.

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

In Vercel, add the same variables in:

Project → Settings → Environment Variables

---

## 🧪 How to Run Locally

1. Clone the repository

```
git clone https://github.com/your-username/smart-bookmark-app.git
cd smart-bookmark-app
```

2. Install dependencies

```
npm install
```

3. Add environment variables (`.env.local`)

4. Run development server

```
npm run dev
```

5. Open:

```
http://localhost:3000
```

---

## 🚀 Deployment

Deployed using Vercel.

Production URL:
https://smart-bookmark-app-neon-two.vercel.app

Google OAuth redirect URIs configured for both:
- Local development
- Production deployment

---

## ⚠️ Challenges Faced

### 1. OAuth Redirect Issue
After deployment, Google login was redirecting to localhost.
Solution:
- Updated Supabase Site URL to production domain.
- Added correct redirect URIs in Google Cloud Console.

### 2. Supabase Configuration Errors
Encountered "Failed to fetch (api.supabase.com)" while saving auth settings.
Solution:
- Switched to Incognito mode.
- Disabled browser extensions blocking requests.

### 3. Production Environment Variables
Google login failed initially in production.
Solution:
- Added environment variables in Vercel dashboard.
- Redeployed application.

---

## 📌 What I Learned

- Implementing secure OAuth authentication
- Configuring Supabase RLS policies
- Handling production vs local redirect URLs
- Real-time database subscriptions
- Deploying Next.js applications to Vercel

---

## 📄 License

This project is built for assessment purposes.
