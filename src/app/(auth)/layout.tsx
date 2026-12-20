import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/ui/logo";
import { COMMUNITY_STATS } from "@/lib/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* brand panel */}
      <aside className="noise surface-glow relative hidden overflow-hidden border-r border-border lg:flex lg:flex-col">
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="container-page relative flex h-[72px] items-center !max-w-none px-10">
          <Logo />
        </div>
        <div className="relative flex flex-1 flex-col justify-center px-10 pb-16">
          <p className="eyebrow">ClipBlox Platform</p>
          <h2 className="heading-lg mt-6 max-w-md text-white">
            Turn content into <span className="gradient-text">growth.</span>
          </h2>
          <p className="lead mt-6 max-w-md">
            Manage your campaigns, track inquiries, and grow with a creator-led marketing
            network built for the short-form era.
          </p>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
            {COMMUNITY_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="stat-number text-[1.5rem] text-white">{stat.value}</dd>
                <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
        {/* soft red orb */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        />
      </aside>

      {/* form side */}
      <div className="flex flex-col">
        <header className="container-page flex h-[72px] items-center lg:hidden">
          <Logo />
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-12 lg:py-8">
          <div className="w-full max-w-md">{children}</div>
        </main>
        <footer className="container-page py-8 text-center text-xs text-muted">
          <Link href="/" className="link-underline transition-colors hover:text-white">
            ← Back to home
          </Link>
        </footer>
      </div>
    </div>
  );
}
