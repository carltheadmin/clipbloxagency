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
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const serviceIcons = [Share2, Megaphone, Gamepad2, Users, ClipboardList, TrendingUp];

/* ───────────────────────────── hero ───────────────────────────── */

export function Hero() {
  return (
    <section className="noise surface-glow relative overflow-hidden border-b border-border">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div className="container-page relative grid items-center gap-16 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
        <div className="animate-fade-up">
          <p className="eyebrow">Creator-Led Marketing Agency</p>
          <h1 className="heading-xl mt-7 text-white">
            Turn Content
            <br />
            <span className="outline-text">Into</span>{" "}
            <span className="gradient-text">Growth.</span>
          </h1>
          <p className="lead mt-8 max-w-xl">
            ClipBlox connects brands with a network of creators to produce and distribute
            short-form content that helps businesses expand their reach.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/inquire" size="lg">
              Start a Campaign
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary" size="lg">
              Explore Our Portfolio
            </ButtonLink>
          </div>
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {COMMUNITY_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="stat-number text-[1.75rem] text-white">{stat.value}</dd>
                <dt className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* campaign panel */}
        <div className="tilt-wrap relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="tilt-card card shadow-card relative overflow-hidden p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo.png" alt="ClipBlox" className="h-12 w-12 rounded-[22%]" />
                <div>
                  <p className="display-4 text-white">ClipBlox Network</p>
                  <p className="mt-0.5 text-xs text-muted">Short-form distribution</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
                <Sparkles className="h-3.5 w-3.5" /> Active
              </span>
            </div>

            <div className="mt-8 space-y-3.5">
              {[
                { platform: "TikTok", bar: "w-[92%]" },
                { platform: "Instagram Reels", bar: "w-[80%]" },
                { platform: "YouTube Shorts", bar: "w-[86%]" },
              ].map((row) => (
                <div key={row.platform}>
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                    <span>{row.platform}</span>
                    <span className="text-[#5c5c66]">Distribution</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-white/[0.06]">
                    <div className={cn("h-2 rounded-full bg-gradient-to-r from-brand to-brand-dark", row.bar)} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Creators &amp; clippers
                </p>
                <p className="mt-1.5 text-[15px] font-semibold text-white">High-volume output</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Campaign workflow
                </p>
                <p className="mt-1.5 text-[15px] font-semibold text-white">Fully managed</p>
              </div>
            </div>
          </div>

          {/* floating mini stat */}
          <div className="tilt-card-2 card absolute -bottom-7 -left-4 hidden px-5 py-3.5 sm:block lg:-left-10">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted">
              Clipper payouts
            </p>
            <p className="stat-number mt-1 text-xl text-brand">Daily</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── marquee ─────────────────────────── */

const TICKER = [
  "2,700+ Community Members",
  "4.7/5 Rating on Whop",
  "Daily Clipper Payouts",
  "TikTok · Instagram Reels · YouTube Shorts",
  "Gaming & Roblox Focus",
  "Fully Managed Campaigns",
];

export function TickerBand() {
  const row = (
    <div className="flex shrink-0 items-center">
      {TICKER.map((t) => (
        <span key={t} className="marquee-item">
          {t}
          <span className="marquee-dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee py-4" aria-hidden>
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ───────────────────────────── about ──────────────────────────── */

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
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-number">01</span>
            About ClipBlox
          </p>
          <h2 className="heading-lg mt-6 text-white">
            A creator-led marketing network built for the short-form era.
          </h2>
          <p className="lead mt-7">
            ClipBlox is a creator-led marketing and short-form content distribution agency. We
            connect brands with creators and clippers who produce and distribute promotional
            content across TikTok, Instagram Reels, and YouTube Shorts.
          </p>
          <p className="lead mt-5">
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
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 90} className="h-full">
              <div className="card card-hover flex h-full flex-col p-6">
                <span className="icon-tile">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h3 className="display-4 mt-4 text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── services ────────────────────────── */

export function ServicesSection() {
  return (
    <section className="section noise border-y border-border bg-surface/60">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <span className="eyebrow-number">02</span>
              What we do
            </p>
            <h2 className="heading-lg mt-6 text-white">Services that move brands forward.</h2>
          </Reveal>
          <Reveal delay={120}>
            <ButtonLink href="/services" variant="secondary">
              View all services
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <Reveal
                key={service.slug}
                delay={index * 80}
                className={cn("h-full", index === 0 && "sm:col-span-2")}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className={cn(
                    "card card-hover group flex h-full flex-col p-7",
                    index === 0 && "sm:flex-row sm:gap-8",
                  )}
                >
                  <div>
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <h3 className="display-4 mt-5 text-white sm:mt-0">{service.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── process ────────────────────────── */

export function ProcessSection() {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            <span className="eyebrow-number">03</span>
            How it works
          </p>
          <h2 className="heading-lg mt-6 text-white">
            From inquiry to campaign, in six clear steps.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.step} delay={i * 70} className="h-full">
              <div className="card card-hover relative h-full overflow-hidden p-7">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-5 font-display text-[5.5rem] font-extrabold leading-none text-transparent"
                  style={{ WebkitTextStroke: "1.5px rgba(215,25,32,0.28)" }}
                >
                  {step.step}
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand">
                  Step {step.step}
                </p>
                <h3 className="display-4 mt-3 text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12">
          <ButtonLink href="/how-it-works" variant="secondary">
            See the full process
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────── community ───────────────────────── */

export function CommunitySection() {
  return (
    <section className="section border-y border-border bg-surface/60">
      <div className="container-page">
        <div className="card stripe-panel surface-glow relative overflow-hidden p-8 md:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-number">04</span>
                The ClipBlox community
              </p>
              <h2 className="heading-lg mt-6 text-white">Powered by a real creator community.</h2>
              <p className="lead mt-6">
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
                <ButtonLink
                  href={SOCIAL_LINKS[1].href}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join our Discord
                </ButtonLink>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {COMMUNITY_STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 100}>
                  <div className="flex items-center gap-5 rounded-2xl border border-border bg-background/60 p-6">
                    <p className="stat-number min-w-[92px] text-[2rem] text-brand">{stat.value}</p>
                    <p className="text-sm leading-snug text-muted">{stat.label}</p>
                  </div>
                </Reveal>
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

/* ────────────────────────────── cta ───────────────────────────── */

export function CtaSection() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="stripe-panel relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand-dark/25 via-card to-card p-10 text-center md:p-16">
          <div aria-hidden className="surface-glow absolute inset-0" />
          <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative">
            <Reveal>
              <p className="eyebrow justify-center">Ready when you are</p>
              <h2 className="heading-lg mx-auto mt-6 max-w-2xl text-white">
                Ready to grow your brand with short-form content?
              </h2>
              <p className="lead mx-auto mt-6 max-w-xl">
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
              <p className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
                Campaign budgets from $1,000 USD · 25% management fee, separate from creator budget
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
