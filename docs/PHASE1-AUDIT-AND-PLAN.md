# ClipBlox — Phase 1 Audit & Integration Plan

**Date:** 2026-12-20 · **Branch:** `arena/505172c2-clipbloxagency` · **Status:** Awaiting approval before major build work

---

## 1. Audit Summary

### 1.1 This repository (`carltheadmin/clipbloxagency`)
- Nearly empty: `README.md` + initial commit only. The rebuild is effectively **greenfield** inside this repo — nothing here needs migrating, and no existing production data is at risk.

### 1.2 Official website — `clipbloxnation.vercel.app`
- **Stack (per GitHub evidence):** React + Vite (the `carltheadmin/clipbloxnation` repo had a merged Vercel Speed Insights PR describing "React + Vite project", build output ~612 kB).
- **Source availability:** the GitHub repository now returns **404** (deleted or made private after indexing). The live site cannot be fetched from this sandbox (network egress is restricted to GitHub/npm/PyPI; Vercel pages are not fetchable from here).
- **Consequence:** exact page copy/layout cannot be extracted mechanically. However, the brand brief in the master prompt supplies the authoritative positioning ("Creator-Led Marketing & Short-Form Content Distribution", gaming + Roblox specialization, hero copy, service list, process), and public web sources supply verified community facts (below). Nothing will be invented beyond this.

### 1.3 Business Portfolio — `clipblox-business-portfolio.vercel.app`
- **Stack (per GitHub evidence):** Next.js + TypeScript + Drizzle ORM (`drizzle.config.json`, `src`, `public`, 24 commits). It had a database layer, but there is no reachable database export.
- **Source availability:** GitHub repository now returns **404**; the deployed site is not fetchable from this sandbox.
- **Consequence:** portfolio content must be **recreated** from verified sources and completed by you (or via the admin panel once live). Per the rules: **no fabricated projects, clients, or results.** The system will be fully data-driven so real content can be added/edited in the admin panel at any time.

### 1.4 Verified public content recovered (safe to use)
From the ClipBlox Whop presence (`whop.com/clipbloxnation`, "ClipBlox - Roblox Clipping Nation"):
- Community of **~2.5K members**, rated **4.7 / 5 (~20+ reviews)** — "we are paying our clippers daily".
- Positioning: "a Roblox clipping community dedicated to helping editors and content creators grow through professional clipping opportunities."
- Offerings: active Roblox clipping campaigns; opportunities to work with Roblox creators; paid clipping opportunities; professional, supportive community; editing resources and guides; fair and organized campaign management; portfolio-building opportunities; networking with editors and creators.
- **One verified campaign example:** *Nilo.io | Roblox Clipping Campaign* — Niche: Roblox / AI Tools; Platforms: TikTok, Instagram & YouTube; CPM-based rewards; campaign was refilled and active as of Sep 17, 2026.
- Official links in the brief (Whop, Discord, YouTube, TikTok, Instagram, X, email) are treated as the single source of truth for socials.

> Only these verified statistics will appear on the site. The community stats block and social links will be admin-editable so you can keep them current.

### 1.5 Infrastructure audit (live connectors)
| System | State | Notes |
|---|---|---|
| **GitHub** | `carltheadmin` connected | This repo + others visible. The two old ClipBlox repos are **404**. |
| **Vercel** | connected (user `carljamesdelarosa3-8987`, team `boost-up3`) | **No ClipBlox project exists on this account.** The old sites are deployed on a *different* Vercel account we cannot manage from here. Existing projects (masterlabx, smartboostify, …) will not be touched. |
| **Supabase** | connected (org `masterlabx`) | One existing project `masterlabx` (unrelated — will not be touched). A **new dedicated project** `clipbloxagency` will be created. |
| **Gmail** | connected as **`official.masterlabx@gmail.com`** | This is **not** `clipbloxnation@gmail.com`. No send-as alias for the business address exists. Email-sender decision required (see §8). |

---

## 2. Content Disposition Matrix

| Content | Disposition |
|---|---|
| Brand identity, colors, voice, hero copy, service list, process steps | **Preserve** from brief → rebuild presentation to premium standard |
| Official social links + business email | **Preserve** exactly |
| Whop community description, offerings, member/rating stats | **Preserve** (verified) into Community section + footer |
| Nilo.io campaign example | **Integrate** as first verified portfolio project (clearly sourced, no invented metrics) |
| Old portfolio layout/design | **Rebuild** — absorbed into `/portfolio` with the new unified design system |
| Old portfolio projects/results | **Recreate slots** in DB; only verified items seeded; admin panel manages the rest |
| Old sites' technical stack (Vite app, Drizzle site) | **Discard** — replaced by one Next.js platform (no redirects to old portfolio) |
| Default framework icons | **Remove** — official logo becomes favicon everywhere (pending asset) |

