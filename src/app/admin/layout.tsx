import { createClient, isBackendConfigured } from "@/lib/supabase/server";
import { AdminGate } from "./gate";
import { AdminShell } from "./shell";

// Auth-gated, database-driven area: always rendered per-request.
export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!isBackendConfigured()) {
    return <AdminGate mode="unconfigured" />;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <AdminGate mode="login" />;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, email, status")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin") {
    return <AdminGate mode="denied" email={user.email ?? undefined} />;
  }

  return <AdminShell email={user.email ?? profile.email}>{children}</AdminShell>;
}
