"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupAction, type AuthState } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(signupAction, {});

  return (
    <div className="card p-8">
      <h1 className="text-2xl font-display font-extrabold tracking-tight text-white">Create your account</h1>
      <p className="mt-2 text-sm text-muted">Join ClipBlox in a few seconds.</p>

      <form action={formAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-white">
            Full name
          </label>
          <Input id="fullName" name="fullName" autoComplete="name" required placeholder="Your full name" />
          {state.fieldErrors?.fullName ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.fullName}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Email
          </label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          {state.fieldErrors?.email ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">
            Password
          </label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required placeholder="Min. 8 characters" />
          {state.fieldErrors?.password ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.password}</p> : null}
        </div>
        <div>
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-white">
            Confirm password
          </label>
          <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required placeholder="Repeat your password" />
          {state.fieldErrors?.confirmPassword ? (
            <p className="mt-2 text-sm text-red-400">{state.fieldErrors.confirmPassword}</p>
          ) : null}
        </div>

        {state.error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        ) : null}

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Creating account…" : "Sign Up"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
