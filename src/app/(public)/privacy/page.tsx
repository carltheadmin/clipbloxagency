import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ClipBlox collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true },
};

export default function PrivacyPage() {
  return (
    <div className="container-page section max-w-3xl">
      <h1 className="heading-lg">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated: December 20, 2026</p>

      <div className="mt-10 space-y-8 text-muted">
        <section>
          <h2 className="text-xl font-semibold text-white">1. Information we collect</h2>
          <p className="mt-3 leading-relaxed">
            When you create an account, we collect your full name and email address. When you
            submit a business inquiry, we collect the information you provide in the form, such as
            your name, work email, company, industry, requested service, budget, and campaign
            goals. We also collect basic technical data (such as request metadata) needed to keep
            the service secure.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">2. How we use your information</h2>
          <p className="mt-3 leading-relaxed">
            We use your information to operate your account, respond to business inquiries, manage
            campaigns, communicate with you about our services, and protect the platform from abuse.
            We do not sell your personal information.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">3. Sharing</h2>
          <p className="mt-3 leading-relaxed">
            Information is shared only with the service providers that help us operate the platform
            (for example hosting, database, and email providers), or when required by law.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">4. Data retention</h2>
          <p className="mt-3 leading-relaxed">
            We retain account and inquiry data for as long as needed to provide our services and
            meet our legal obligations. You can request deletion of your account by contacting us.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">5. Security</h2>
          <p className="mt-3 leading-relaxed">
            We use industry-standard measures — including encrypted connections, hashed passwords,
            and access controls — to protect your information.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">6. Your rights</h2>
          <p className="mt-3 leading-relaxed">
            You can access and update your account information from your dashboard, or contact us to
            request access, correction, or deletion of your personal data.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">7. Contact</h2>
          <p className="mt-3 leading-relaxed">
            Questions about this policy? Email{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`} className="text-brand hover:underline">
              {BUSINESS_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-12">
        <Link href="/" className="text-sm font-medium text-brand hover:underline">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
