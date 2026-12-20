import Link from "next/link";
import { SOCIAL_LINKS, type SocialLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

function Glyph({ icon }: { icon: SocialLink["icon"] }) {
  const common = "h-[18px] w-[18px]";
  switch (icon) {
    case "whop":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 5l3.2 14L12 8l5.8 11L21 5" />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden>
          <path d="M19.3 5.3A16.7 16.7 0 0 0 15.2 4l-.5 1a15.3 15.3 0 0 0-5.4 0l-.5-1c-1.5.3-2.9.7-4.1 1.3A17.2 17.2 0 0 0 2 17.6a16.9 16.9 0 0 0 5 2.5l1-1.7c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.1 12.1 0 0 0 10.6 0l.4.3c-.5.3-1.1.6-1.7.8l1 1.7a16.9 16.9 0 0 0 5-2.5 17.2 17.2 0 0 0-2.7-12.3ZM8.7 14.9c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden>
          <path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.9 4.8 12 4.8 12 4.8s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.1 12c0 1.6.1 3.2.4 4.8a2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden>
          <path d="M16.6 3h-2.9v12.1a2.4 2.4 0 1 1-2.4-2.4c.2 0 .5 0 .7.1V9.8a5.6 5.6 0 0 0-.7-.1 5.5 5.5 0 1 0 5.5 5.5V8.6a6.7 6.7 0 0 0 3.9 1.2V6.9a3.9 3.9 0 0 1-4.1-3.9Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor" aria-hidden>
          <path d="M17.7 3H21l-7.3 8.3L22.2 21h-6.7l-5.3-6.2L4.1 21H.8l7.8-8.9L.5 3h6.9l4.8 5.7L17.7 3Zm-1.2 16h1.9L6.6 4.9H4.6L16.5 19Z" />
        </svg>
      );
  }
}

export function SocialIcons({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {SOCIAL_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={cn(
            "inline-flex items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:border-brand/60 hover:text-white hover:bg-brand/10",
            size === "sm" ? "h-9 w-9" : "h-10 w-10"
          )}
        >
          <Glyph icon={link.icon} />
        </Link>
      ))}
    </div>
  );
}
