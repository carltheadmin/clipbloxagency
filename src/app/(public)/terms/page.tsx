import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of the ClipBlox website and services.",
  alternates: { canonical: "/terms" },
  robots: { index: true },
};

export default function TermsPage() {
  return (
    <div className="container-page section max-w-3xl">
      <h1 className="heading-lg">Terms of Service</h1>
      <p className="mt-4 text-sm text-muted">Last updated: December 20, 2026</p>

      <div className="mt-10 space-y-8 text-muted">
        <section>
          <h2 className="text-xl font-semibold text-white">1. Acceptance of terms</h2>
          <p className="mt-3 leading-relaxed">
            By accessing or using the ClipBlox website and services, you agree to these Terms of
            Service. If you do not agree, please do not use the services.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">2. Services</h2>
          <p className="mt-3 leading-relaxed">
            ClipBlox provides creator-led marketing and short-form content distribution services,
            including campaign management and access to a creator community. Specific campaign
            terms are agreed separately during the inquiry and onboarding process.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">3. Accounts</h2>
          <p className="mt-3 leading-relaxed">
            You are responsible for maintaining the confidentiality of your account credentials and
            for all activity under your account. Provide accurate information and keep it up to
            date.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">4. Acceptable use</h2>
          <p className="mt-3 leading-relaxed">
            You agree not to misuse the platform — including attempting to gain unauthorized
            access, submitting spam or abusive content, or interfering with the service.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">5. Campaign content</h2>
          <p className="mt-3 leading-relaxed">
            Brands retain ownership of their brand materials. Campaign content produced by creators
            is governed by the agreed campaign scope. ClipBlox does not fabricate results,
            testimonials, or campaign data.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">6. Disclaimers</h2>
          <p className="mt-3 leading-relaxed">
            Services are provided &quot;as is.&quot; Campaign performance depends on many factors
            outside our control; specific outcomes are never guaranteed unless explicitly agreed in
            writing.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">7. Limitation of liability</h2>
          <p className="mt-3 leading-relaxed">
            To the maximum extent permitted by law, ClipBlox is not liable for indirect or
            consequential damages arising from use of the services.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-white">8. Changes &amp; contact</h2>
          <p className="mt-3 leading-relaxed">
            We may update these terms from time to time. Questions? Email{" "}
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
