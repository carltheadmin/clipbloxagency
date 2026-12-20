import type { Metadata } from "next";
import { ArrowRight, Target, Users2, Gamepad2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "ClipBlox is a creator-led marketing and short-form content distribution agency specializing in gaming and Roblox content marketing.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Results through content",
    body: "We believe short-form content is one of the most effective ways for brands to grow. Our work is built to reach real audiences where they already spend their time.",
  },
  {
    icon: Users2,
    title: "Creators at the center",
    body: "ClipBlox exists because of its community. We create fair, organized opportunities for editors and clippers while giving brands authentic content.",
  },
  {
    icon: Gamepad2,
    title: "Specialists, not generalists",
    body: "Our focus on gaming and Roblox content means we understand the culture, the platforms, and the formats that perform in these spaces.",
  },
  {
    icon: ShieldCheck,
    title: "Professional and transparent",
    body: "Clear communication, organized campaign management, and honest reporting — for the brands we work with and the community we build with.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About ClipBlox"
        title="The creator-led marketing network for gaming and beyond."
        description="ClipBlox connects brands with creators and clippers to produce and distribute short-form promotional content across TikTok, Instagram Reels, and YouTube Shorts."
      />

      <section className="section">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="heading-md">What ClipBlox is</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              ClipBlox is a creator-led marketing and short-form content distribution business
              operating in the advertising, creator marketing, and gaming marketing space. We help
              brands expand their reach by turning content into growth.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Through our creator and clipper network, we produce and distribute high-volume,
              authentic short-form content — the kind that feels native to TikTok, Instagram Reels,
              and YouTube Shorts while carrying a clear brand message.
            </p>
          </div>
          <div>
            <h2 className="heading-md">What we do</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              We connect brands with creators. Brands submit a business inquiry, we shape the
              campaign scope, and our network gets to work: producing, publishing, and managing
              short-form content across the platforms that matter.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Our specialization is gaming and Roblox content marketing — a fast-moving ecosystem
              where creator culture, community, and content formats converge. It&apos;s where our
              network is strongest and where we deliver the most value.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-y border-border bg-surface/60">
        <div className="container-page">
          <h2 className="heading-lg max-w-2xl">Why short-form content distribution matters.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Attention lives in short-form",
                body: "Audiences discover brands through the feeds they scroll every day. Short-form content puts your message inside that flow instead of interrupting it.",
              },
              {
                title: "Creators carry trust",
                body: "Content from real creators and clippers outperforms traditional advertising because it speaks the language of the platform and its community.",
              },
              {
                title: "Distribution is the multiplier",
                body: "Great content needs reach. A coordinated network publishing across TikTok, Instagram, and YouTube turns individual clips into compounding visibility.",
              },
            ].map((item) => (
              <div key={item.title} className="card p-7">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <h2 className="heading-lg max-w-2xl">What we stand for.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="card card-hover p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <div className="card surface-glow flex flex-col items-start gap-8 p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="heading-md">Want to work with ClipBlox?</h2>
              <p className="mt-3 max-w-xl text-muted">
                Start with a business inquiry. We&apos;ll review your requirements and discuss how
                our creator network can help your brand grow.
              </p>
            </div>
            <ButtonLink href="/inquire" size="lg">
              Work With Us
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
