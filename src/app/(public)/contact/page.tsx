import type { Metadata } from "next";
import { ArrowRight, Mail, MessagesSquare, Users2 } from "lucide-react";
import { BUSINESS_EMAIL, SOCIAL_LINKS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button";
import { SocialIcons } from "@/components/ui/social-icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ClipBlox — business inquiries, creator community, and official social channels.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your brand."
        description="Whether you're a business ready to launch a campaign or a creator looking to join the community — there's a way to reach us."
      />

      <section className="section">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          <div className="card card-hover p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">Business email</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              For partnerships, press, or anything business-related, email us directly.
            </p>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="mt-5 inline-block font-medium text-brand transition-colors hover:text-white"
            >
              {BUSINESS_EMAIL}
            </a>
          </div>

          <div className="card card-hover p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
              <MessagesSquare className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">Start a campaign</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Ready to work with ClipBlox? Submit a business inquiry and our team will review your
              requirements and follow up.
            </p>
            <ButtonLink href="/inquire" size="sm" className="mt-5">
              Business Inquiry Form
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="card card-hover p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
              <Users2 className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">Join the community</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Creators and clippers can join the ClipBlox community on Whop and Discord to find
              campaigns, resources, and opportunities.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={SOCIAL_LINKS[0].href} size="sm" variant="secondary" target="_blank" rel="noopener noreferrer">
                Whop
              </ButtonLink>
              <ButtonLink href={SOCIAL_LINKS[1].href} size="sm" variant="secondary" target="_blank" rel="noopener noreferrer">
                Discord
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="container-page mt-10">
          <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Follow ClipBlox</h2>
              <p className="mt-2 text-sm text-muted">
                Official social channels — updates, content, and community highlights.
              </p>
            </div>
            <SocialIcons />
          </div>
        </div>
      </section>
    </>
  );
}
