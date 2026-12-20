import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient, isBackendConfigured } from "@/lib/supabase/server";
import { Logo } from "@/components/ui/logo";
import { LogoutButton } from "./logout-button";

// Auth-gated, database-driven area: always rendered per-request.
export const instant = false;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isBackendConfigured()) redirect("/login");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="surface-glow min-h-screen">
      <header className="border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="hidden items-center gap-1 sm:flex" aria-label="Account">
              <Link
                href="/dashboard"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-white bg-white/[0.06]"
              >
                Dashboard
              </Link>
              <Link
                href="/"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:text-white"
              >
                Back to site
              </Link>
            </nav>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="container-page py-12">{children}</main>
    </div>
  );
}
