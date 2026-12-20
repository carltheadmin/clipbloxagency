"use server";

import { createClient, isBackendConfigured } from "@/lib/supabase/server";
import { changePasswordSchema, profileSchema } from "@/lib/validation";

export type DashboardState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string>;
};

function fieldErrors(error: { issues: { path: readonly PropertyKey[]; message: string }[] }): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export async function updateProfileAction(_prev: DashboardState, formData: FormData): Promise<DashboardState> {
  if (!isBackendConfigured()) return { error: "Account services are not configured yet." };

  const parsed = profileSchema.safeParse({ fullName: formData.get("fullName") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Your session has expired. Please log in again." };

  // RLS: users may update their own profile; protected fields are blocked by trigger.
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.fullName, updated_at: new Date().toISOString() })
    .eq("id", user.id);
  if (error) return { error: "Could not update your profile. Please try again." };

  return { success: "Profile updated successfully." };
}

export async function changePasswordAction(_prev: DashboardState, formData: FormData): Promise<DashboardState> {
  if (!isBackendConfigured()) return { error: "Account services are not configured yet." };

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) return { error: "Your session has expired. Please log in again." };

  // Verify the current password before allowing a change.
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: parsed.data.currentPassword,
  });
  if (verifyError) {
    return { fieldErrors: { currentPassword: "Your current password is incorrect." } };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.newPassword });
  if (error) return { error: error.message || "Could not update the password." };

  return { success: "Password changed successfully." };
}
