"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const db = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const { error } = await db.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) { setError(error.message); setState("error"); } else setState("sent");
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Sign in to your portal</h1>
      {state === "sent" ? (
        <p className="text-stone-700">Check your email. We sent a sign-in link to <b>{email}</b>. Open it on this device.</p>
      ) : (
        <form onSubmit={send} className="flex flex-col gap-3">
          <label htmlFor="email" className="text-sm font-medium">Your email</label>
          <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-lg border border-stone-300 bg-white px-4 text-base outline-none focus:border-stone-900" />
          <button disabled={state === "sending"} className="btn-primary h-12">
            {state === "sending" ? "Sending…" : "Email me a sign-in link"}
          </button>
          {state === "error" && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <p className="text-sm text-stone-500">No password needed. The link works once.</p>
        </form>
      )}
    </main>
  );
}
