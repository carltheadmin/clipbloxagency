"use client";

import { useActionState } from "react";
import {
  changePasswordAction,
  updateProfileAction,
  type DashboardState,
} from "./actions";
import { resendVerificationAction, type AuthState } from "@/app/(auth)/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function ProfileForm({ fullName, email }: { fullName: string; email: string }) {
  const [state, formAction, pending] = useActionState<DashboardState, FormData>(updateProfileAction, {});

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-white">
          Full name
        </label>
        <Input id="fullName" name="fullName" defaultValue={fullName} required />
        {state.fieldErrors?.fullName ? <p className="mt-2 text-sm text-red-400">{state.fieldErrors.fullName}</p> : null}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
          Email
        </label>
        <Input id="email" value={email} disabled className="opacity-60" />
        <p className="mt-2 text-xs text-muted">Your sign-in email can&apos;t be changed here.</p>
      </div>
      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">{state.error}</div>
      ) : null}
      {state.success ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {state.success}
        </div>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}

export function PasswordForm() {
  const [state, formAction, pending] = useActionState<DashboardState, FormData>(changePasswordAction, {});

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="currentPassword" className="mb-2 block text-sm font-medium text-white">
          Current password
        </label>
        <Input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required />
        {state.fieldErrors?.currentPassword ? (
          <p className="mt-2 text-sm text-red-400">{state.fieldErrors.currentPassword}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="newPassword" className="mb-2 block text-sm font-medium text-white">
          New password
        </label>
        <Input id="newPassword" name="newPassword" type="password" autoComplete="new-password" required />
        {state.fieldErrors?.newPassword ? (
          <p className="mt-2 text-sm text-red-400">{state.fieldErrors.newPassword}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-white">
          Confirm new password
        </label>
        <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required />
        {state.fieldErrors?.confirmPassword ? (
          <p className="mt-2 text-sm text-red-400">{state.fieldErrors.confirmPassword}</p>
        ) : null}
      </div>
      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">{state.error}</div>
      ) : null}
      {state.success ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {state.success}
        </div>
      ) : null}
      <Button type="submit" variant="secondary" disabled={pending}>
        {pending ? "Updating…" : "Change password"}
      </Button>
    </form>
  );
}

export function ResendVerificationButton({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(resendVerificationAction, {});

  return (
    <div>
      <form action={formAction} className="flex items-center gap-3">
        <input type="hidden" name="email" value={email} />
        <Button type="submit" variant="secondary" size="sm" disabled={pending}>
          {pending ? "Sending…" : "Resend verification email"}
        </Button>
      </form>
      {state.success ? <p className="mt-2 text-xs text-emerald-400">{state.success}</p> : null}
      {state.error ? <p className="mt-2 text-xs text-red-400">{state.error}</p> : null}
    </div>
  );
}
