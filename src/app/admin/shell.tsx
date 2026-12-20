"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  MailQuestion,
  FolderKanban,
  ScrollText,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", icon: MailQuestion },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
  { href: "/admin/logs", label: "Activity Logs", icon: ScrollText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="surface-glow min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo size={32} withWordmark={false} />
            <div>
              <p className="text-sm font-semibold text-white">ClipBlox Admin</p>
              <p className="hidden text-xs text-muted sm:block">{email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <form action={logoutAction} className="hidden sm:block">
              <Button type="submit" variant="secondary" size="sm">
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </Button>
            </form>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-white lg:hidden"
              aria-label="Toggle admin menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open ? (
          <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm",
                      pathname === item.href
                        ? "bg-brand/15 text-white"
                        : "text-muted hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <form action={logoutAction}>
                  <Button type="submit" variant="secondary" size="sm" className="w-full">
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </Button>
                </form>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6">
        {/* Desktop sidebar */}
        <aside className="hidden w-52 shrink-0 lg:block">
          <nav aria-label="Admin navigation">
            <ul className="space-y-1">
              {NAV.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-brand/15 text-white border border-brand/30"
                          : "text-muted hover:bg-white/[0.04] hover:text-white border border-transparent"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
