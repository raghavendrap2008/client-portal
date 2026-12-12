import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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

/** The signed-in user and whether they run the portal; sends visitors to /login. */
export async function requireUser() {
  const db = await supabase();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/login");
  const { data: admin } = await db.rpc("is_admin");
  return { db, user: data.user, isAdmin: admin === true };
}

export async function requireAdmin() {
  const s = await requireUser();
  if (!s.isAdmin) redirect("/dashboard");
  return s;
}
