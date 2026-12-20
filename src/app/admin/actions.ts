"use server";

import { revalidatePath } from "next/cache";
import { createClient, createSystemClient, isBackendConfigured } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { logAdminAction } from "@/lib/activity";
import { adminSetupSchema } from "@/lib/validation";
import { getSiteUrl } from "@/lib/utils";
import { createHash } from "crypto";

export type AdminState = {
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

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function revalidateAll() {
  revalidatePath("/", "layout");
}

// ============================================================
// Hidden admin login (private portal at /admin)
// ============================================================

export async function adminLoginAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  if (!isBackendConfigured()) return { error: "Authentication is not configured yet." };

  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Invalid credentials." };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status")
    .eq("id", user?.id ?? "")
    .maybeSingle();

  if (!profile || profile.role !== "admin") {
    await supabase.auth.signOut();
    return { error: "Access denied." };
  }
  if (profile.status !== "active") {
    await supabase.auth.signOut();
    return { error: "This account is suspended." };
  }

  revalidatePath("/admin");
  return { success: "Signed in." };
}

// ============================================================
// One-time admin setup (/admin/setup)
// ============================================================

export async function adminSetupRequestAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  if (!isBackendConfigured()) return { error: "Authentication is not configured yet." };

  const parsed = adminSetupSchema.safeParse({
    token: formData.get("token"),
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const envToken = process.env.ADMIN_SETUP_TOKEN;
  if (!envToken || parsed.data.token !== envToken) {
    return { fieldErrors: { token: "Invalid setup token." } };
  }

  const system = createSystemClient();
  const { data: hasAdmin } = await system.rpc("admin_exists");
  if (hasAdmin) return { error: "Setup has already been completed." };

  const email = parsed.data.email.toLowerCase();
  // Verification links must come back through /auth/callback (PKCE code
  // exchange) and land on the setup page so Step 2 can be completed right away.
  const emailRedirectTo = `${getSiteUrl()}/auth/callback?next=/admin/setup`;

  const supabase = await createClient();
  const { data: exists } = await system.rpc("email_exists", { p_email: email });
  if (exists) {
    // The account exists. If the email was never verified (a stale or
    // superseded link is the usual reason "the link doesn't work"), send a
    // fresh one — older links stop working after a resend.
    const { data: profile } = await system
      .from("profiles")
      .select("email_confirmed, role")
      .eq("email", email)
      .maybeSingle();
    if (profile && !profile.email_confirmed && profile.role !== "admin") {
      await supabase.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo },
      });
      return {
        success:
          "This account exists but is not verified yet — we just sent a fresh verification link. Click the newest email's link, then complete Step 2 below.",
      };
    }
    return {
      fieldErrors: {
        email: "An account with this email already exists. Verify it, then use the finalize step.",
      },
    };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.fullName }, emailRedirectTo },
  });
  if (error || !data.user) {
    return { error: error?.message || "Could not create the administrator account." };
  }

  return {
    success:
      "Account created. Check the inbox for this email and click the verification link — it will bring you back to this page to finalize the administrator setup.",
  };
}

export async function adminSetupFinalizeAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  if (!isBackendConfigured()) return { error: "Authentication is not configured yet." };

  const token = String(formData.get("token") ?? "");
  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  const envToken = process.env.ADMIN_SETUP_TOKEN;
  if (!envToken || token !== envToken) {
    return { fieldErrors: { token: "Invalid setup token." } };
  }
  if (!email) return { fieldErrors: { email: "Please enter the administrator email." } };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "You must be signed in as the verified admin account to finalize." };
  }

  const { error } = await supabase.rpc("promote_admin", {
    p_email: email,
    p_token_hash: sha256(token),
  });
  if (error) {
    return { error: error.message || "Could not finalize the administrator setup." };
  }

  await logAdminAction({
    actorId: user.id,
    actorEmail: user.email ?? email,
    action: "admin.setup.completed",
    entityType: "user",
    entityId: user.id,
  });

  revalidatePath("/admin");
  return { success: "Administrator account ready. You now have access to the admin dashboard." };
}

// ============================================================
// Inquiry management
// ============================================================

