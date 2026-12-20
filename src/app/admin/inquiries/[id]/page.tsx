import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { Badge, statusTone } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { describeBudget } from "@/lib/budget";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { saveInquiryNotesAction, updateInquiryStatusAction } from "../../actions";

export const metadata: Metadata = {
  title: "Admin — Inquiry",
  robots: { index: false, follow: false },
};

const STATUSES = ["new", "reviewing", "contacted", "qualified", "closed"] as const;

export default async function AdminInquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const supabase = await createClient();
  const { id } = await params;

  const { data: inquiry } = await supabase.from("inquiries").select("*").eq("id", id).maybeSingle();
  if (!inquiry) notFound();

  const { data: history } = await supabase
    .from("inquiry_status_history")
    .select("*")
    .eq("inquiry_id", id)
    .order("created_at", { ascending: false });

  return (
    <div>
      <Link
        href="/admin/inquiries"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        All inquiries
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-display font-extrabold tracking-tight text-white">
          <span className="font-mono text-brand">{inquiry.inquiry_id}</span>
        </h1>
        <Badge tone={statusTone(inquiry.status)}>
          {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
        </Badge>
        {!inquiry.email_sent ? <Badge tone="warning">Email pending</Badge> : null}
      </div>
      <p className="mt-2 text-sm text-muted">Submitted {formatDateTime(inquiry.created_at)}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h2 className="font-semibold text-white">Inquiry details</h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            {[
              ["Name", inquiry.full_name],
              ["Work email", inquiry.work_email],
              ["Company / brand", inquiry.company],
              ["Website / social", inquiry.website || "—"],
              ["Industry", inquiry.industry],
              ["Requested service", inquiry.service],
              ["Budget", describeBudget(inquiry.budget, inquiry.custom_budget)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1.5 text-sm text-white">{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-sm font-semibold text-white">Campaign goals</h3>
          <p className="mt-2.5 whitespace-pre-wrap leading-relaxed text-muted">{inquiry.goals}</p>

          {inquiry.message ? (
            <>
              <h3 className="mt-8 text-sm font-semibold text-white">Additional information</h3>
              <p className="mt-2.5 whitespace-pre-wrap leading-relaxed text-muted">{inquiry.message}</p>
            </>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-white">Update status</h2>
            <form action={updateInquiryStatusAction} className="mt-4 space-y-4">
              <input type="hidden" name="inquiryId" value={inquiry.id} />
              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium text-white">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  defaultValue={inquiry.status}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="note" className="mb-2 block text-sm font-medium text-white">
                  Status note (optional)
                </label>
                <Textarea id="note" name="note" placeholder="e.g. Sent proposal on Discord" className="min-h-20" />
              </div>
              <Button type="submit" className="w-full">
                Save status
              </Button>
            </form>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-white">Internal notes</h2>
            <form action={saveInquiryNotesAction} className="mt-4 space-y-4">
              <input type="hidden" name="inquiryId" value={inquiry.id} />
              <Textarea
                id="admin_notes"
                name="admin_notes"
                defaultValue={inquiry.admin_notes ?? ""}
                placeholder="Notes visible only to administrators…"
                className="min-h-32"
              />
              <Button type="submit" variant="secondary" className="w-full">
                Save notes
              </Button>
            </form>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-white">Status history</h2>
            <ol className="mt-4 space-y-4">
              {(history ?? []).map((entry) => (
                <li key={entry.id} className="border-l-2 border-border pl-4">
                  <p className="text-sm text-white">
                    {entry.from_status ? (
                      <>
                        {entry.from_status} <span className="text-muted">→</span>{" "}
                      </>
                    ) : null}
                    <span className="font-medium text-brand">{entry.to_status}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">{formatDateTime(entry.created_at)}</p>
                  {entry.note ? <p className="mt-1 text-xs text-muted">{entry.note}</p> : null}
                </li>
              ))}
              {(history ?? []).length === 0 ? (
                <li className="text-sm text-muted">No history yet.</li>
              ) : null}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
