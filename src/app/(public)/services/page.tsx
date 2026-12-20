import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Short-form content distribution, creator marketing campaigns, gaming & Roblox marketing, a content creator network, campaign management, and brand promotion.",
  alternates: { canonical: "/services" },
};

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
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="card scroll-mt-28 overflow-hidden"
            >
              <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
                <div>
                  <p className="text-sm font-bold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="heading-md mt-3">{service.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{service.description}</p>
                </div>
                <ul className="grid content-start gap-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-white"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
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
