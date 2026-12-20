-- ClipBlox unified platform — initial schema
-- Tables, relationships, indexes, RLS, storage, seed data.

-- ============================================================
-- Helpers
-- ============================================================

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ============================================================
-- profiles (1:1 with auth.users)
-- ============================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  status text not null default 'active' check (status in ('active', 'suspended')),
  email_confirmed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_email_idx on public.profiles (email);
create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists profiles_created_idx on public.profiles (created_at desc);

-- Keep profiles in sync with auth.users (name, email, verification).
create or replace function public.handle_user_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, email_confirmed)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email_confirmed_at is not null
  )
  on conflict (id) do update set
    email = excluded.email,
    email_confirmed = excluded.email_confirmed,
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_change on auth.users;
create trigger on_auth_user_change
  after insert or update on auth.users
  for each row execute function public.handle_user_change();

-- ============================================================
-- inquiries (business inquiries)
-- ============================================================

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_id text not null unique,
  full_name text not null,
  work_email text not null,
  company text not null,
  website text,
  industry text not null,
  service text not null,
  budget text not null,
  custom_budget text,
  goals text not null,
  message text,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'contacted', 'qualified', 'closed')),
  admin_notes text,
  email_sent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists inquiries_status_idx on public.inquiries (status);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);
create index if not exists inquiries_email_idx on public.inquiries (work_email);

create table if not exists public.inquiry_status_history (
  id bigserial primary key,
  inquiry_id uuid not null references public.inquiries (id) on delete cascade,
  from_status text,
  to_status text not null,
  changed_by uuid,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists inquiry_history_inquiry_idx on public.inquiry_status_history (inquiry_id);

-- ============================================================
-- projects + media (portfolio)
-- ============================================================

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  client text,
  description text not null,
  objective text,
  platforms text[] not null default '{}',
  status text not null default 'Active',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  cover_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_published_idx on public.projects (is_published, sort_order);
create index if not exists projects_slug_idx on public.projects (slug);

create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  type text not null check (type in ('image', 'video')),
  url text not null,
  title text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists project_media_project_idx on public.project_media (project_id, sort_order);

-- ============================================================
-- activity logs
-- ============================================================

create table if not exists public.activity_logs (
  id bigserial primary key,
  actor_id uuid,
  actor_email text,
  action text not null,
  entity_type text,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

create index if not exists activity_logs_created_idx on public.activity_logs (created_at desc);
create index if not exists activity_logs_actor_idx on public.activity_logs (actor_id);

-- ============================================================
-- site settings (admin-editable public content)
-- ============================================================

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ============================================================
-- rate limiting
-- ============================================================

create table if not exists public.rate_limits (
  id bigserial primary key,
  key text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limits_key_created_idx on public.rate_limits (key, created_at);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles enable row level security;
alter table public.inquiries enable row level security;
alter table public.inquiry_status_history enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.activity_logs enable row level security;
alter table public.site_settings enable row level security;
alter table public.rate_limits enable row level security;

-- profiles: users read their own record; admins read all. Writes are
-- server-side only (service role) to prevent privilege escalation.
drop policy if exists profiles_select_own_or_admin on public.profiles;
create policy profiles_select_own_or_admin on public.profiles
  for select using (auth.uid() = id or public.is_admin());

-- inquiries: no public access at all. Insert happens server-side via
-- service role; admins can read/update.
drop policy if exists inquiries_admin_all on public.inquiries;
create policy inquiries_admin_all on public.inquiries
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists inquiry_history_admin_select on public.inquiry_status_history;
create policy inquiry_history_admin_select on public.inquiry_status_history
  for select using (public.is_admin());

-- projects: published projects are publicly readable; admins see all.
drop policy if exists projects_public_read on public.projects;
create policy projects_public_read on public.projects
  for select using (is_published or public.is_admin());

drop policy if exists project_media_public_read on public.project_media;
create policy project_media_public_read on public.project_media
  for select using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.is_published
    )
  );

drop policy if exists activity_logs_admin_select on public.activity_logs;
create policy activity_logs_admin_select on public.activity_logs
  for select using (public.is_admin());

-- site_settings: public read (non-sensitive display values); writes are
-- server-side only.
drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
  for select using (true);

-- rate_limits: service role only (no policies on purpose).

-- ============================================================
-- Storage: portfolio media (public read, admin writes via service role)
-- ============================================================

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

drop policy if exists portfolio_media_public_read on storage.objects;
create policy portfolio_media_public_read on storage.objects
  for select using (bucket_id = 'portfolio-media');

-- ============================================================
-- Seed: verified content only
-- ============================================================

insert into public.site_settings (key, value) values
  (
    'community_stats',
    jsonb_build_object('items', jsonb_build_array(
      jsonb_build_object('value', '2.5K+', 'label', 'Community members'),
      jsonb_build_object('value', '4.7/5', 'label', 'Average Whop rating'),
      jsonb_build_object('value', 'Daily', 'label', 'Clipper payouts')
    ))
  ),
  (
    'notification_email',
    jsonb_build_object('address', 'clipbloxnation@gmail.com')
  )
on conflict (key) do nothing;

insert into public.projects (title, slug, client, description, objective, platforms, status, is_published, sort_order)
values (
  'Nilo.io | Roblox Clipping Campaign',
  'nilo-io-roblox-clipping-campaign',
  'Nilo.io',
  'An active clipping campaign for Nilo.io in the Roblox / AI tools niche. The ClipBlox creator network produces and publishes short-form clips across TikTok, Instagram, and YouTube, with CPM-based rewards for participating clippers. The campaign budget has been refilled and the campaign remains active.',
  'Drive awareness and reach for Nilo.io through high-volume, authentic short-form content distributed by the ClipBlox community.',
  array['TikTok', 'Instagram', 'YouTube'],
  'Active',
  true,
  0
)
on conflict (slug) do nothing;