export async function updateInquiryStatusAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const inquiryId = String(formData.get("inquiryId") ?? "");
  const status = String(formData.get("status") ?? "");
  const note = String(formData.get("note") ?? "").trim();

  const valid = ["new", "reviewing", "contacted", "qualified", "closed"];
  if (!inquiryId || !valid.includes(status)) return;

  const { data: current } = await supabase
    .from("inquiries")
    .select("id, status")
    .eq("id", inquiryId)
    .maybeSingle();
  if (!current) return;

  const { error } = await supabase
    .from("inquiries")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", inquiryId);

  if (!error) {
    await supabase.from("inquiry_status_history").insert({
      inquiry_id: inquiryId,
      from_status: current.status,
      to_status: status,
      changed_by: admin.userId,
      note: note || null,
    });
    await logAdminAction({
      actorId: admin.userId,
      actorEmail: admin.email,
      action: "inquiry.status_changed",
      entityType: "inquiry",
      entityId: inquiryId,
      details: { from: current.status, to: status },
    });
  }

  revalidateAll();
}

export async function saveInquiryNotesAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const inquiryId = String(formData.get("inquiryId") ?? "");
  const notes = String(formData.get("admin_notes") ?? "");
  if (!inquiryId) return;

  const { error } = await supabase
    .from("inquiries")
    .update({ admin_notes: notes, updated_at: new Date().toISOString() })
    .eq("id", inquiryId);

  if (!error) {
    await logAdminAction({
      actorId: admin.userId,
      actorEmail: admin.email,
      action: "inquiry.notes_updated",
      entityType: "inquiry",
      entityId: inquiryId,
    });
  }

  revalidateAll();
}

// ============================================================
// Portfolio management
// ============================================================

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function saveProjectAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const client = String(formData.get("client") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const objective = String(formData.get("objective") ?? "").trim();
  const status = String(formData.get("status") ?? "Active").trim() || "Active";
  const platforms = String(formData.get("platforms") ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const isPublished = formData.get("is_published") === "on";
  const cover = String(formData.get("cover_image_url") ?? "").trim();

  if (!title || !description) {
    return { fieldErrors: { title: !title ? "Title is required." : "", description: !description ? "Description is required." : "" } };
  }

  const payload = {
    title,
    client: client || null,
    description,
    objective: objective || null,
    platforms,
    status,
    is_published: isPublished,
    cover_image_url: cover || null,
    updated_at: new Date().toISOString(),
  };

  let resultId = id;
  if (id) {
    const { error } = await supabase.from("projects").update(payload).eq("id", id);
    if (error) return { error: "Could not update the project." };
    await logAdminAction({
      actorId: admin.userId,
      actorEmail: admin.email,
      action: "project.updated",
      entityType: "project",
      entityId: id,
      details: { title },
    });
  } else {
    const slug = slugify(title);
    const { data, error } = await supabase
      .from("projects")
      .insert({ ...payload, slug, sort_order: 999 })
      .select("id")
      .single();
    if (error || !data) {
      return { error: "Could not create the project (a project with this title may already exist)." };
    }
    resultId = data.id;
    await logAdminAction({
      actorId: admin.userId,
      actorEmail: admin.email,
      action: "project.created",
      entityType: "project",
      entityId: data.id,
      details: { title },
    });
  }

  revalidateAll();
  return { success: `Project saved${resultId ? "" : ""}.` };
}

export async function toggleProjectPublishAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const publish = formData.get("publish") === "true";
  if (!id) return;

  await supabase
    .from("projects")
    .update({ is_published: publish, updated_at: new Date().toISOString() })
    .eq("id", id);

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: publish ? "project.published" : "project.unpublished",
    entityType: "project",
    entityId: id,
  });

  revalidateAll();
}

export async function moveProjectAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const direction = String(formData.get("direction") ?? "");
  if (!id || !["up", "down"].includes(direction)) return;

  const { data: projects } = await supabase
    .from("projects")
    .select("id, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (!projects) return;
  const index = projects.findIndex((p) => p.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapIndex < 0 || swapIndex >= projects.length) return;

  await supabase.from("projects").update({ sort_order: swapIndex }).eq("id", projects[index].id);
  await supabase.from("projects").update({ sort_order: index }).eq("id", projects[swapIndex].id);

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: "project.reordered",
    entityType: "project",
    entityId: id,
    details: { direction },
  });

  revalidateAll();
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const id = String(formData.get("id") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (!id || confirm !== "DELETE") return;

  await supabase.from("projects").delete().eq("id", id);

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: "project.deleted",
    entityType: "project",
    entityId: id,
  });

  revalidateAll();
}

