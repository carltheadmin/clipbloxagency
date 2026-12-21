# ClipBlox — Unified Agency Platform

Official ClipBlox website with the integrated business portfolio, authentication, business
inquiries, and a private admin dashboard — one Next.js platform, deployed at
**https://clipbloxagency.vercel.app**.

> **Creator-Led Marketing & Short-Form Content Distribution.** ClipBlox connects brands with a
> network of creators to produce and distribute short-form content across TikTok, Instagram
> Reels, and YouTube Shorts — with a focus on gaming and Roblox.

## Structure

- `/` — Homepage · `/about` · `/services` · `/portfolio` (integrated, DB-driven) · `/how-it-works`
  · `/contact` · `/inquire` (business inquiries) · `/privacy` · `/terms`
- `/login` · `/signup` · `/forgot-password` · `/reset-password` · `/dashboard` (user account)
- `/admin` — **private** admin dashboard (hidden from all public navigation); the admin account is
  provisioned in code (see `supabase/migrations/0003_bootstrap_admin.sql`)

## Stack

Next.js 16 · TypeScript · Tailwind CSS 4 · Supabase (PostgreSQL + Auth + Storage) ·
Nodemailer (Gmail SMTP) · Vercel

## Development

```bash
npm install
cp .env.example .env.local   # fill in Supabase keys
npm run dev                  # http://localhost:3000
```

## Security model

Row Level Security on every table; privileged operations run through narrowly-scoped
security-definer RPCs (`submit_inquiry`, `consume_rate_limit`, `promote_admin`, …).
There is intentionally **no service-role key** in the deployment. Admin routes are enforced
server-side (session + `role = 'admin'`); the hidden URL is never the security control.
Emails and secrets live only in environment variables.

## Documentation

- `docs/PHASE1-AUDIT-AND-PLAN.md` — audit & integration plan
- `docs/HANDOVER.md` — deployment handover & remaining configuration
- `supabase/migrations/0001_init.sql` — database schema
- `email-templates/` — branded Supabase auth email templates

## Social

[Whop](https://whop.com/clipbloxnation) · [Discord](https://discord.gg/Z5Gt5Rvgd9) ·
[YouTube](https://youtube.com/@clipbloxagency) · [TikTok](https://www.tiktok.com/@clipblox.agency) ·
[Instagram](https://www.instagram.com/clipblox.nation) · [X](https://x.com/clipbloxnation)

Contact: clipbloxnation@gmail.com
