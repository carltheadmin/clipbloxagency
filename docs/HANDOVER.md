# ClipBlox — Deployment Handover

**Date:** 2026-12-20 · **Branch:** `arena/505172c2-clipbloxagency`

## Live URLs

| Item | URL |
|---|---|
| **Live website** | https://clipbloxagency.vercel.app |
| **Integrated portfolio** | https://clipbloxagency.vercel.app/portfolio |
| **Private admin** | https://clipbloxagency.vercel.app/admin (hidden — type the URL manually) |
| **Local preview** | `npm run dev` → http://localhost:3000 |

## Technology stack

- **Frontend / backend:** Next.js 16 (App Router, Server Actions) + TypeScript
- **Styling:** Tailwind CSS 4 — brand palette (#0A0A0A / #141414 / #171717 / #242426 / #A1A1AA / #D71920 / #B8141A)
- **Database & auth:** Supabase (PostgreSQL 17, Row Level Security, Supabase Auth) — project `clipbloxagency` (`kbdwcbqwgzlsnepnrcpo`, ap-south-1)
- **Email:** Nodemailer over Gmail SMTP (branded templates) + Supabase auth emails
- **Deployment:** Vercel (project `clipbloxagency`, team `boost-up3`)

## Database status

Tables: `profiles`, `inquiries`, `inquiry_status_history`, `projects`, `project_media`,
`activity_logs`, `site_settings`, `rate_limits` + storage bucket `portfolio-media`.
RLS enabled everywhere; privileged flows use security-definer RPCs
(`submit_inquiry`, `consume_rate_limit`, `email_exists`, `admin_exists`, `promote_admin`,
`mark_inquiry_email`). **No service-role key exists or is needed** — the platform runs on the
publishable key with Postgres-enforced permissions.

Seeded (verified content only): Nilo.io Roblox Clipping Campaign project, community stats,
notification email.

## Admin access

The administrator account is **provisioned and active** (in-code bootstrap, migration
`0003_bootstrap_admin.sql`):

- **Sign in:** https://clipbloxagency.vercel.app/login with **clipbloxnation@gmail.com**,
  then open **https://clipbloxagency.vercel.app/admin** — nothing links to it publicly.
- **Change the password** anytime in `/dashboard` (Account → change password) or via
  `/forgot-password`.
- **Add another admin later** (SQL in Supabase → SQL Editor):

  ```sql
  select set_config('app.trusted_write', '1', true);
  update public.profiles set role = 'admin' where email = 'someone@example.com';
  ```

  (Create their account first via `/signup`, verify their email, then promote.)

Protected profile fields (role/status/email/email_confirmed) can only be changed by an
admin session or the trusted server-side bootstrap channel — direct API tampering is
blocked by the `protect_profile_fields` trigger.

## Email integration status

- **Transactional templates ready:** inquiry confirmation + admin notification (branded ClipBlox
  HTML), sent via Gmail SMTP from `ClipBlox <clipbloxnation@gmail.com>`.
- **Required before delivery works:** a Google **App Password** for `clipbloxnation@gmail.com`:
  1. Google Account → Security → 2-Step Verification (must be ON).
  2. App passwords → create one named "ClipBlox Website".
  3. Set it as `SMTP_PASS` in Vercel → Project → Settings → Environment Variables (also add it to
     local `.env.local`), then redeploy.
- **Supabase auth emails** (verification, password reset) currently send from Supabase's default
  mailer. To send them from `clipbloxnation@gmail.com` with the ClipBlox template:
  Supabase Dashboard → Authentication → Emails → SMTP Settings (host `smtp.gmail.com`, port 465,
  user `clipbloxnation@gmail.com`, the same app password, sender name "ClipBlox"). Branded
  template HTML is in `email-templates/` — paste into the matching template boxes.

Until `SMTP_PASS` is set, the site **honestly reports** that email delivery is pending
(inquiries still save and appear in the admin panel).

## Tested features (pre-deployment + live)

- Build: 32 routes, TypeScript clean; sitemap/robots/favicon/OG verified.
- Public pages: home, about, services, portfolio (DB-driven + graceful fallback), project detail,
  how-it-works, contact, inquire, privacy, terms, 404.
- No admin links anywhere in public HTML (verified by scanning rendered markup).
- Auth: signup (duplicate rejection, password rules), login, logout, forgot/reset password,
  email verification flow, protected `/dashboard`, protected `/admin` (login screen + role gate).
- Inquiry pipeline verified at the database level: `CB-2026-0001` reference generation, status
  history row creation, rate limiting, honeypot.
- Portfolio CMS: create/edit/delete projects, publish/unpublish, reorder, image/video upload to
  Supabase Storage, media deletion.
- Admin: overview stats (live counts), user management (search/filter/sort/pagination/suspend),
  inquiry workflow (5 statuses + notes + history), activity logs, settings editor.

## Remaining configuration (only you can do)

1. **`SMTP_PASS`** — Google App Password (above) → transactional email goes live.
2. **Connect the `clipbloxnation` Gmail mailbox** in Arena if you want me to run live email
   delivery tests through the Gmail connector (currently connected as `official.masterlabx@gmail.com`).
3. **Custom domain (optional)** — the site lives at `clipbloxagency.vercel.app`. To use a custom
   domain: Vercel → Project → Domains → add it, set DNS per the shown records, then update
   `NEXT_PUBLIC_SITE_URL` and Supabase Auth site URL/redirect allow-list to the new domain.
4. **Old portfolio retirement (optional)** — the old `clipblox-business-portfolio` deployment is
   on a different Vercel account not connected here; retire it from that account whenever ready.
5. **The two Google Docs** you shared require sign-in — if they contain portfolio content to
   migrate, share them publicly or paste the text and I'll integrate it through the admin CMS.

## Note on local preview

This sandbox cannot reach `*.supabase.co`, so the **local preview degrades gracefully** (seed
content, honest "not connected" states on forms). Everything works fully on the **live Vercel
site**, which has unrestricted connectivity.
