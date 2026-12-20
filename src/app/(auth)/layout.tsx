import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="surface-glow flex min-h-screen flex-col">
      <header className="container-page flex h-[72px] items-center">
        <Logo />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <footer className="container-page py-8 text-center text-xs text-muted">
        <Link href="/" className="transition-colors hover:text-white">
          ← Back to home
        </Link>
      </footer>
    </div>
  );
}
