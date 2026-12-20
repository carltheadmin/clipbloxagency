"use client";

import { useActionState } from "react";
import { updateSettingsAction, type AdminState } from "../actions";
import { Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export type SettingsValues = {
  stats: { value: string; label: string }[];
  socials: Record<string, string>;
  notificationEmail: string;
};

export function SettingsForm({ values }: { values: SettingsValues }) {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(updateSettingsAction, {});

  return (
    <form action={formAction} className="space-y-8">
      <section className="card p-6">
        <h2 className="font-semibold text-white">Community statistics</h2>
        <p className="mt-1 text-sm text-muted">
          Shown on the homepage and community section. Only use verified figures.
        </p>
        <div className="mt-5 space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`stat${i + 1}_value`} className="mb-2 block text-sm font-medium text-white">
                  Value {i + 1}
                </label>
                <Input id={`stat${i + 1}_value`} name={`stat${i + 1}_value`} defaultValue={values.stats[i]?.value ?? ""} placeholder="e.g. 2,700+" />
              </div>
              <div>
                <label htmlFor={`stat${i + 1}_label`} className="mb-2 block text-sm font-medium text-white">
                  Label {i + 1}
                </label>
                <Input id={`stat${i + 1}_label`} name={`stat${i + 1}_label`} defaultValue={values.stats[i]?.label ?? ""} placeholder="e.g. Community members" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-6">
        <h2 className="font-semibold text-white">Social links</h2>
        <p className="mt-1 text-sm text-muted">Official ClipBlox channels shown site-wide.</p>
        <div className="mt-5 space-y-4">
          {[
            ["whop", "Whop"],
            ["discord", "Discord"],
            ["youtube", "YouTube"],
            ["tiktok", "TikTok"],
            ["instagram", "Instagram"],
            ["x", "X (Twitter)"],
          ].map(([key, label]) => (
            <div key={key}>
              <label htmlFor={`social_${key}`} className="mb-2 block text-sm font-medium text-white">
                {label}
              </label>
              <Input id={`social_${key}`} name={`social_${key}`} type="url" defaultValue={values.socials[key] ?? ""} placeholder="https://" />
            </div>
          ))}
        </div>
      </section>

      <section className="card p-6">
        <h2 className="font-semibold text-white">Inquiry notifications</h2>
        <p className="mt-1 text-sm text-muted">New business inquiries are emailed to this address.</p>
        <div className="mt-5">
          <label htmlFor="notification_email" className="mb-2 block text-sm font-medium text-white">
            Notification email
          </label>
          <Input id="notification_email" name="notification_email" type="email" defaultValue={values.notificationEmail} />
        </div>
      </section>

      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">{state.error}</div>
      ) : null}
      {state.success ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {state.success}
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving…" : "Save settings"}
      </Button>
    </form>
  );
}
