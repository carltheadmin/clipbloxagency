-- 0003: in-code admin bootstrap.
--
-- 1) Fix the bootstrap deadlock in protect_profile_fields: the trigger blocked
--    protected fields (role/status/email_confirmed/email) unless an admin was
--    signed in — which made the FIRST admin impossible to provision. Trusted
--    server-side flows (auth sync, promote_admin, SQL bootstrap) may now write
--    protected fields via the transaction-local 'app.trusted_write' GUC.
--    REST clients (anon/authenticated) cannot set this GUC, so direct API
--    tampering stays blocked.
-- 2) handle_user_change (auth.users -> profiles sync) runs with the GUC so
--    email verification state syncs correctly.
-- 3) promote_admin keeps the one-time setup-token gate; its session check now
--    applies only when a session exists, so the owner can bootstrap in code.
--
-- After applying this, the first admin is provisioned with:
--   select set_config('app.trusted_write', '1', true);
--   update auth.users set encrypted_password = extensions.crypt(...),
--     email_confirmed_at = now(), ... where email = 'clipbloxnation@gmail.com';
--   select public.promote_admin('clipbloxnation@gmail.com', '<setup token sha256>');

create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin()
    and coalesce(current_setting('app.trusted_write', true), '') <> '1' then
    if new.role is distinct from old.role
      or new.status is distinct from old.status
      or new.email_confirmed is distinct from old.email_confirmed
      or new.email is distinct from old.email then
      raise exception 'Protected fields cannot be modified.';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.handle_user_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Auth sync writes protected fields (email, email_confirmed): mark trusted.
  perform set_config('app.trusted_write', '1', true);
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

create or replace function public.promote_admin(p_email text, p_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_stored text;
  v_user uuid;
begin
  if exists (select 1 from public.profiles where role = 'admin') then
    raise exception 'An administrator already exists.';
  end if;
  select value->>'token_hash' into v_stored from public.site_settings where key = 'admin_setup';
  if v_stored is null or v_stored <> p_token_hash then
    raise exception 'Invalid setup token.';
  end if;
  select id into v_user from public.profiles
  where lower(email) = lower(p_email) and email_confirmed = true;
  if v_user is null then
    raise exception 'Account not found or email not verified.';
  end if;
  -- When a session exists it must match the admin account; a session-less call
  -- (owner SQL bootstrap) is authorized by the setup-token hash above.
  if auth.uid() is not null and auth.uid() is distinct from v_user then
    raise exception 'Session does not match the admin account.';
  end if;
  perform set_config('app.trusted_write', '1', true);
  update public.profiles set role = 'admin', updated_at = now() where id = v_user;
  return true;
end;
$$;
