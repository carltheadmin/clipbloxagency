import { z } from "zod";
import { INQUIRY_BUDGETS, INQUIRY_INDUSTRIES, INQUIRY_SERVICES } from "@/lib/constants";
import { MAX_CAMPAIGN_BUDGET, MIN_CAMPAIGN_BUDGET, formatUsd, parseBudgetAmount } from "@/lib/budget";
import { isStrongPassword } from "@/lib/utils";

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
    email: z.string().trim().email("Please enter a valid email address.").max(254),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .refine(isStrongPassword, "Password must include at least one letter and one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .refine(isStrongPassword, "Password must include at least one letter and one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Please enter your current password."),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .refine(isStrongPassword, "Password must include at least one letter and one number."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
});

export const inquirySchema = z
  .object({
    fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
    workEmail: z.string().trim().email("Please enter a valid work email address.").max(254),
    company: z.string().trim().min(2, "Please enter your company or brand name.").max(160),
    website: z
      .string()
      .trim()
      .max(300)
      .optional()
      .refine((v) => !v || v.length > 3, "Please enter a valid link."),
    industry: z.enum(INQUIRY_INDUSTRIES, {
      message: "Please select an industry.",
    }),
    service: z.enum(INQUIRY_SERVICES, {
      message: "Please select a requested service.",
    }),
    budget: z.enum(INQUIRY_BUDGETS, {
      message: "Please select a campaign budget.",
    }),
    customBudget: z.string().trim().max(60).optional(),
    goals: z.string().trim().min(10, "Please describe your campaign goals (at least 10 characters).").max(2000),
    message: z.string().trim().max(3000).optional(),
    /** Honeypot — must stay empty. */
    companyWebsite: z.string().max(0).optional(),
  })
  .superRefine((data, ctx) => {
    // Minimum campaign budget is $1,000 USD — enforced for custom amounts
    // (preset options are all at or above the minimum by construction).
    if (data.budget === "Custom amount") {
      const amount = parseBudgetAmount(data.customBudget);
      if (amount === null) {
        ctx.addIssue({
          code: "custom",
          path: ["customBudget"],
          message: "Please enter your custom budget amount in USD (e.g. 2000).",
        });
      } else if (amount < MIN_CAMPAIGN_BUDGET) {
        ctx.addIssue({
          code: "custom",
          path: ["customBudget"],
          message: `The minimum campaign budget is ${formatUsd(MIN_CAMPAIGN_BUDGET)} USD.`,
        });
      } else if (amount > MAX_CAMPAIGN_BUDGET) {
        ctx.addIssue({
          code: "custom",
          path: ["customBudget"],
          message: "Please contact us directly for very large campaign budgets.",
        });
      }
    }
  });

export const adminSetupSchema = z.object({
  token: z.string().min(10, "Invalid setup token."),
  fullName: z.string().trim().min(2, "Please enter the admin name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .refine(isStrongPassword, "Password must include at least one letter and one number."),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
