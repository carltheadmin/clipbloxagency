import Link from "next/link";
import {
  ArrowRight,
  Megaphone,
  Share2,
  Gamepad2,
  Users,
  ClipboardList,
  TrendingUp,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { COMMUNITY_STATS, PROCESS_STEPS, SERVICES, SOCIAL_LINKS } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const serviceIcons = [Share2, Megaphone, Gamepad2, Users, ClipboardList, TrendingUp];

export function Hero() {
  return (
    <section className="surface-glow relative overflow-hidden border-b border-border">
      <div className="container-page grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <p className="eyebrow">Creator-Led Marketing Agency</p>
          <h1 className="heading-xl mt-6">
            Turn Content Into <span className="gradient-text">Growth.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            ClipBlox connects brands with a network of creators to produce and distribute
            short-form content that helps businesses expand their reach.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href="/inquire" size="lg">
              Start a Campaign
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" size="lg">
              Explore Our Portfolio
            </ButtonLink>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {COMMUNITY_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="order-2 text-xs text-muted">{stat.label}</dt>
                <dd className="order-1 text-2xl font-bold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-none">
          <div className="card relative overflow-hidden p-8 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo.png" alt="ClipBlox" className="h-12 w-12 rounded-[22%]" />
                <div>
                  <p className="font-semibold text-white">ClipBlox Network</p>
                  <p className="text-xs text-muted">Short-form distribution</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                <Sparkles className="h-3.5 w-3.5" /> Active
              </span>
            </div>

            <div className="mt-8 space-y-3">
              {[
                { platform: "TikTok", bar: "w-[92%]" },
                { platform: "Instagram Reels", bar: "w-[80%]" },
                { platform: "YouTube Shorts", bar: "w-[86%]" },
              ].map((row) => (
                <div key={row.platform}>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{row.platform}</span>
                    <span>Distribution</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-white/[0.06]">
                    <div className={cn("h-2 rounded-full bg-gradient-to-r from-brand to-brand-dark", row.bar)} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs text-muted">Creators & clippers</p>
                <p className="mt-1 text-lg font-semibold text-white">High-volume output</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs text-muted">Campaign workflow</p>
                <p className="mt-1 text-lg font-semibold text-white">Fully managed</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-6 -bottom-6 -z-10 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const highlights = [
    {
      title: "Brands meet creators",
      body: "We connect brands with a vetted network of creators, editors, and clippers who produce authentic short-form content at scale.",
    },
    {
      title: "Gaming & Roblox focus",
      body: "We specialize in gaming and Roblox content marketing — an ecosystem we know, with a community that lives and breathes it.",
    },
    {
      title: "Short-form expertise",
      body: "TikTok, Instagram Reels, and YouTube Shorts are where attention lives. We build content designed to perform there.",
    },
    {
      title: "Managed end to end",
      body: "From inquiry to campaign wrap-up, ClipBlox handles coordination, distribution, and updates so you can focus on your brand.",
    },
  ];

  return (
    <section className="section">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="eyebrow">About ClipBlox</p>
          <h2 className="heading-lg mt-6">
            A creator-led marketing network built for the short-form era.
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-muted">
            ClipBlox is a creator-led marketing and short-form content distribution agency. We
            connect brands with creators and clippers who produce and distribute promotional
            content across TikTok, Instagram Reels, and YouTube Shorts.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            With a deep focus on gaming and Roblox content, we help businesses reach engaged
            audiences through the content formats and communities that shape culture — and we run
            the campaigns that make it happen.
          </p>
          <div className="mt-9">
            <ButtonLink href="/about" variant="secondary">
              Learn more about us
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item) => (
            <div key={item.title} className="card card-hover p-6">
              <CheckCircle2 className="h-5 w-5 text-brand" />
              <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section border-y border-border bg-surface/60">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="heading-lg mt-6">Services that move brands forward.</h2>
          </div>
          <ButtonLink href="/services" variant="secondary">
            View all services
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="card card-hover group flex flex-col p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="heading-lg mt-6">From inquiry to campaign, in six clear steps.</h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.step} className="card card-hover relative p-7">
              <span className="text-sm font-bold text-brand">{step.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ButtonLink href="/how-it-works" variant="secondary">
            See the full process
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function CommunitySection() {
  return (
    <section className="section border-y border-border bg-surface/60">
      <div className="container-page">
        <div className="card surface-glow relative overflow-hidden p-8 md:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">The ClipBlox community</p>
              <h2 className="heading-lg mt-6">Powered by a real creator community.</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Behind every campaign is the ClipBlox community — a growing network of editors and
                clippers who create, post, and earn every day. Brands tap directly into that
                energy; creators gain real experience, paid opportunities, and a professional
                environment focused on growth.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <ButtonLink href={SOCIAL_LINKS[0].href} target="_blank" rel="noopener noreferrer">
                  Join on Whop
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={SOCIAL_LINKS[1].href} variant="secondary" target="_blank" rel="noopener noreferrer">
                  Join our Discord
                </ButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {COMMUNITY_STATS.map((stat) => (
                <div key={stat.label} className="flex items-center gap-5 rounded-2xl border border-border bg-background/60 p-6">
                  <p className="min-w-[88px] text-3xl font-bold text-brand">{stat.value}</p>
                  <p className="text-sm leading-snug text-muted">{stat.label}</p>
                </div>
              ))}
              <p className="px-1 text-xs text-muted/80">
                Community figures as listed on our official Whop page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand-dark/25 via-card to-card p-10 text-center md:p-16">
          <div className="absolute inset-0 surface-glow" />
          <div className="relative">
            <h2 className="heading-lg mx-auto max-w-2xl">Ready to grow your brand with short-form content?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Tell us about your brand and goals. We&apos;ll review your requirements and build a
              campaign that puts your content in front of the right audiences.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/inquire" size="lg">
                Work With Us
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Contact
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
