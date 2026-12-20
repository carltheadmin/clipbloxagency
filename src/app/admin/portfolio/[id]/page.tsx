import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { Badge } from "@/components/ui/badge";
import { ProjectForm } from "../project-form";
import { MediaUploader, MediaDeleteButton } from "../media-manager";

export const metadata: Metadata = {
  title: "Admin — Edit Project",
  robots: { index: false, follow: false },
};

export default async function AdminProjectEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const supabase = await createClient();
  const { id } = await params;

  const { data: project } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (!project) notFound();

  const { data: media } = await supabase
    .from("project_media")
    .select("*")
    .eq("project_id", id)
    .order("sort_order", { ascending: true });

  const storagePath = (url: string) => {
    const marker = "/portfolio-media/";
    const idx = url.indexOf(marker);
    return idx >= 0 ? decodeURIComponent(url.slice(idx + marker.length).split("?")[0]) : "";
  };

  return (
    <div>
      <Link
        href="/admin/portfolio"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        All projects
      </Link>

      <h1 className="mt-5 text-2xl font-display font-extrabold tracking-tight text-white">{project.title}</h1>
      <div className="mt-2 flex items-center gap-2">
        <Badge tone={project.is_published ? "success" : "neutral"}>
          {project.is_published ? "Published" : "Draft"}
        </Badge>
        <Badge>{project.status}</Badge>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-semibold text-white">Project details</h2>
          <div className="mt-5">
            <ProjectForm
              submitLabel="Save changes"
              values={{
                id: project.id,
                title: project.title,
                client: project.client ?? "",
                description: project.description,
                objective: project.objective ?? "",
                platforms: (project.platforms ?? []).join(", "),
                status: project.status,
                is_published: project.is_published,
                cover_image_url: project.cover_image_url ?? "",
              }}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-white">Media</h2>
            <p className="mt-1 text-sm text-muted">
              Images and videos appear in the project&apos;s media showcase on the public site.
            </p>
            <div className="mt-4 space-y-3">
              {(media ?? []).map((item) => (
                <div key={item.id} className="card flex items-center gap-4 p-4">
                  {item.type === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.url} alt={item.title ?? ""} className="h-16 w-24 rounded-lg object-cover" />
                  ) : (
                    <video src={item.url} className="h-16 w-24 rounded-lg bg-black object-cover" preload="metadata" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-white">{item.title || item.type}</p>
                    <p className="truncate text-xs text-muted">{item.url.split("/").pop()}</p>
                  </div>
                  <MediaDeleteButton mediaId={item.id} path={storagePath(item.url)} />
                </div>
              ))}
              {(media ?? []).length === 0 ? (
                <div className="card p-6 text-center text-sm text-muted">No media uploaded yet.</div>
              ) : null}
            </div>
          </div>

          <MediaUploader projectId={project.id} />
        </div>
      </div>
    </div>
  );
}
