import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data";
import { ButtonLink } from "@/components/ui/button";
import { Badge, statusTone } from "@/components/ui/badge";

// DB-driven content: render at request time so published projects stay current.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getProjectBySlug(slug);
  if (!entry) return { title: "Project not found" };
  return {
    title: entry.project.title,
    description: entry.project.description.slice(0, 155),
    alternates: { canonical: `/portfolio/${entry.project.slug}` },
    openGraph: {
      title: entry.project.title,
      description: entry.project.description.slice(0, 155),
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await getProjectBySlug(slug);
  if (!entry) notFound();

  const { project, media } = entry;
  const more = (await getPublishedProjects()).filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <>
      <section className="surface-glow border-b border-border">
        <div className="container-page py-16 lg:py-20">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge tone={statusTone(project.status)}>{project.status}</Badge>
            {project.platforms?.map((platform) => (
              <Badge key={platform}>{platform}</Badge>
            ))}
          </div>
          {project.client ? (
            <p className="mt-6 text-sm font-medium uppercase tracking-wider text-brand">{project.client}</p>
          ) : null}
          <h1 className="heading-lg mt-3 max-w-3xl">{project.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.5fr,1fr]">
          <div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-card to-brand-dark/20">
              {project.cover_image_url ? (
                <Image
                  src={project.cover_image_url}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/logo.png" alt="" className="h-20 w-20 rounded-[22%]" />
                </div>
              )}
            </div>

            <h2 className="heading-md mt-10">Overview</h2>
            <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

            {project.objective ? (
              <>
                <h2 className="heading-md mt-10">Campaign objective</h2>
                <p className="mt-5 leading-relaxed text-muted">{project.objective}</p>
              </>
            ) : null}

            {media.length > 0 ? (
              <>
                <h2 className="heading-md mt-10">Content &amp; media</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {media.map((item) =>
                    item.type === "video" ? (
                      <div key={item.id} className="card overflow-hidden">
                        <video src={item.url} controls preload="metadata" className="aspect-video w-full bg-black" />
                      </div>
                    ) : (
                      <div key={item.id} className="card overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.url} alt={item.title ?? "Campaign media"} className="aspect-video w-full object-cover" loading="lazy" />
                      </div>
                    )
                  )}
                </div>
              </>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="font-semibold text-white">Project details</h2>
              <dl className="mt-5 space-y-4 text-sm">
                {project.client ? (
                  <div>
                    <dt className="text-muted">Brand / Client</dt>
                    <dd className="mt-1 text-white">{project.client}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-muted">Platforms</dt>
                  <dd className="mt-1 text-white">{project.platforms?.join(", ") || "—"}</dd>
                </div>
                <div>
                  <dt className="text-muted">Status</dt>
                  <dd className="mt-1 text-white">{project.status}</dd>
                </div>
              </dl>
            </div>
            <div className="card surface-glow p-7">
              <h2 className="font-semibold text-white">Want results like these?</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Start a campaign with ClipBlox and put our creator network to work for your brand.
              </p>
              <ButtonLink href="/inquire" className="mt-5 w-full">
                Start a Campaign
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 ? (
        <section className="section pt-0">
          <div className="container-page">
            <h2 className="heading-md">More projects</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <Link key={p.id} href={`/portfolio/${p.slug}`} className="card card-hover p-7">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
