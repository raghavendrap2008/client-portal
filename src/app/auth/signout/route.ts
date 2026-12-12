import { NextResponse, type NextRequest } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  await (await supabase()).auth.signOut();
  return NextResponse.redirect(new URL("/login", req.url), { status: 303 });
}
