import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { AdminSection } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  deleteProjectAction,
  moveProjectAction,
  toggleProjectPublishAction,
} from "../actions";
import { ProjectForm } from "./project-form";

export const metadata: Metadata = {
  title: "Admin — Portfolio",
  robots: { index: false, follow: false },
};

export default async function AdminPortfolioPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <AdminSection
      title="Portfolio"
      description="Manage the projects shown on the public /portfolio page. Only published projects are publicly visible."
    >
      <div className="space-y-4">
        {(projects ?? []).map((project, index) => (
          <div key={project.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-semibold text-white">{project.title}</h2>
                  <Badge tone={project.is_published ? "success" : "neutral"}>
                    {project.is_published ? "Published" : "Draft"}
                  </Badge>
                  <Badge>{project.status}</Badge>
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{project.description}</p>
                <p className="mt-2 text-xs text-muted">
                  {project.client ? `${project.client} · ` : ""}
                  {(project.platforms ?? []).join(", ") || "No platforms"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <Button type="submit" variant="secondary" size="sm" name="direction" value="up" disabled={index === 0}>
                    ↑
                  </Button>
                </form>
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <Button
                    type="submit"
                    variant="secondary"
                    size="sm"
                    name="direction"
                    value="down"
                    disabled={index === (projects?.length ?? 0) - 1}
                  >
                    ↓
                  </Button>
                </form>
                <form action={toggleProjectPublishAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <Button
                    type="submit"
                    variant={project.is_published ? "secondary" : "primary"}
                    size="sm"
                    name="publish"
                    value={project.is_published ? "false" : "true"}
                  >
                    {project.is_published ? "Unpublish" : "Publish"}
                  </Button>
                </form>
                <Link href={`/admin/portfolio/${project.id}`}>
                  <Button variant="secondary" size="sm">
                    Edit &amp; media
                  </Button>
                </Link>
                <form
                  action={deleteProjectAction}
                  onSubmit={(e) => {
                    if (!confirm("Delete this project permanently?")) e.preventDefault();
                  }}
                >
                  <input type="hidden" name="id" value={project.id} />
                  <input type="hidden" name="confirm" value="DELETE" />
                  <Button type="submit" variant="danger" size="sm">
                    Delete
                  </Button>
                </form>
              </div>
            </div>
          </div>
        ))}
        {(projects ?? []).length === 0 ? (
          <div className="card p-10 text-center text-muted">
            No projects yet. Add your first project below.
          </div>
        ) : null}
      </div>

      <div className="card mt-10 p-6">
        <h2 className="font-semibold text-white">Add a new project</h2>
        <div className="mt-5">
          <ProjectForm submitLabel="Create project" />
        </div>
      </div>
    </AdminSection>
  );
}
