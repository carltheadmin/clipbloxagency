import type { Metadata } from "next";
import { createClient, isBackendConfigured } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProfileForm, PasswordForm, ResendVerificationButton } from "./settings-forms";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your ClipBlox account dashboard.",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  let fullName = (user.user_metadata?.full_name as string) || "";
  let createdAt = user.created_at;

  if (isBackendConfigured()) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, created_at")
      .eq("id", user.id)
      .maybeSingle();
    if (profile) {
      fullName = profile.full_name || fullName;
      createdAt = profile.created_at || createdAt;
    }
  }

  const verified = Boolean(user.email_confirmed_at);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="eyebrow">Your account</p>
        <h1 className="heading-lg mt-5">Welcome back, {fullName || "there"}.</h1>
        <p className="mt-3 text-muted">Manage your ClipBlox account and settings.</p>
      </div>

      <section className="card p-8">
        <h2 className="text-lg font-semibold text-white">Account overview</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">Full name</dt>
            <dd className="mt-1.5 font-medium text-white">{fullName || "—"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Email</dt>
            <dd className="mt-1.5 font-medium text-white">{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Registration date</dt>
            <dd className="mt-1.5 font-medium text-white">{formatDate(createdAt)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Verification status</dt>
            <dd className="mt-1.5">
              {verified ? (
                <Badge tone="success">Verified</Badge>
              ) : (
                <Badge tone="warning">Not verified</Badge>
              )}
            </dd>
          </div>
        </dl>
        {!verified ? (
          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
            <p className="text-sm text-amber-400">
              Your email address is not verified yet. Check your inbox for the verification link.
            </p>
            <div className="mt-3">
              <ResendVerificationButton email={user.email ?? ""} />
            </div>
          </div>
        ) : null}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="card p-8">
          <h2 className="text-lg font-semibold text-white">Profile settings</h2>
          <div className="mt-6">
            <ProfileForm fullName={fullName} email={user.email ?? ""} />
          </div>
        </section>

        <section className="card p-8">
          <h2 className="text-lg font-semibold text-white">Change password</h2>
          <div className="mt-6">
            <PasswordForm />
          </div>
        </section>
      </div>
    </div>
  );
}
