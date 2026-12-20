"use client";

import { useActionState } from "react";
import { deleteProjectMediaAction, uploadProjectMediaAction, type AdminState } from "../actions";
import { Input, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function MediaUploader({ projectId }: { projectId: string }) {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(uploadProjectMediaAction, {});

  return (
    <form action={formAction} className="card space-y-4 p-5">
      <input type="hidden" name="project_id" value={projectId} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className="mb-2 block text-sm font-medium text-white">
            Media type
          </label>
          <Select id="type" name="type" defaultValue="image">
            <option value="image">Image</option>
            <option value="video">Video</option>
          </Select>
        </div>
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-white">
            Caption
          </label>
          <Input id="title" name="title" placeholder="Optional" />
        </div>
      </div>
      <div>
        <label htmlFor="file" className="mb-2 block text-sm font-medium text-white">
          File (max 50 MB)
        </label>
        <input
          id="file"
          name="file"
          type="file"
          accept="image/*,video/*"
          required
          className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-white file:mr-4 file:rounded-lg file:border-0 file:bg-brand/20 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
        />
      </div>

      {state.error ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">{state.error}</div>
      ) : null}
      {state.success ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {state.success}
        </div>
      ) : null}

      <Button type="submit" variant="secondary" disabled={pending}>
        {pending ? "Uploading…" : "Upload media"}
      </Button>
    </form>
  );
}

export function MediaDeleteButton({ mediaId, path }: { mediaId: string; path: string }) {
  return (
    <form action={deleteProjectMediaAction}>
      <input type="hidden" name="mediaId" value={mediaId} />
      <input type="hidden" name="path" value={path} />
      <Button type="submit" variant="danger" size="sm">
        Delete
      </Button>
    </form>
  );
}