---

## 3. Unified Platform Architecture

One Next.js 15 (App Router) + TypeScript + Tailwind CSS application:

| Route | Purpose | Access |
|---|---|---|
| `/` | Homepage (hero, about, services, how-it-works, community, CTA) | Public |
| `/about` | About ClipBlox | Public |
| `/services` | Full services showcase (6 services) | Public |
| `/portfolio` | **Integrated business portfolio** (DB-driven) | Public (published only) |
| `/how-it-works` | 6-step process | Public |
| `/contact` | Contact + socials | Public |
| `/inquire` | Business inquiry form → DB + emails | Public (rate-limited) |
| `/login`, `/signup` | Supabase Auth (email verification, password reset) | Guest |
| `/dashboard` | User dashboard (profile, verification, settings) | Authenticated user |
| `/admin` + `/admin/*` | **Hidden** admin dashboard (overview, users, inquiries, portfolio, logs, settings) | Admin only (server-side RBAC) |

- Shared navbar/footer/design tokens on every public page; **zero admin references anywhere in the public UI**.
- `sitemap.xml`, `robots.txt` (disallow `/admin`, `/dashboard`, `/api`), full OG/Twitter metadata, semantic HTML, lazy images.

## 4. Design System

- Exact palette: bg `#0A0A0A`, secondary `#141414`, card `#171717`, border `#242426`, text `#FFFFFF`, muted `#A1A1AA`, brand red `#D71920`, dark red `#B8141A` — encoded as CSS variables + Tailwind theme.
- Typography: modern professional sans (Geist/Inter-class), strong hierarchy, generous spacing.
- Red reserved for CTAs, active states, key highlights. Subtle gradients/hover transitions only — no glow spam, no 3D clutter, no "gamer UI".
- Favicon set (`.ico`, PNG, apple-touch, PWA icons) from the official logo — **logo asset required from you** (see open items).

## 5. Database Architecture (Supabase — new project `clipbloxagency`)

PostgreSQL, RLS on every table, indexes on FKs/filter columns, `updated_at` triggers.

| Table | Purpose |
|---|---|
| `profiles` | 1:1 with `auth.users` (full name, role `user`/`admin`, account status, registration date) |
| `inquiries` | Business inquiries: all form fields, `inquiry_id` (human-readable, e.g. `CB-2026-0001`), status (`new/reviewing/contacted/qualified/closed`), internal notes, timestamps |
| `inquiry_status_history` | Status transitions + who/when |
| `projects` | Portfolio projects (title, client, description, objective, platforms, status, `is_published`, `sort_order`) |
| `project_media` | Images/videos per project (Supabase Storage + DB metadata) |
| `activity_logs` | Admin actions (actor, action, entity, timestamp) |
| `site_settings` | Social links, contact info, community stats, notification prefs (admin-editable, no secrets) |
| `rate_limits` | Server-side throttling for inquiry/contact/auth endpoints |

**Storage buckets:** `portfolio-media` (public read, admin write), `avatars` (optional). RLS restricts writes to admins.

**RLS rules:** users read/update only their own profile; inquiries insert-only from the server (service role) and admin-read; projects publicly readable when `is_published`; everything else admin-only. Service-role key stays server-side only (env var).

## 6. Authentication & Roles

- **Supabase Auth**: signup (full name, email, password, confirm), email verification, login, logout, password reset, change password. Duplicate registration prevented; clear validation messages; data persisted in Postgres.
- **Server-side RBAC:** middleware + server checks for `/dashboard` (any authenticated user) and `/admin/**` (role `admin` only). Regular authenticated users are denied at `/admin`. No public admin registration. Admin auth reuses Supabase Auth with `role=admin` claim checked server-side.
- **First-admin bootstrap (secure setup):** one-time `/admin/setup` gated by a strong `ADMIN_SETUP_TOKEN` env var (usable once; auto-disables after first admin exists). No hardcoded credentials.

## 7. Business Inquiry System (`/inquire`)

Fields: full name, work email, company/brand, website/social, industry, service (Short-Form Content Marketing, Creator Marketing, Gaming Marketing, Roblox Marketing, Content Distribution, Other), budget range + custom, goals, additional info.

Flow: validate (zod, server-side) → honeypot + rate limit → insert row (status `new`, generated `inquiry_id`) → confirmation email to customer + notification to `clipbloxnation@gmail.com` → success screen with inquiry ID. **Success is only shown after the DB insert succeeds.**

## 8. Email Integration — ⚠️ decision required

