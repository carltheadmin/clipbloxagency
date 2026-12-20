import "server-only";
import { createClient } from "@/lib/supabase/server";

export async function logAdminAction(params: {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType?: string | null;
  entityId?: string | null;
  details?: Record<string, unknown> | null;
}): Promise<void> {
  try {
    // RLS: only admin sessions may insert activity logs.
    const supabase = await createClient();
    await supabase.from("activity_logs").insert({
      actor_id: params.actorId ?? null,
      actor_email: params.actorEmail ?? null,
      action: params.action,
      entity_type: params.entityType ?? null,
      entity_id: params.entityId ?? null,
      details: params.details ?? null,
    });
  } catch (error) {
    console.error("[activity] failed to log action:", error);
  }
}
