"use server";

import { redirect } from "next/navigation";
import { createClient, createSystemClient, isBackendConfigured } from "@/lib/supabase/server";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/lib/validation";
import { getSiteUrl } from "@/lib/utils";
import { checkRateLimit } from "@/lib/rate-limit";

export type AuthState = {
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

function backendUnavailable(): never {
  throw new Error(
    "Authentication is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY."
  );
}

export async function signupAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isBackendConfigured()) backendUnavailable();

  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const email = parsed.data.email.toLowerCase();
  const limit = await checkRateLimit(`signup:${email}`, 5, 3600);
  if (!limit.allowed) {
    return { error: "Too many sign-up attempts. Please try again later." };
  }

  // Prevent duplicate registrations (including pending, unverified ones).
  const system = createSystemClient();
  const { data: exists } = await system.rpc("email_exists", { p_email: email });
  if (exists) {
    return { fieldErrors: { email: "An account with this email already exists. Try logging in." } };
  }

  const supabase = await createClient();
  const siteUrl = getSiteUrl();
  const { data, error } = await supabase.auth.signUp({
    email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${siteUrl}/auth/callback?next=/dashboard`,
    },
  });

  if (error) {
    return { error: error.message || "Could not create the account. Please try again." };
  }
  if (!data.user) {
    return { error: "Could not create the account. Please try again." };
  }

  redirect("/verify-email");
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isBackendConfigured()) backendUnavailable();

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const email = parsed.data.email.toLowerCase();
  const limit = await checkRateLimit(`login:${email}`, 10, 900);
  if (!limit.allowed) {
    return { error: "Too many login attempts. Please wait a few minutes and try again." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: parsed.data.password,
  });
  if (error) {
    return { error: "Invalid email or password." };
  }

  const next = typeof formData.get("next") === "string" ? (formData.get("next") as string) : "";
  redirect(next && next.startsWith("/") ? next : "/dashboard");
}

export async function logoutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function forgotPasswordAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isBackendConfigured()) backendUnavailable();

  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const email = parsed.data.email.toLowerCase();
  const limit = await checkRateLimit(`reset:${email}`, 5, 3600);
  if (!limit.allowed) {
    return { error: "Too many reset requests. Please try again later." };
  }

  const supabase = await createClient();
  const siteUrl = getSiteUrl();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/reset-password`,
  });

  // Generic message — no account enumeration.
  return {
    success: "If an account exists for that email, a password reset link has been sent.",
  };
}

export async function resetPasswordAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isBackendConfigured()) backendUnavailable();

  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    return { error: error.message || "Could not update the password. Please request a new reset link." };
  }
  redirect("/login");
}

export async function resendVerificationAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  if (!isBackendConfigured()) backendUnavailable();

  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  if (!email) return { error: "Please provide the email address you signed up with." };

  const limit = await checkRateLimit(`verify:${email}`, 5, 3600);
  if (!limit.allowed) return { error: "Too many requests. Please try again later." };

  const supabase = await createClient();
  const siteUrl = getSiteUrl();
  await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${siteUrl}/auth/callback?next=/dashboard` },
  });
  return { success: "If that email has an unverified account, a new verification link has been sent." };
}
