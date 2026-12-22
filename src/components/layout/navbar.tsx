"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, UserRound } from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";
import { ButtonLink } from "@/components/ui/button";
import { BUSINESS_EMAIL, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";

/** Optimistic hint: the Supabase auth cookie is visible to JS right after hydration. */
function authCookiePresent(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const ref = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname.split(".")[0];
    return ref.length > 0 && document.cookie.includes(`sb-${ref}-auth-token`);
  } catch {
    return false;
  }
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  /** null = not checked yet (server render matches hydration), true/false afterwards. */
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Session-aware buttons: instant optimistic state, then confirmed against Supabase.
  useEffect(() => {
    let cancelled = false;
    setSignedIn(authCookiePresent());
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!cancelled) setSignedIn(!!data.user);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      {/* scroll progress hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="ClipBlox home">
          <Image
            src="/brand/logo.png"
            alt="ClipBlox"
            width={34}
            height={34}
            className="rounded-lg transition-transform duration-300 group-hover:rotate-[-6deg]"
            priority
          />
          <span className="font-display text-[19px] font-extrabold tracking-tight text-white">
            Clip<span className="text-brand">Blox</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                data-active={active}
                className={`link-underline text-[13.5px] font-medium tracking-wide transition-colors ${
                  active ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          {signedIn ? (
            <>
              <ButtonLink href="/dashboard" variant="ghost" size="sm">
                <UserRound className="h-4 w-4" />
                Dashboard
              </ButtonLink>
              <ButtonLink href="/inquire" size="sm">
                Inquire
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">
                Sign in
              </ButtonLink>
              <ButtonLink href="/inquire" size="sm">
                Inquire
              </ButtonLink>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl border border-border bg-white/[0.03] lg:hidden"
        >
          <span
            className={`h-[1.5px] w-5 rounded bg-white transition-transform duration-300 ${
              open ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[1.5px] w-5 rounded bg-white transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[1.5px] w-5 rounded bg-white transition-transform duration-300 ${
              open ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 top-[72px] z-40 transition-all duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-background/97 backdrop-blur-2xl" />
        <div className="relative flex h-full flex-col gap-1 overflow-y-auto px-6 pb-10 pt-6">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-display text-3xl font-extrabold tracking-tight transition-colors ${
                pathname === l.href ? "text-brand" : "text-white hover:text-brand"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="hairline my-5" />
          <div className="flex flex-col gap-3">
            {signedIn ? (
              <>
                <ButtonLink href="/inquire" className="w-full">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/dashboard" variant="secondary" className="w-full">
                  <UserRound className="h-4 w-4" />
                  Dashboard
                </ButtonLink>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="btn btn-ghost w-full px-6 py-3 text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <ButtonLink href="/inquire" className="w-full">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/login" variant="secondary" className="w-full">
                  Sign in
                </ButtonLink>
              </>
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7c7c86] hover:text-white"
              >
                {s.label}
              </a>
            ))}
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7c7c86] hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