export async function uploadProjectMediaAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const projectId = String(formData.get("project_id") ?? "");
  const type = String(formData.get("type") ?? "image");
  const title = String(formData.get("title") ?? "").trim();
  const file = formData.get("file") as File | null;

  if (!projectId) return { error: "Missing project." };
  if (!file || file.size === 0) return { error: "Please choose a file to upload." };
  if (file.size > 50 * 1024 * 1024) return { error: "File is too large (max 50 MB)." };

  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const path = `${projectId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("portfolio-media")
    .upload(path, file, { contentType: file.type || undefined });

  if (uploadError) return { error: "Upload failed. Please try again." };

  const { data: publicUrl } = supabase.storage.from("portfolio-media").getPublicUrl(path);

  const { error: insertError } = await supabase.from("project_media").insert({
    project_id: projectId,
    type: type === "video" ? "video" : "image",
    url: publicUrl.publicUrl,
    title: title || null,
    sort_order: 999,
  });

  if (insertError) return { error: "Uploaded, but could not attach the media to the project." };

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: "project.media_uploaded",
    entityType: "project",
    entityId: projectId,
    details: { file: file.name, type },
  });

  revalidateAll();
  return { success: "Media uploaded." };
}

export async function deleteProjectMediaAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const mediaId = String(formData.get("mediaId") ?? "");
  const path = String(formData.get("path") ?? "");
  if (!mediaId) return;

  await supabase.from("project_media").delete().eq("id", mediaId);
  if (path) {
    await supabase.storage.from("portfolio-media").remove([path]);
  }

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: "project.media_deleted",
    entityType: "project_media",
    entityId: mediaId,
  });

  revalidateAll();
}

// ============================================================
// User management
// ============================================================

export async function setUserStatusAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const userId = String(formData.get("userId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!userId || !["active", "suspended"].includes(status)) return;
  if (userId === admin.userId) return; // admins can't suspend themselves here

  await supabase
    .from("profiles")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", userId);

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: status === "suspended" ? "user.suspended" : "user.activated",
    entityType: "user",
    entityId: userId,
  });

  revalidateAll();
}

// ============================================================
// Settings
// ============================================================

export async function updateSettingsAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const admin = await requireAdmin();
  const supabase = await createClient();

  const stats = [
    { value: String(formData.get("stat1_value") ?? "").trim(), label: String(formData.get("stat1_label") ?? "").trim() },
    { value: String(formData.get("stat2_value") ?? "").trim(), label: String(formData.get("stat2_label") ?? "").trim() },
    { value: String(formData.get("stat3_value") ?? "").trim(), label: String(formData.get("stat3_label") ?? "").trim() },
  ].filter((s) => s.value && s.label);

  const socialKeys = ["whop", "discord", "youtube", "tiktok", "instagram", "x"] as const;
  const socialItems = socialKeys.map((key, i) => ({
    label: key === "x" ? "X" : key.charAt(0).toUpperCase() + key.slice(1),
    href: String(formData.get(`social_${key}`) ?? "").trim(),
    icon: key,
    order: i,
  }));

  const notificationEmail = String(formData.get("notification_email") ?? "").trim();

  await supabase
    .from("site_settings")
    .upsert(
      [
        { key: "community_stats", value: { items: stats }, updated_at: new Date().toISOString() },
        { key: "social_links", value: { items: socialItems }, updated_at: new Date().toISOString() },
        { key: "notification_email", value: { address: notificationEmail }, updated_at: new Date().toISOString() },
      ],
      { onConflict: "key" }
    );

  await logAdminAction({
    actorId: admin.userId,
    actorEmail: admin.email,
    action: "settings.updated",
    entityType: "site_settings",
    entityId: "global",
  });

  revalidateAll();
  return { success: "Settings saved." };
}
