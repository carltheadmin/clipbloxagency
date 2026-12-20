import Image from "next/image";
import Link from "next/link";
import { CopyrightYear } from "@/components/ui/copyright-year";
import { BUSINESS_EMAIL, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="noise relative overflow-hidden border-t border-border bg-[#0D0D0D]">
      {/* soft red light from below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64"
        style={{
          background: "radial-gradient(ellipse 60% 100% at 50% 120%, rgba(215,25,32,0.12), transparent 65%)",
        }}
      />
      <div className="container-page relative pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/brand/logo.png" alt="ClipBlox" width={40} height={40} className="rounded-xl" />
              <span className="font-display text-2xl font-extrabold tracking-tight">
                Clip<span className="text-brand">Blox</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              We turn your content into growth — professional clipping, smart distribution, and
              results that compound.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-brand/50 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#7c7c86]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[15px] text-muted transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#7c7c86]">
              Get in touch
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="text-[15px] text-muted transition-colors hover:text-white"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
              <li>
                <Link
                  href="/inquire"
                  className="text-[15px] text-muted transition-colors hover:text-white"
                >
                  Start a project →
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[15px] text-muted transition-colors hover:text-white"
                >
                  Contact &amp; support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* giant clipped wordmark */}
        <div aria-hidden className="mt-16 select-none overflow-hidden">
          <p className="giant-wordmark translate-y-[0.14em] whitespace-nowrap text-[clamp(4.5rem,15vw,11.5rem)]">
            CLIPBLOX
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border py-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[#7c7c86]">
            © <CopyrightYear /> ClipBlox. All rights reserved.
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.28em] text-[#5c5c66]">
            Clipping agency · Content repurposing · Creator growth
          </p>
        </div>
      </div>
    </footer>
  );
}
