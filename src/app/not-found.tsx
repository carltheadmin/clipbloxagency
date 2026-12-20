import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-bold text-brand">404</p>
      <h1 className="heading-lg mt-4">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <ButtonLink href="/">Back to home</ButtonLink>
        <Link href="/contact" className="text-sm font-medium text-muted transition-colors hover:text-white">
          Contact us
        </Link>
      </div>
    </div>
  );
}
