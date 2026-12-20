"use server";

import { createSystemClient, isBackendConfigured } from "@/lib/supabase/server";
import { inquirySchema } from "@/lib/validation";
import { describeBudget, formatUsd, parseBudgetAmount } from "@/lib/budget";
import { buildInquiryId } from "@/lib/utils";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendInquiryAdminNotification, sendInquiryConfirmation } from "@/lib/email";

export type InquiryState = {
  error?: string;
  success?: string;
  inquiryId?: string;
  emailNote?: string;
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

export async function submitInquiryAction(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  if (!isBackendConfigured()) {
    return {
      error:
        "The inquiry system is not connected to the database yet. Please email clipbloxnation@gmail.com directly.",
    };
  }

  // Honeypot — silently drop obvious spam.
  const honeypot = String(formData.get("companyWebsite") ?? "");
  if (honeypot) {
    return {
      success: "Thank you! Your inquiry has been received.",
      inquiryId: "—",
      emailNote: "",
    };
  }

  const parsed = inquirySchema.safeParse({
    fullName: formData.get("fullName"),
    workEmail: formData.get("workEmail"),
    company: formData.get("company"),
    website: formData.get("website") || undefined,
    industry: formData.get("industry"),
    service: formData.get("service"),
    budget: formData.get("budget"),
    customBudget: formData.get("customBudget") || undefined,
    goals: formData.get("goals"),
    message: formData.get("message") || undefined,
    companyWebsite: formData.get("companyWebsite") || undefined,
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrors(parsed.error) };
  }

  const email = parsed.data.workEmail.toLowerCase();
  const limit = await checkRateLimit(`inquiry:${email}`, 5, 3600);
  if (!limit.allowed) {
    return { error: "Too many inquiries from this email. Please try again later." };
  }

  // Normalize the custom budget to a clean USD amount (min $1,000 is enforced
  // by the schema above and again inside the submit_inquiry database function).
  const customAmount =
    parsed.data.budget === "Custom amount" ? parseBudgetAmount(parsed.data.customBudget) : null;
  const customBudgetText = customAmount !== null ? formatUsd(customAmount) : null;

  const system = createSystemClient();

  // Validated insert with human-readable ID, executed inside Postgres.
  const { data: inquiryId, error } = await system.rpc("submit_inquiry", {
    p_full_name: parsed.data.fullName,
    p_work_email: email,
    p_company: parsed.data.company,
    p_website: parsed.data.website ?? null,
    p_industry: parsed.data.industry,
    p_service: parsed.data.service,
    p_budget: parsed.data.budget,
    p_custom_budget: customBudgetText,
    p_goals: parsed.data.goals,
    p_message: parsed.data.message ?? null,
  });

  // Never claim success if the database write failed.
  if (error || !inquiryId) {
    console.error("[inquiry] database insert failed:", error);
    return {
      error:
        "We couldn't save your inquiry right now. Please try again in a moment or email clipbloxnation@gmail.com.",
    };
  }

  // Email delivery is best-effort and reported honestly.
  const budgetText = describeBudget(parsed.data.budget, customBudgetText);

  const customerEmail = await sendInquiryConfirmation({
    to: email,
    name: parsed.data.fullName,
    inquiryId: inquiryId as string,
    service: parsed.data.service,
  });
  await sendInquiryAdminNotification({
    inquiryId: inquiryId as string,
    name: parsed.data.fullName,
    email,
    company: parsed.data.company,
    service: parsed.data.service,
    budget: budgetText,
  });

  await system.rpc("mark_inquiry_email", {
    p_inquiry_id: inquiryId as string,
    p_sent: customerEmail.sent,
  });

  return {
    success: "Thank you! Your business inquiry has been received.",
    inquiryId: inquiryId as string,
    emailNote: customerEmail.sent
      ? "A confirmation email is on its way to your inbox."
      : "Email delivery is being configured — your inquiry is saved and our team has been notified through the admin panel.",
  };
}
