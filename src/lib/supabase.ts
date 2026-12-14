import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export async function supabase() {
  const store = await cookies();
  return createServerClient(URL, KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        // Server Components cannot set cookies; route handlers and actions can.
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch {}
      },
    },
  });
}

/** The signed-in user and whether they run the portal; sends visitors to /login.
 *  cache(): the layout and the page share one check per request. getClaims verifies the signed token
 *  (locally when the project uses signing keys), instead of a round trip to the auth server each time. */
export const requireUser = cache(async () => {
  const db = await supabase();
  const { data } = await db.auth.getClaims();
  if (!data?.claims) redirect("/login");
  const { data: admin } = await db.rpc("is_admin");
  return { db, user: { email: data.claims.email as string | undefined }, isAdmin: admin === true };
});

export async function requireAdmin() {
  const s = await requireUser();
  if (!s.isAdmin) redirect("/dashboard");
  return s;
}
