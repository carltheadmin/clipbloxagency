"use client";

import Link from "next/link";
import { Suspense, useActionState, Suspense as S } from "react";
import { useSearchParams } from "next/navigation";
import { loginAction, type AuthState } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next") ?? "";
  const next = nextParam.startsWith("/") ? nextParam : "";
  const [state, formAction, pending] = useActionState<AuthState, FormData>(loginAction, {});

  return (
    <div className="card p-8">
      <h1 className="text-2xl font-display font-extrabold tracking-tight text-white">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Log in to your ClipBlox account.</p>

      <form action={formAction} className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next} />
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Email
          </label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          {state.fieldErrors?.email ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.email}</p> : null}
        </div>
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="password" className="text-sm font-medium text-white">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-medium text-brand hover:underline">
              Forgot password?
            </Link>
          </div>
          <Input id="password" name="password" type="password" autoComplete="current-password" required placeholder="••••••••" />
          {state.fieldErrors?.password ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.password}</p> : null}
        </div>

        {state.error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        ) : null}

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Logging in…" : "Log In"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-brand hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
