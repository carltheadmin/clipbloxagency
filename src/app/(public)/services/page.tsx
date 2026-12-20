import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ClipboardList, Gamepad2, Megaphone, Share2, TrendingUp, Users } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { MANAGEMENT_FEE_RATE, MIN_CAMPAIGN_BUDGET, feeFor, formatUsd } from "@/lib/budget";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Short-form content distribution, creator marketing campaigns, gaming & Roblox marketing, a content creator network, campaign management, and brand promotion.",
  alternates: { canonical: "/services" },
};

const serviceIcons = [Share2, Megaphone, Gamepad2, Users, ClipboardList, TrendingUp];

const feeExamples = [1000, 2000, 5000];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Everything you need to turn content into growth."
        description="From strategy to distribution, ClipBlox runs creator-led marketing campaigns that put your brand in front of engaged audiences."
      />

      <section className="section">
        <div className="container-page space-y-8">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <Reveal key={service.slug} delay={index * 60}>
                <article id={service.slug} className="card card-hover group scroll-mt-28 overflow-hidden">
                  <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="icon-tile">
                          <Icon className="h-5 w-5" />
                        </span>
                        <p
                          aria-hidden
                          className="font-display text-[3.25rem] font-extrabold leading-none text-transparent transition-colors duration-300"
                          style={{ WebkitTextStroke: "1.5px rgba(215,25,32,0.4)" }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </p>
                      </div>
                      <h2 className="heading-md mt-5 text-white">{service.title}</h2>
                      <p className="mt-5 leading-relaxed text-muted">{service.description}</p>
                    </div>
                    <ul className="grid content-start gap-3">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-white transition-colors duration-200 group-hover:border-brand/20"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Transparent pricing — 25% management fee */}
      <section className="section pt-0">
        <div className="container-page">
          <div className="card stripe-panel surface-glow relative overflow-hidden p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-number">$</span>
                  Transparent pricing
                </p>
                <h2 className="heading-md mt-5 text-white">
                  A simple 25% management fee — separate from your creator campaign budget.
                </h2>
                <p className="mt-5 leading-relaxed text-muted">
                  Your full campaign budget goes to creators. ClipBlox charges a{" "}
                  <span className="text-white">25% management fee</span> on the campaign budget to
                  plan, coordinate, and manage the campaign end to end. The minimum campaign budget
                  is <span className="text-white">{formatUsd(MIN_CAMPAIGN_BUDGET)} USD</span>.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/inquire" variant="secondary">
                    Calculate your fee in the inquiry form
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-background/60 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Example calculations
                </p>
                <dl className="mt-4 space-y-3">
                  {feeExamples.map((amount) => (
                    <div
                      key={amount}
                      className="flex items-baseline justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-sm text-muted">
                        {formatUsd(amount)} campaign budget
                      </dt>
                      <dd className="font-mono text-sm font-semibold text-brand">
                        {formatUsd(feeFor(amount))} fee
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-muted/80">
                  Fee = {Math.round(MANAGEMENT_FEE_RATE * 100)}% of the campaign budget, billed
                  separately. Campaign budgets and fees are confirmed in your scope discussion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <div className="card surface-glow flex flex-col items-start gap-8 p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="heading-md">Not sure where to start?</h2>
              <p className="mt-3 max-w-xl text-muted">
                Tell us your goals through a business inquiry and we&apos;ll recommend the right
                service mix for your campaign.
              </p>
            </div>
            <ButtonLink href="/inquire" size="lg">
              Start a Campaign
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
