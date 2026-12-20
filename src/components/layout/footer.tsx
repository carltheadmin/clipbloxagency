import Link from "next/link";
import { BUSINESS_EMAIL, NAV_LINKS, SERVICES, SOCIAL_LINKS } from "@/lib/constants";
import { Logo } from "@/components/ui/logo";
import { SocialIcons } from "@/components/ui/social-icons";
import { Mail } from "lucide-react";
import { CopyrightYear } from "@/components/ui/copyright-year";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Creator-led marketing and short-form content distribution. ClipBlox connects brands
            with creators to produce and distribute content across TikTok, Instagram Reels, and
            YouTube Shorts — with a focus on gaming and Roblox.
          </p>
          <SocialIcons />
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-muted transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/inquire" className="text-sm text-muted transition-colors hover:text-white">
                Business Inquiries
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="space-y-3">
            {SERVICES.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="text-sm text-muted transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-sm font-medium text-brand transition-colors hover:text-white">
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="space-y-3">
            <li>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand" />
                {BUSINESS_EMAIL}
              </a>
            </li>
            {SOCIAL_LINKS.slice(0, 3).map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/inquire" className="text-sm font-medium text-brand transition-colors hover:text-white">
                Start a campaign →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="divider" />

      <div className="container-page flex flex-col items-start justify-between gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center">
        <p>© <CopyrightYear /> ClipBlox. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
