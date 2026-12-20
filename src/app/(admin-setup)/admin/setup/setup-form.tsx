"use client";

import Link from "next/link";
import { useActionState } from "react";
import { adminSetupRequestAction, adminSetupFinalizeAction, type AdminState } from "@/app/admin/actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function AdminSetupForm() {
  const [createState, createAction, creating] = useActionState<AdminState, FormData>(
    adminSetupRequestAction,
    {}
  );
  const [finalizeState, finalizeAction, finalizing] = useActionState<AdminState, FormData>(
    adminSetupFinalizeAction,
    {}
  );

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="card p-8">
        <h1 className="text-xl font-semibold text-white">Step 1 — Create the administrator account</h1>
        <p className="mt-2 text-sm text-muted">
          This one-time setup requires the private setup token. It is disabled automatically once an
          administrator exists.
        </p>

        <form action={createAction} className="mt-6 space-y-5">
          <div>
            <label htmlFor="token" className="mb-2 block text-sm font-medium text-white">
              Setup token
            </label>
            <Input id="token" name="token" required autoComplete="off" placeholder="Enter the setup token" />
            {createState.fieldErrors?.token ? (
              <p className="mt-2 text-sm text-red-400">{createState.fieldErrors.token}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-white">
              Full name
            </label>
            <Input id="fullName" name="fullName" required />
            {createState.fieldErrors?.fullName ? (
              <p className="mt-2 text-sm text-red-400">{createState.fieldErrors.fullName}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
              Admin email
            </label>
            <Input id="email" name="email" type="email" required placeholder="clipbloxnation@gmail.com" />
            {createState.fieldErrors?.email ? (
              <p className="mt-2 text-sm text-red-400">{createState.fieldErrors.email}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">
              Password
            </label>
            <Input id="password" name="password" type="password" required autoComplete="new-password" placeholder="Min. 8 characters" />
            {createState.fieldErrors?.password ? (
              <p className="mt-2 text-sm text-red-400">{createState.fieldErrors.password}</p>
            ) : null}
          </div>

          {createState.error ? (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {createState.error}
            </div>
          ) : null}
          {createState.success ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              {createState.success}
            </div>
          ) : null}

          <Button type="submit" disabled={creating}>
            {creating ? "Creating…" : "Create admin account"}
          </Button>
        </form>
      </div>

      <div className="card p-8">
        <h2 className="text-xl font-semibold text-white">Step 2 — Verify email &amp; finalize</h2>
        <p className="mt-2 text-sm text-muted">
          After clicking the verification link in your inbox, sign in below with the new account and
          finalize setup.
        </p>

        <form action={finalizeAction} className="mt-6 space-y-5">
          <div>
            <label htmlFor="ftoken" className="mb-2 block text-sm font-medium text-white">
              Setup token
            </label>
            <Input id="ftoken" name="token" required autoComplete="off" />
            {finalizeState.fieldErrors?.token ? (
              <p className="mt-2 text-sm text-red-400">{finalizeState.fieldErrors.token}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="femail" className="mb-2 block text-sm font-medium text-white">
              Admin email
            </label>
            <Input id="femail" name="email" type="email" required />
            {finalizeState.fieldErrors?.email ? (
              <p className="mt-2 text-sm text-red-400">{finalizeState.fieldErrors.email}</p>
            ) : null}
          </div>

          {finalizeState.error ? (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {finalizeState.error}
            </div>
          ) : null}
          {finalizeState.success ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              {finalizeState.success}{" "}
              <Link href="/admin" className="font-medium text-brand hover:underline">
                Open the admin dashboard →
              </Link>
            </div>
          ) : null}

          <Button type="submit" variant="secondary" disabled={finalizing}>
            {finalizing ? "Finalizing…" : "Finalize admin setup"}
          </Button>
        </form>
      </div>

      <p className="text-center text-xs text-muted">
        <Link href="/admin" className="hover:text-white">
          ← Back to admin sign in
        </Link>
      </p>
    </div>
  );
}
