"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { BookmarkRow } from "@/lib/types";
import { SignOutButton } from "@/components/auth-buttons";

type BookmarkManagerProps = {
  userId: string;
  email: string;
};

export default function BookmarkManager({ userId, email }: BookmarkManagerProps) {
  const [bookmarks, setBookmarks] = useState<BookmarkRow[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const supabase = useMemo(() => createClient(), []);
  const fetchBookmarks = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      return;
    }

    setBookmarks(data ?? []);
  }, [supabase]);

  useEffect(() => {
    const load = async () => {
      await fetchBookmarks();
      setLoading(false);
    };

    load();

    const channel = supabase
      .channel(`bookmarks-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`
        },
        async () => {
          await fetchBookmarks();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          void fetchBookmarks();
        }
      });

    const refreshOnFocus = () => {
      void fetchBookmarks();
    };

    window.addEventListener("focus", refreshOnFocus);
    const intervalId = window.setInterval(() => {
      void fetchBookmarks();
    }, 3000);

    return () => {
      window.removeEventListener("focus", refreshOnFocus);
      window.clearInterval(intervalId);
      supabase.removeChannel(channel);
    };
  }, [supabase, userId, fetchBookmarks]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    try {
      const parsedUrl = new URL(url);
      if (!(parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:")) {
        setError("URL must begin with http:// or https://");
        return;
      }
    } catch {
      setError("Please enter a valid URL");
      return;
    }

    const { data: insertedBookmark, error: insertError } = await supabase
      .from("bookmarks")
      .insert({
        title,
        url,
        user_id: userId
      })
      .select("*")
      .single();

    if (insertError) {
      setError(insertError.message);
      return;
    }

    if (insertedBookmark) {
      setBookmarks((prev) => [insertedBookmark, ...prev]);
    }

    setTitle("");
    setUrl("");
  };

  const handleDelete = async (id: string) => {
    setError(null);
    const previous = bookmarks;
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));

    const { error: deleteError } = await supabase.from("bookmarks").delete().eq("id", id);

    if (deleteError) {
      setBookmarks(previous);
      setError(deleteError.message);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Smart Bookmark App</h1>
          <p className="text-sm text-slate-600">Signed in as {email}</p>
        </div>
        <SignOutButton />
      </div>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Add bookmark</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Add bookmark
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Your bookmarks</h2>
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : bookmarks.length === 0 ? (
          <p className="text-sm text-slate-500">No bookmarks yet.</p>
        ) : (
          <ul className="space-y-3">
            {bookmarks.map((bookmark) => (
              <li
                key={bookmark.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{bookmark.title}</p>
                  <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-sm text-blue-700 underline"
                  >
                    {bookmark.url}
                  </a>
                </div>
                <button
                  onClick={() => handleDelete(bookmark.id)}
                  className="ml-3 rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
