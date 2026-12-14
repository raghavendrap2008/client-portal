"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useEffect } from "react";

/** Landing page of the emailed sign-in link: turns the tokens in the URL into the portal's session cookies. */
export default function Done() {
  useEffect(() => {
    const h = new URLSearchParams(location.hash.slice(1));
    const hash = location.hash;
    const access_token = h.get("access_token"), refresh_token = h.get("refresh_token");
    history.replaceState(null, "", location.pathname); // keep tokens out of history
    const fail = (why: string) => location.replace(`/login?expired=1&why=${encodeURIComponent(why)}`); // why shows in the address bar for support
    if (!access_token || !refresh_token) return fail(h.get("error_description") || (hash ? "no tokens" : "empty link"));
    const db = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    db.auth.setSession({ access_token, refresh_token }).then(({ error }) => (error ? fail(error.message) : location.replace("/portal")));
  }, []);
  return <main className="wrap flex flex-1 items-center py-20" aria-busy="true"><p className="text-stone-600">Signing you in…</p></main>;
}
