import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { AdminSection } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { setUserStatusAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

export const metadata: Metadata = {
  title: "Admin — Users",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 25;

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string; sort?: string; page?: string }>;
}) {
  const admin = await requireAdmin();
  const supabase = await createClient();
  const params = await searchParams;

  const query = (params.q ?? "").trim();
  const filter = params.filter ?? "all";
  const sort = params.sort === "oldest" ? "oldest" : "newest";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  let req = supabase.from("profiles").select("*", { count: "exact" });

  if (query) {
    req = req.or(`full_name.ilike.%${query}%,email.ilike.%${query}%`);
  }
  if (filter === "verified") req = req.eq("email_confirmed", true);
  if (filter === "unverified") req = req.eq("email_confirmed", false);
  if (filter === "suspended") req = req.eq("status", "suspended");

  req = req.order("created_at", { ascending: sort === "oldest" });
  req = req.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  const { data: rows, count } = await req;
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (overrides: Record<string, string | number>) => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (filter !== "all") next.set("filter", filter);
    if (sort !== "newest") next.set("sort", sort);
    next.set("page", String(overrides.page ?? page));
    for (const [k, v] of Object.entries(overrides)) if (k !== "page") next.set(k, String(v));
    return `?${next.toString()}`;
  };

  return (
    <AdminSection
      title="Users"
      description={`${total} registered account${total === 1 ? "" : "s"}. Passwords are never shown.`}
    >
      <form method="GET" className="flex flex-wrap items-center gap-3">
        <Input name="q" defaultValue={query} placeholder="Search name or email…" className="max-w-xs" />
        <select
          name="filter"
          defaultValue={filter}
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white"
        >
          <option value="all">All users</option>
          <option value="verified">Verified</option>
          <option value="unverified">Unverified</option>
          <option value="suspended">Suspended</option>
        </select>
        <select
          name="sort"
          defaultValue={sort}
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
      </form>

      <div className="card mt-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">User</th>
                <th className="px-5 py-3.5 font-medium">Email</th>
                <th className="px-5 py-3.5 font-medium">Registered</th>
                <th className="px-5 py-3.5 font-medium">Verified</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium">Role</th>
                <th className="px-5 py-3.5 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(rows ?? []).map((row) => (
                <tr key={row.id} className="border-b border-border/60 last:border-0">
                  <td className="px-5 py-4 font-medium text-white">{row.full_name || "—"}</td>
                  <td className="px-5 py-4 text-muted">{row.email}</td>
                  <td className="px-5 py-4 text-muted">{formatDate(row.created_at)}</td>
                  <td className="px-5 py-4">
                    {row.email_confirmed ? <Badge tone="success">Verified</Badge> : <Badge tone="warning">Pending</Badge>}
                  </td>
                  <td className="px-5 py-4">
                    {row.status === "active" ? <Badge tone="neutral">Active</Badge> : <Badge tone="danger">Suspended</Badge>}
                  </td>
                  <td className="px-5 py-4">
                    {row.role === "admin" ? <Badge tone="brand">Admin</Badge> : <Badge tone="neutral">User</Badge>}
                  </td>
                  <td className="px-5 py-4">
                    {row.id !== admin.userId ? (
                      <form action={setUserStatusAction}>
                        <input type="hidden" name="userId" value={row.id} />
                        <Button
                          type="submit"
                          variant={row.status === "active" ? "danger" : "secondary"}
                          size="sm"
                          name="status"
                          value={row.status === "active" ? "suspended" : "active"}
                        >
                          {row.status === "active" ? "Suspend" : "Activate"}
                        </Button>
                      </form>
                    ) : (
                      <span className="text-xs text-muted">You</span>
                    )}
                  </td>
                </tr>
              ))}
              {(rows ?? []).length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-muted">
                    No users match this filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 ? (
        <div className="mt-6 flex items-center justify-between">
          <a href={qs({ page: page - 1 })} className={page <= 1 ? "pointer-events-none text-muted/40" : "text-sm text-brand hover:underline"}>
            ← Previous
          </a>
          <p className="text-xs text-muted">
            Page {page} of {totalPages}
          </p>
          <a href={qs({ page: page + 1 })} className={page >= totalPages ? "pointer-events-none text-muted/40" : "text-sm text-brand hover:underline"}>
            Next →
          </a>
        </div>
      ) : null}
    </AdminSection>
  );
}
