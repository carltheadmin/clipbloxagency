import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { InquiryForm } from "./inquiry-form";

export const metadata: Metadata = {
  title: "Business Inquiry",
  description:
    "Start a campaign with ClipBlox. Tell us about your brand, goals, and budget — our team will review your requirements and get back to you.",
  alternates: { canonical: "/inquire" },
};

export default function InquirePage() {
  return (
    <>
      <PageHeader
        eyebrow="Business inquiry"
        title="Start a campaign with ClipBlox."
        description="Tell us about your brand and what you want to achieve. We review every inquiry personally and follow up to discuss scope, budget, and next steps."
      />
      <section className="section">
        <div className="container-page max-w-4xl">
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
