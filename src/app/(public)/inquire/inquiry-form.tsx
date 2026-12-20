"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitInquiryAction, type InquiryState } from "./actions";
import { INQUIRY_BUDGETS, INQUIRY_INDUSTRIES, INQUIRY_SERVICES } from "@/lib/constants";
import { FormRow, Input, Select, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

const selectClasses =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-white transition-colors duration-200 focus:border-brand/70 focus:outline-none";

export function InquiryForm() {
  const [state, formAction, pending] = useActionState<InquiryState, FormData>(submitInquiryAction, {});
  const [budget, setBudget] = useState<string>(INQUIRY_BUDGETS[0]);

  if (state.success) {
    return (
      <div className="card p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 className="mt-6 text-2xl font-bold text-white">Inquiry received</h2>
        <p className="mt-3 text-muted">{state.success}</p>
        {state.inquiryId && state.inquiryId !== "—" ? (
          <p className="mt-6 inline-block rounded-xl border border-brand/40 bg-brand/10 px-5 py-2.5 font-mono text-lg font-semibold text-brand">
            Reference: {state.inquiryId}
          </p>
        ) : null}
        {state.emailNote ? <p className="mt-4 text-sm text-muted">{state.emailNote}</p> : null}
        <p className="mt-6 text-sm text-muted">
          Keep your reference handy. Our team will review your requirements and get back to you
          shortly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/portfolio" className="text-sm font-medium text-brand hover:underline">
            Explore our portfolio
          </Link>
          <Link href="/" className="text-sm font-medium text-muted hover:text-white">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="card space-y-6 p-8 md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <FormRow label="Full name" htmlFor="fullName" error={state.fieldErrors?.fullName}>
          <Input id="fullName" name="fullName" required autoComplete="name" placeholder="Your full name" />
        </FormRow>
        <FormRow label="Work email" htmlFor="workEmail" error={state.fieldErrors?.workEmail}>
          <Input id="workEmail" name="workEmail" type="email" required autoComplete="email" placeholder="you@company.com" />
        </FormRow>
        <FormRow label="Company or brand" htmlFor="company" error={state.fieldErrors?.company}>
          <Input id="company" name="company" required autoComplete="organization" placeholder="Company name" />
        </FormRow>
        <FormRow
          label="Website or social media link"
          htmlFor="website"
          hint="Optional"
          error={state.fieldErrors?.website}
        >
          <Input id="website" name="website" type="url" placeholder="https://" />
        </FormRow>
        <FormRow label="Industry" htmlFor="industry" error={state.fieldErrors?.industry}>
          <Select id="industry" name="industry" required defaultValue="">
            <option value="" disabled>
              Select an industry
            </option>
            {INQUIRY_INDUSTRIES.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </Select>
        </FormRow>
        <FormRow label="Requested service" htmlFor="service" error={state.fieldErrors?.service}>
          <Select id="service" name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {INQUIRY_SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </Select>
        </FormRow>
        <FormRow label="Estimated campaign budget" htmlFor="budget" error={state.fieldErrors?.budget}>
          <Select
            id="budget"
            name="budget"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={selectClasses}
          >
            {INQUIRY_BUDGETS.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </Select>
        </FormRow>
        {budget === "Custom amount" ? (
          <FormRow label="Custom budget amount" htmlFor="customBudget" error={state.fieldErrors?.customBudget}>
            <Input id="customBudget" name="customBudget" placeholder="e.g. $2,000" />
          </FormRow>
        ) : null}
      </div>

      <FormRow label="Campaign goals" htmlFor="goals" error={state.fieldErrors?.goals}>
        <Textarea
          id="goals"
          name="goals"
          required
          placeholder="What do you want to achieve with this campaign?"
          className="min-h-36"
        />
      </FormRow>

      <FormRow label="Additional information" htmlFor="message" hint="Optional" error={state.fieldErrors?.message}>
        <Textarea id="message" name="message" placeholder="Anything else we should know — timelines, references, links…" />
      </FormRow>

      {/* Honeypot spam trap — hidden from real users */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input id="companyWebsite" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {state.error}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="underline hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Submitting…" : "Submit Inquiry"}
        </Button>
      </div>
    </form>
  );
}
