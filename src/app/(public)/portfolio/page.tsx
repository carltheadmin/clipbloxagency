import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clapperboard, LayoutGrid, ShieldCheck, Sparkles } from "lucide-react";
import { SERVICES, COMMUNITY_STATS } from "@/lib/constants";
import { getPublishedProjects, getProjectBySlug } from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Badge, statusTone } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Our work, our network, our impact. Explore ClipBlox campaigns and creator-led marketing projects across TikTok, Instagram Reels, and YouTube Shorts.",
  alternates: { canonical: "/portfolio" },
};

// DB-driven content: render at request time so published projects stay current.
export const instant = false;

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();
  const featuredMedia = (
    await Promise.all(projects.slice(0, 3).map((p) => getProjectBySlug(p.slug)))
  )
    .flatMap((entry) => entry?.media ?? [])
    .slice(0, 6);

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Our Work. Our Network. Our Impact."
        description="ClipBlox approaches creator-led marketing differently: real creators, real communities, and short-form distribution built for how people actually discover brands. Here's a look at what we do and the campaigns we run."
      />

      {/* Official ClipBlox statistics */}
      <section className="noise border-b border-border bg-surface/50">
        <div className="container-page py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {COMMUNITY_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-brand/60 pl-6">
                <p className="stat-number text-[2.4rem] text-white">{stat.value}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-muted/80">
            Community figures and our 4.7/5 rating as listed on our official Whop page.
          </p>
        </div>
      </section>

      {/* Business overview */}
      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg">A creator-led marketing network, specialized in gaming and Roblox.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              ClipBlox connects brands with a network of creators, editors, and clippers who
              produce and distribute short-form content at scale. Our home is gaming — and our
              deepest expertise is in the Roblox ecosystem and the communities that drive it.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              For brands, that means authentic content with real reach. For creators, that means
              organized campaigns, fair opportunities, and a professional environment to grow in.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Clapperboard, title: "Short-form first", body: "TikTok, Instagram Reels, and YouTube Shorts — the formats where discovery happens." },
              { icon: LayoutGrid, title: "Network-powered", body: "High-volume content output through a real, active creator community." },
              { icon: ShieldCheck, title: "Managed campaigns", body: "Briefs, coordination, review, publishing, and updates — handled end to end." },
              { icon: Sparkles, title: "Gaming-native", body: "Specialized in gaming and Roblox marketing, where our network is strongest." },
            ].map((item) => (
              <div key={item.title} className="card p-6">
                <item.icon className="h-5 w-5 text-brand" />
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services showcase */}
      <section className="section border-y border-border bg-surface/60">
        <div className="container-page">
          <h2 className="heading-lg max-w-2xl">What we bring to every campaign.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services#${service.slug}`} className="card card-hover p-6">
                <h3 className="font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns and projects */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="heading-lg">Campaigns &amp; projects</h2>
              <p className="mt-4 max-w-2xl text-muted">
                Only verified, authorized work is shown here — no fabricated results, no invented
                clients.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.id} className="card card-hover group flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-surface via-card to-brand-dark/20">
                  {project.cover_image_url ? (
                    <Image
                      src={project.cover_image_url}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/brand/logo.png" alt="" className="h-16 w-16 rounded-[22%] opacity-90" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute left-4 top-4">
                    <Badge tone={statusTone(project.status)}>{project.status}</Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  {project.client ? (
                    <p className="text-xs font-medium uppercase tracking-wider text-brand">{project.client}</p>
                  ) : null}
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.platforms?.map((platform) => (
                      <Badge key={platform}>{platform}</Badge>
                    ))}
                  </div>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-white"
                  >
                    View project
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media showcase */}
      {featuredMedia.length > 0 ? (
        <section className="section pt-0">
          <div className="container-page">
            <h2 className="heading-md">Media showcase</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
              {featuredMedia.map((item) =>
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
          </div>
        </section>
      ) : null}

      {/* Why work with ClipBlox */}
      <section className="section border-y border-border bg-surface/60">
        <div className="container-page">
          <h2 className="heading-lg max-w-2xl">Why work with ClipBlox.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Genuine strengths",
                body: "A real creator network, gaming and Roblox specialization, and high-volume short-form output — not a reseller of the same influencer lists.",
              },
              {
                title: "A process built for brands",
                body: "Clear onboarding, defined scope, organized campaign management, and consistent updates from start to finish.",
              },
              {
                title: "Community-backed delivery",
                body: "Our campaigns are powered by an active community of editors and clippers who create and publish content every day.",
              },
            ].map((item) => (
              <div key={item.title} className="card p-7">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="section">
        <div className="container-page">
          <div className="card surface-glow relative overflow-hidden p-10 text-center md:p-16">
            <h2 className="heading-lg mx-auto max-w-2xl">Ready to Grow Your Brand?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Let&apos;s build your next campaign. Start with a business inquiry and we&apos;ll take
              it from there.
            </p>
            <div className="mt-10">
              <ButtonLink href="/inquire" size="lg">
                Start a Campaign
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
