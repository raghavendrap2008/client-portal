import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const code = q.get("code");
  const token_hash = q.get("token_hash");
  const db = await supabase();
  // token_hash links (set in the Supabase email template) work in any browser; code links only in the one that asked.
  const { error } = token_hash
    ? await db.auth.verifyOtp({ token_hash, type: (q.get("type") as EmailOtpType) || "email" })
    : code ? await db.auth.exchangeCodeForSession(code) : { error: true };
  if (!error) return NextResponse.redirect(new URL("/portal", req.url));
  return NextResponse.redirect(new URL("/login?expired=1", req.url));
}
