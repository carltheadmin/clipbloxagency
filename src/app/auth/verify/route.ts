import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Handles Supabase email confirmation links that carry a token_hash
 * (e.g. {{ .ConfirmationURL }} style templates).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as "signup" | "recovery" | "email_change" | null;
  const nextParam = searchParams.get("next") ?? (type === "recovery" ? "/reset-password" : "/login");
  const next = nextParam.startsWith("/") ? nextParam : "/login";

  if (token_hash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=verify`);
}
