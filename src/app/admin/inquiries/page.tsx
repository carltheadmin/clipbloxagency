import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { AdminSection } from "@/components/admin/stat-card";
import { Badge, statusTone } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admin — Inquiries",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 20;
const STATUSES = ["new", "reviewing", "contacted", "qualified", "closed"] as const;

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; sort?: string; page?: string }>;
}) {
  await requireAdmin();
  const supabase = await createClient();
  const params = await searchParams;

  const query = (params.q ?? "").trim();
  const status = params.status ?? "all";
  const sort = params.sort === "oldest" ? "oldest" : "newest";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  let req = supabase.from("inquiries").select("*", { count: "exact" });

  if (query) {
    req = req.or(
      `full_name.ilike.%${query}%,work_email.ilike.%${query}%,company.ilike.%${query}%,inquiry_id.ilike.%${query}%`
    );
  }
  if (status !== "all") req = req.eq("status", status);

  req = req.order("created_at", { ascending: sort === "oldest" });
  req = req.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  const { data: rows, count } = await req;
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (overrides: Record<string, string | number>) => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (status !== "all") next.set("status", status);
    if (sort !== "newest") next.set("sort", sort);
    next.set("page", String(overrides.page ?? page));
    for (const [k, v] of Object.entries(overrides)) if (k !== "page") next.set(k, String(v));
    return `?${next.toString()}`;
  };

  return (
    <AdminSection
      title="Business inquiries"
      description={`${total} inquir${total === 1 ? "y" : "ies"} in the database.`}
    >
      <form method="GET" className="flex flex-wrap items-center gap-3">
        <Input name="q" defaultValue={query} placeholder="Search name, email, company, ID…" className="max-w-xs" />
        <select
          name="status"
          defaultValue={status}
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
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

      <div className="mt-6 space-y-3">
        {(rows ?? []).map((row) => (
          <Link
            key={row.id}
            href={`/admin/inquiries/${row.id}`}
            className="card card-hover block p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-brand">{row.inquiry_id}</span>
                  <Badge tone={statusTone(row.status)}>
                    {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                  </Badge>
                  {!row.email_sent ? <Badge tone="warning">Email pending</Badge> : null}
                </div>
                <p className="mt-2 font-semibold text-white">
                  {row.full_name} · <span className="font-normal text-muted">{row.company}</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {row.work_email} · {row.service} · {row.budget}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">{formatDateTime(row.created_at)}</p>
                <p className="mt-1 text-xs text-brand">View &amp; manage →</p>
              </div>
            </div>
          </Link>
        ))}
        {(rows ?? []).length === 0 ? (
          <div className="card p-10 text-center text-muted">No inquiries match this filter.</div>
        ) : null}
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
