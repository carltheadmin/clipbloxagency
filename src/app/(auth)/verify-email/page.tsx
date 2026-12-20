"use client";

import Link from "next/link";
import { useActionState } from "react";
import { resendVerificationAction, type AuthState } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function VerifyEmailPage() {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(resendVerificationAction, {});

  return (
    <div className="card p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </div>
      <h1 className="mt-6 text-2xl font-display font-extrabold tracking-tight text-white">Check your inbox</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        We sent a verification link to your email address. Click it to activate your account, then
        log in.
      </p>

      <form action={formAction} className="mt-8 space-y-4 text-left">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Didn&apos;t get it? Resend to
          </label>
          <Input id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>

        {state.error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        ) : null}
        {state.success ? (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
            {state.success}
          </div>
        ) : null}

        <Button type="submit" variant="secondary" disabled={pending} className="w-full">
          {pending ? "Sending…" : "Resend verification email"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted">
        <Link href="/login" className="font-medium text-brand hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
