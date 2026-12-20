"use client";

import { useActionState } from "react";
import { saveProjectAction, type AdminState } from "../actions";
import { PROJECT_STATUSES } from "@/lib/constants";
import { FormRow, Input, Select, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export type ProjectValues = {
  id?: string;
  title?: string;
  client?: string;
  description?: string;
  objective?: string;
  platforms?: string;
  status?: string;
  is_published?: boolean;
  cover_image_url?: string;
};

export function ProjectForm({ values, submitLabel }: { values?: ProjectValues; submitLabel: string }) {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(saveProjectAction, {});

  return (
    <form action={formAction} className="space-y-5">
      {values?.id ? <input type="hidden" name="id" value={values.id} /> : null}

      <div className="grid gap-5 md:grid-cols-2">
        <FormRow label="Project title" htmlFor="title" error={state.fieldErrors?.title}>
          <Input id="title" name="title" required defaultValue={values?.title} />
        </FormRow>
        <FormRow label="Brand / client" htmlFor="client" hint="Optional" error={state.fieldErrors?.client}>
          <Input id="client" name="client" defaultValue={values?.client} />
        </FormRow>
      </div>

      <FormRow label="Description" htmlFor="description" error={state.fieldErrors?.description}>
        <Textarea id="description" name="description" required defaultValue={values?.description} />
      </FormRow>

      <FormRow label="Campaign objective" htmlFor="objective" hint="Optional">
        <Textarea id="objective" name="objective" defaultValue={values?.objective} className="min-h-24" />
      </FormRow>

      <div className="grid gap-5 md:grid-cols-2">
        <FormRow label="Platforms" htmlFor="platforms" hint="Comma-separated">
          <Input id="platforms" name="platforms" defaultValue={values?.platforms ?? "TikTok, Instagram, YouTube"} />
        </FormRow>
        <FormRow label="Status" htmlFor="status">
          <Select id="status" name="status" defaultValue={values?.status ?? "Active"}>
            {PROJECT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </FormRow>
      </div>

      <FormRow label="Cover image URL" htmlFor="cover_image_url" hint="Optional">
        <Input id="cover_image_url" name="cover_image_url" defaultValue={values?.cover_image_url} placeholder="https://…" />
      </FormRow>

      <label className="flex items-center gap-3 text-sm text-white">
        <input
          type="checkbox"
          name="is_published"
          defaultChecked={values?.is_published ?? false}
          className="h-4 w-4 rounded border-border accent-[#d71920]"
        />
        Published (visible on the public portfolio)
      </label>

      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">{state.error}</div>
      ) : null}
      {state.success ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {state.success}
        </div>
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
