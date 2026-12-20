import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { StatCard, AdminSection } from "@/components/admin/stat-card";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin Overview",
  robots: { index: false, follow: false },
};

export default async function AdminOverviewPage() {
  await requireAdmin();
  const supabase = await createClient();

  const [users, inquiries, projects] = await Promise.all([
    supabase.from("profiles").select("id, email_confirmed", { count: "exact" }),
    supabase.from("inquiries").select("id, status", { count: "exact" }),
    supabase.from("projects").select("id, is_published", { count: "exact" }),
  ]);

  const userRows = users.data ?? [];
  const inquiryRows = inquiries.data ?? [];
  const projectRows = projects.data ?? [];

  const totalUsers = users.count ?? userRows.length;
  const verifiedUsers = userRows.filter((u) => u.email_confirmed).length;
  const unverifiedUsers = totalUsers - verifiedUsers;

  const countBy = (status: string) => inquiryRows.filter((i) => i.status === status).length;
  const publishedProjects = projectRows.filter((p) => p.is_published).length;

  return (
    <AdminSection
      title="Overview"
      description="Live statistics from the ClipBlox database."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total registered users" value={totalUsers} href="/admin/users" />
        <StatCard label="Verified users" value={verifiedUsers} />
        <StatCard label="Unverified users" value={unverifiedUsers} />
        <StatCard label="Total inquiries" value={inquiryRows.length} href="/admin/inquiries" accent />
        <StatCard label="New inquiries" value={countBy("new")} href="/admin/inquiries" />
        <StatCard label="In review" value={countBy("reviewing")} />
        <StatCard label="Contacted" value={countBy("contacted")} />
        <StatCard label="Qualified" value={countBy("qualified")} />
        <StatCard label="Published projects" value={publishedProjects} href="/admin/portfolio" />
      </div>

      <div className="card mt-8 p-6">
        <h2 className="font-semibold text-white">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/inquiries" className="rounded-xl border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-brand/50 hover:text-white">
            Review inquiries
          </Link>
          <Link href="/admin/portfolio" className="rounded-xl border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-brand/50 hover:text-white">
            Manage portfolio
          </Link>
          <Link href="/admin/settings" className="rounded-xl border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-brand/50 hover:text-white">
            Site settings
          </Link>
        </div>
      </div>
    </AdminSection>
  );
}
