import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "How a ClipBlox campaign works: from business inquiry and scope discussion to creator production, distribution, and ongoing campaign management.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="A clear process, from first contact to campaign results."
        description="Working with ClipBlox is straightforward. Here's exactly what happens after you reach out."
      />

      <section className="section">
        <div className="container-page">
          <ol className="relative space-y-6">
            {PROCESS_STEPS.map((step) => (
              <li key={step.step} className="card card-hover p-8 md:p-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10 text-xl font-bold text-brand">
                    {step.step}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">{step.title}</h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted">{step.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Budget & fees note */}
          <div className="card stripe-panel mt-10 grid gap-8 p-8 md:grid-cols-2 md:p-10">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-number">$</span>
                Budget &amp; fees
              </p>
              <h2 className="display-4 mt-4 text-white">Clear numbers, no surprises.</h2>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-muted">
              <p>
                The minimum campaign budget is{" "}
                <span className="text-white">$1,000 USD</span>. Larger campaigns unlock more
                creators and higher distribution volume.
              </p>
              <p>
                ClipBlox charges a <span className="text-white">25% management fee</span> on the
                campaign budget — separate from the creator campaign budget, which goes entirely to
                creators. Example: a $1,000 campaign budget = a $250 management fee.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <div className="card surface-glow flex flex-col items-start gap-8 p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="heading-md">Ready to get started?</h2>
              <p className="mt-3 max-w-xl text-muted">
                Submit a business inquiry and take the first step toward your next campaign.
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
