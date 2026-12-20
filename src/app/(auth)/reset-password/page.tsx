"use client";

import { useActionState } from "react";
import { resetPasswordAction, type AuthState } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(resetPasswordAction, {});

  return (
    <div className="card p-8">
      <h1 className="text-2xl font-display font-extrabold tracking-tight text-white">Set a new password</h1>
      <p className="mt-2 text-sm text-muted">Choose a strong password for your ClipBlox account.</p>

      <form action={formAction} className="mt-8 space-y-5">
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">
            New password
          </label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required placeholder="Min. 8 characters" />
          {state.fieldErrors?.password ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.password}</p> : null}
        </div>
        <div>
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-white">
            Confirm new password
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
          {pending ? "Saving…" : "Update password"}
        </Button>
      </form>
    </div>
  );
}
