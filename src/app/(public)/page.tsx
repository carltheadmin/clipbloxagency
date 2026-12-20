import type { Metadata } from "next";
import {
  Hero,
  TickerBand,
  AboutSection,
  ServicesSection,
  ProcessSection,
  CommunitySection,
  CtaSection,
} from "@/components/sections/home";

export const metadata: Metadata = {
  title: "Turn Content Into Growth",
  description:
    "ClipBlox connects brands with a network of creators to produce and distribute short-form content that helps businesses expand their reach.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TickerBand />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <CommunitySection />
      <CtaSection />
    </>
  );
}
