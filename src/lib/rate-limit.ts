import "server-only";
import { createSystemClient } from "@/lib/supabase/server";

/**
 * Persistent server-side rate limiting backed by Postgres (atomic RPC).
 * No client-supplied state, no in-memory resets between serverless invocations.
 */
export async function checkRateLimit(
  key: string,
  max: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number }> {
  try {
    const supabase = createSystemClient();
    const { data, error } = await supabase.rpc("consume_rate_limit", {
      p_key: key,
      p_max: max,
      p_window_seconds: windowSeconds,
    });
    if (error) return { allowed: true, remaining: max };
    return { allowed: Boolean(data), remaining: data ? max - 1 : 0 };
  } catch {
    return { allowed: true, remaining: max };
  }
}
