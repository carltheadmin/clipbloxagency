import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ size = 36, withWordmark = true, className }: { size?: number; withWordmark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 group", className)} aria-label="ClipBlox home">
      <Image
        src="/brand/logo.png"
        alt="ClipBlox logo"
        width={size}
        height={size}
        className="rounded-[22%] shadow-[0_6px_18px_-6px_rgba(215,25,32,0.45)] transition-transform duration-300 group-hover:scale-[1.04]"
        priority
      />
      {withWordmark ? (
        <span className="font-display text-xl font-extrabold tracking-tight text-white">
          Clip<span className="text-brand">Blox</span>
        </span>
      ) : null}
    </Link>
  );
}