All mail must appear from **ClipBlox <clipbloxnation@gmail.com>**. The connected Gmail account is `official.masterlabx@gmail.com`, which cannot send-as that address. Options:

1. **Gmail SMTP with App Password (recommended):** you create a Google App Password for `clipbloxnation@gmail.com` (exact steps will be provided) and I configure it as env vars — used both for transactional mail (Nodemailer: inquiry confirmations, notifications) and Supabase Auth emails (verification/reset) via Supabase custom SMTP. Everything sends from the real business address.
2. **Connect the `clipbloxnation` mailbox** to this conversation's Gmail connector instead — then I can send as that address directly (good for testing; app SMTP still recommended for the production app itself).
3. **Send from `official.masterlabx@gmail.com`** with Reply-To `clipbloxnation@gmail.com` (works today, but the From line won't show the business address).

Templates (branded HTML, ClipBlox red/dark theme): registration confirmation, email verification, password reset, inquiry confirmation, new-inquiry admin notification, account notices. No hardcoded credentials anywhere; failures are logged and reported honestly (no fake success).

## 9. Admin Dashboard (hidden, `/admin`)

- **Overview:** live counts from the DB (total/verified/unverified users, inquiries by status, published projects).
- **Users:** searchable/sortable/paginated table (id, name, email, registered, verified, status) — never passwords/hashes; detail view; account actions logged.
- **Inquiries:** full record view, status workflow (New→Reviewing→Contacted→Qualified→Closed), internal notes, search/filter/sort — all persisted.
- **Portfolio manager:** add/edit/delete projects (with confirmation), image + video upload to Storage, publish/unpublish, drag-order.
- **Activity logs:** every admin action with actor + timestamp.
- **Settings:** social links, contact info, community stats, inquiry notification email — no secrets exposed.
- Admin tables collapse to mobile-friendly cards; `noindex` on admin routes (robots is not the security control — RBAC is).

## 10. SEO, Performance, Responsive

Metadata + OG images per page, canonical URLs, sitemap/robots, semantic landmarks, accessible forms/labels/focus states, optimized lazy images, server components where possible. Breakpoint-genuine layouts (mobile menu, card grids, table→cards) tested on phone/tablet/desktop widths.

## 11. Deployment Plan (Vercel)

1. Build passes locally (`next build`, type-check) in the sandbox preview first.
2. Create Supabase project `clipbloxagency` (org `masterlabx`, region `ap-south-1`) → run migrations (tables, RLS, storage buckets, seed settings).
3. Create Vercel project **`clipbloxagency`** connected to `carltheadmin/clipbloxagency` (GitHub) → production URL **`https://clipbloxagency.vercel.app`** (matches the brief's `/admin` example).
4. Env vars (encrypted): Supabase URL + publishable key + secret key (server), `ADMIN_SETUP_TOKEN`, SMTP credentials (pending your app password), `NEXT_PUBLIC_SITE_URL`.
5. Supabase Auth config: site URL + redirect allow-list set to the production + preview URLs; custom SMTP (pending); email templates branded.
6. Deploy, then run the full test checklist against the **live** URL (favicon included) and fix defects before handover.
7. Old portfolio: requires **no** external dependency. (The old deployments live on a different Vercel account — you can retire/delete them there after handover; I can't manage that account from here.)

## 12. Build Order (Phases 2–7)

1. **Design system + layout shell** (tokens, navbar, footer, fonts, favicon wiring).
2. **Public pages** (home, about, services, portfolio shell, how-it-works, contact).
3. **Database + Supabase integration** (migrations, RLS, storage).
4. **Auth + user dashboard.**
5. **Inquiry system + email templates.**
6. **Admin dashboard** (overview, users, inquiries, portfolio CMS, logs, settings).
7. **SEO/robots/sitemap, responsive QA, security pass.**
8. **Deployment + live verification + handover doc.**

---

## 13. Open Items (need your input)

1. **Official logo asset** — the brief says "use the official ClipBlox logo assets that I provide", but no files were attached. Please upload the logo (PNG/SVG + any icon variants). Until then a clean text wordmark placeholder is used so the build isn't blocked.
2. **Email sender** — choose option 1, 2, or 3 from §8 (App Password steps provided on request).
3. **Old portfolio content** — source repos are 404 and the site isn't reachable from this sandbox. If you can export/paste the old portfolio's projects, copy, or screenshots, I'll migrate them faithfully; otherwise I'll seed only verified content (Nilo.io campaign + Whop-backed community info) and the admin panel lets you complete the rest.
4. **First admin account** — confirm which email should hold the admin role (e.g. `clipbloxnation@gmail.com`).
