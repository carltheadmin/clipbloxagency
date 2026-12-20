import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const tones: Record<string, string> = {
  neutral: "border-border bg-white/[0.04] text-muted",
  brand: "border-brand/40 bg-brand/10 text-brand",
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  warning: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  info: "border-sky-500/40 bg-sky-500/10 text-sky-400",
  danger: "border-red-500/40 bg-red-500/10 text-red-400",
};

export function Badge({ tone = "neutral", children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function statusTone(status: string): keyof typeof tones {
  switch (status) {
    case "new":
      return "info";
    case "reviewing":
      return "warning";
    case "contacted":
      return "brand";
    case "qualified":
      return "success";
    case "closed":
      return "neutral";
    case "Active":
      return "success";
    case "Ongoing":
      return "info";
    case "Completed":
      return "neutral";
    default:
      return "neutral";
  }
}
