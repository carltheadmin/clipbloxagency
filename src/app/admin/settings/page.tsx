import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { AdminSection } from "@/components/admin/stat-card";
import { COMMUNITY_STATS, SOCIAL_LINKS, BUSINESS_EMAIL } from "@/lib/constants";
import { SettingsForm, type SettingsValues } from "./settings-form";

export const metadata: Metadata = {
  title: "Admin — Settings",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: rows } = await supabase.from("site_settings").select("key, value");
  const map = new Map((rows ?? []).map((r) => [r.key, r.value as Record<string, unknown>]));

  const statsValue = map.get("community_stats") as { items?: { value: string; label: string }[] } | undefined;
  const socialsValue = map.get("social_links") as { items?: { label: string; href: string; icon: string }[] } | undefined;
  const notifyValue = map.get("notification_email") as { address?: string } | undefined;

  const socials: Record<string, string> = {};
  for (const link of SOCIAL_LINKS) socials[link.icon] = link.href;
  for (const item of socialsValue?.items ?? []) {
    if (item.icon) socials[item.icon] = item.href;
  }

  const values: SettingsValues = {
    stats: statsValue?.items?.length ? statsValue.items : COMMUNITY_STATS,
    socials,
    notificationEmail: notifyValue?.address ?? BUSINESS_EMAIL,
  };

  return (
    <AdminSection
      title="Settings"
      description="Manage website content values. Technical secrets are never exposed here — they live in environment variables."
    >
      <SettingsForm values={values} />
    </AdminSection>
  );
}
