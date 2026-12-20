import "server-only";
import { createClient, isBackendConfigured } from "@/lib/supabase/server";
import { COMMUNITY_STATS, SEED_PROJECT, SOCIAL_LINKS } from "@/lib/constants";
import type { Project, ProjectMedia } from "@/lib/types";

function seedProject(): Project {
  return {
    id: "seed-nilo",
    title: SEED_PROJECT.title,
    slug: SEED_PROJECT.slug,
    client: SEED_PROJECT.client,
    description: SEED_PROJECT.description,
    objective: SEED_PROJECT.objective,
    platforms: [...SEED_PROJECT.platforms],
    status: SEED_PROJECT.status,
    is_published: true,
    sort_order: 0,
    cover_image_url: null,
    created_at: "2026-12-20T00:00:00.000Z",
    updated_at: "2026-12-20T00:00:00.000Z",
  };
}

export async function getPublishedProjects(): Promise<Project[]> {
  if (!isBackendConfigured()) return [seedProject()];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) return [seedProject()];
    return data as Project[];
  } catch {
    return [seedProject()];
  }
}

export async function getProjectBySlug(slug: string): Promise<{ project: Project; media: ProjectMedia[] } | null> {
  if (!isBackendConfigured()) {
    const seed = seedProject();
    return seed.slug === slug ? { project: seed, media: [] } : null;
  }
  try {
    const supabase = await createClient();
    const { data: project, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();
    if (error) throw error;
    if (!project) return null;

    const { data: media } = await supabase
      .from("project_media")
      .select("*")
      .eq("project_id", project.id)
      .order("sort_order", { ascending: true });

    return { project: project as Project, media: (media ?? []) as ProjectMedia[] };
  } catch {
    // Database unreachable (e.g. restricted preview sandbox) — degrade gracefully.
    const seed = seedProject();
    return seed.slug === slug ? { project: seed, media: [] } : null;
  }
}

export type SiteSettings = {
  communityStats: { value: string; label: string }[];
  socialLinks: typeof SOCIAL_LINKS;
  notificationEmail: string | null;
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const fallback: SiteSettings = {
    communityStats: COMMUNITY_STATS,
    socialLinks: SOCIAL_LINKS,
    notificationEmail: null,
  };
  if (!isBackendConfigured()) return fallback;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("key, value");
    if (!data || data.length === 0) return fallback;

    const map = new Map(data.map((row) => [row.key, row.value as Record<string, unknown>]));
    const stats = map.get("community_stats");
    const socials = map.get("social_links");
    return {
      communityStats:
        stats && Array.isArray(stats.items) ? (stats.items as SiteSettings["communityStats"]) : fallback.communityStats,
      socialLinks: socials && Array.isArray(socials.items)
        ? (socials.items as SiteSettings["socialLinks"])
        : fallback.socialLinks,
      notificationEmail: typeof map.get("notification_email")?.address === "string"
        ? (map.get("notification_email")!.address as string)
        : null,
    };
  } catch {
    return fallback;
  }
}
