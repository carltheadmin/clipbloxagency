"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { adminLoginAction, type AdminState } from "./actions";
import { logoutAction } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

function AdminLoginForm() {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(adminLoginAction, {});
  const router = useRouter();

  useEffect(() => {
    if (state.success) router.refresh();
  }, [state.success, router]);

  return (
    <div className="card w-full max-w-md p-8">
      <h1 className="text-xl font-semibold text-white">Administrator access</h1>
      <p className="mt-2 text-sm text-muted">Sign in with an administrator account to continue.</p>

      <form action={formAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-white">
            Email
          </label>
          <Input id="admin-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-white">
            Password
          </label>
          <Input id="admin-password" name="password" type="password" autoComplete="current-password" required />
        </div>

        {state.error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        ) : null}

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Checking…" : "Sign in"}
        </Button>
      </form>

      <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
        <Link href="/" className="text-xs text-muted transition-colors hover:text-white">
          ← Back to website
        </Link>
        <Link href="/admin/setup" className="text-xs text-muted transition-colors hover:text-white">
          First-time setup
        </Link>
      </div>
    </div>
  );
}

export function AdminGate({ mode, email }: { mode: "login" | "denied" | "unconfigured"; email?: string }) {
  return (
    <div className="surface-glow flex min-h-screen flex-col items-center justify-center gap-8 px-4">
      <Logo size={44} />
      {mode === "login" ? <AdminLoginForm /> : null}
      {mode === "unconfigured" ? (
        <div className="card w-full max-w-md p-8 text-center">
          <h1 className="text-xl font-semibold text-white">Backend not configured</h1>
          <p className="mt-3 text-sm text-muted">
            Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and
            NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to enable authentication.
          </p>
        </div>
      ) : null}
      {mode === "denied" ? (
        <div className="card w-full max-w-md p-8 text-center">
          <h1 className="text-xl font-semibold text-white">Access denied</h1>
          <p className="mt-3 text-sm text-muted">
            {email ? (
              <>
                The account <span className="text-white">{email}</span> does not have administrator
                privileges.
              </>
            ) : (
              "You do not have administrator privileges."
            )}
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Link href="/" className="text-sm font-medium text-brand hover:underline">
              Back to website
            </Link>
            <form action={logoutAction}>
              <Button type="submit" variant="secondary" size="sm">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
