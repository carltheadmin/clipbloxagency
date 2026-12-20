import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { AdminSection } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin — Activity Logs",
  robots: { index: false, follow: false },
};

export default async function AdminLogsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: logs } = await supabase
    .from("activity_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <AdminSection
      title="Activity logs"
      description="Every administrator action, with actor and timestamp. Showing the latest 200 entries."
    >
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">When</th>
                <th className="px-5 py-3.5 font-medium">Admin</th>
                <th className="px-5 py-3.5 font-medium">Action</th>
                <th className="px-5 py-3.5 font-medium">Entity</th>
                <th className="px-5 py-3.5 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {(logs ?? []).map((log) => (
                <tr key={log.id} className="border-b border-border/60 last:border-0">
                  <td className="whitespace-nowrap px-5 py-4 text-muted">{formatDateTime(log.created_at)}</td>
                  <td className="px-5 py-4 text-white">{log.actor_email || "—"}</td>
                  <td className="px-5 py-4">
                    <Badge tone="brand">{log.action}</Badge>
                  </td>
                  <td className="px-5 py-4 text-muted">
                    {log.entity_type ? `${log.entity_type}${log.entity_id ? ` · ${String(log.entity_id).slice(0, 8)}` : ""}` : "—"}
                  </td>
                  <td className="max-w-xs truncate px-5 py-4 text-muted">
                    {log.details ? JSON.stringify(log.details) : "—"}
                  </td>
                </tr>
              ))}
              {(logs ?? []).length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-muted">
                    No activity recorded yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </AdminSection>
  );
}
