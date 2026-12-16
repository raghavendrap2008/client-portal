"use client";

import { createClient } from "@supabase/supabase-js";
import { useState } from "react";
import Link from "next/link";
import { Mark } from "@/components/top-bar";
import { WineArt } from "@/components/wine-art";
import { OWNER } from "@/lib/studio";
import { WEBSITE_STEPS } from "@/lib/steps";

// Layout follows 21st.dev "Magic Link Sign In" (shadcn/auth-6): icon, eyebrow, heading, one field, one button.
export default function Login() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    // implicit flow: the emailed link carries the session itself, so it works in whichever browser opens it (Gmail's own included)
    const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { auth: { flowType: "implicit", persistSession: false } });
    const { error } = await db.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${location.origin}/auth/done` },
    });
    if (error) { setError(error.message); setState("error"); } else setState("sent");
  }

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <WineArt />
      <aside className="relative hidden overflow-hidden bg-wine p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-semibold"><span className="rounded-lg ring-1 ring-white/20"><Mark /></span>{OWNER.name}<span className="font-normal text-stone-400">· Client portal</span></Link>
        <div className="rise max-w-sm rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10" aria-hidden>
          <p className="eyebrow !text-stone-400">Your website</p>
          <ol className="relative mt-5 ml-3.5">
            <span className="absolute inset-y-2 left-0 border-l border-dashed border-white/20" />
            {WEBSITE_STEPS.map((t, i) => (
              <li key={t} className="relative pb-5 pl-7 last:pb-0">
                <span className={`absolute left-px flex size-7 -translate-x-1/2 items-center justify-center rounded-full text-xs font-semibold ring-4 ring-ink ${
                  i < 2 ? "bg-done" : i === 2 ? "breathe bg-doing" : "bg-white/10 text-stone-400"}`}>
                  {i < 2 ? "✓" : i + 1}
                </span>
                <span className={i > 2 ? "text-stone-400" : ""}>{t}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="font-display text-3xl leading-tight">Your website and business setup,<br /><span className="text-stone-400">step by step, in one place.</span></p>
      </aside>

      <main className="flex flex-col items-center justify-center px-6 py-16">
        <div className="rise w-full max-w-sm">
          <div className="lg:hidden"><Mark /></div>
          {state === "sent" ? (
            <div className="mt-8 lg:mt-0" role="status">
              <span className="grid size-12 place-items-center rounded-full bg-done/10 text-done" aria-hidden>
                <svg viewBox="0 0 10 10" fill="none" className="size-5"><path d="M1.5 5.2 4 7.6 8.5 2.4" className="check-draw" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight">Check your email</h1>
              <p className="mt-3 leading-relaxed text-muted">We sent a sign-in link to <b className="text-ink">{email}</b>. Open it on this device.</p>
              <button onClick={() => setState("idle")} className="link mt-6 text-sm">Use a different email</button>
            </div>
          ) : (
            <>
              <p className="eyebrow mt-8 lg:mt-0">Passwordless</p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">Sign in to your portal</h1>
              <p className="mt-3 text-muted">We will email you a link. No password to remember.</p>
              <form onSubmit={send} className="mt-8 flex flex-col gap-3">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
                <button disabled={state === "sending"} className={`btn-primary h-12 cr-prog${state === "sending" ? " is-wait" : ""}`}>
                  <span className="cr-prog__fill" aria-hidden="true" />
                  {state === "sending" ? "Sending…" : "Email me a sign-in link"}
                </button>
                {state === "error" && <p role="alert" className="text-sm text-red-700">{error}</p>}
                <p className="text-center text-sm text-muted">The link works once and expires after an hour.</p>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
