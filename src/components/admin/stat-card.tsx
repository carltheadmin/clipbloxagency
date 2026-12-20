import Link from "next/link";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  href,
  accent = false,
}: {
  label: string;
  value: string | number;
  href?: string;
  accent?: boolean;
}) {
  const card = (
    <div
      className={cn(
        "card p-5 transition-colors",
        href && "card-hover",
        accent && "border-brand/40 bg-brand/[0.07]"
      )}
    >
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-muted">{label}</p>
      <p className={cn("stat-number mt-2 text-2xl", accent ? "text-brand" : "text-white")}>{value}</p>
    </div>
  );
  return href ? <Link href={href}>{card}</Link> : card;
}

export function AdminSection({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
          {description ? <p className="mt-1.5 text-sm text-muted">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
