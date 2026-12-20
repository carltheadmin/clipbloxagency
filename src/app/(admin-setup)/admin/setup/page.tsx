import type { Metadata } from "next";
import { Logo } from "@/components/ui/logo";
import { AdminSetupForm } from "./setup-form";

export const metadata: Metadata = {
  title: "Admin Setup",
  description: "One-time administrator setup.",
  robots: { index: false, follow: false },
};

export default function AdminSetupPage() {
  return (
    <div className="surface-glow min-h-screen px-4 py-12">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-8">
        <Logo size={44} />
        <AdminSetupForm />
      </div>
    </div>
  );
}
