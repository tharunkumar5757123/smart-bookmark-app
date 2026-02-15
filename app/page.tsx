import BookmarkManager from "@/components/bookmark-manager";
import { SignInButton } from "@/components/auth-buttons";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <section className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold">Smart Bookmark App</h1>
          <p className="mt-2 text-sm text-slate-600">
            Supabase environment variables are missing.
          </p>
          <p className="mt-4 text-sm text-slate-700">
            Add these values in <code>.env.local</code> and restart the dev server:
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs text-slate-800">
{`NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...`}
          </pre>
        </section>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <section className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Smart Bookmark App</h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in with Google to create private bookmarks with real-time updates.
          </p>
          <div className="mt-6">
            <SignInButton />
          </div>
        </section>
      </main>
    );
  }

  return <BookmarkManager userId={user.id} email={user.email ?? "Unknown user"} />;
}
