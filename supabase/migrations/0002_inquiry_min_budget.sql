-- 0002: enforce the $1,000 USD minimum campaign budget inside submit_inquiry.
-- The website validates this too; the database function is the final gate so
-- no inquiry below the minimum can be stored (even via direct RPC calls).
-- Management fee note: ClipBlox charges 25% of the campaign budget, separate
-- from the creator campaign budget (calculated and displayed by the website).

create or replace function public.submit_inquiry(
  p_full_name text,
  p_work_email text,
  p_company text,
  p_website text,
  p_industry text,
  p_service text,
  p_budget text,
  p_custom_budget text,
  p_goals text,
  p_message text
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_id text;
  v_row_id uuid;
  v_amount numeric;
begin
  -- Minimum campaign budget is $1,000 USD. Parse the numeric amount out of
  -- either the custom budget ("$3,200") or the budget option ("$2,000", "$25,000+").
  v_amount := case
    when p_custom_budget is not null and btrim(p_custom_budget) <> '' then
      nullif(regexp_replace(p_custom_budget, '[^0-9.]', '', 'g'), '')::numeric
    else
      nullif(regexp_replace(coalesce(p_budget, ''), '[^0-9.]', '', 'g'), '')::numeric
  end;
  if v_amount is null or v_amount < 1000 then
    raise exception 'Minimum campaign budget is $1,000 USD.';
  end if;

  select count(*) into v_count from public.inquiries where created_at >= date_trunc('year', now());
  v_id := 'CB-' || to_char(now(), 'YYYY') || '-' || lpad((v_count + 1)::text, 4, '0');
  insert into public.inquiries
    (inquiry_id, full_name, work_email, company, website, industry, service, budget, custom_budget, goals, message, status)
  values
    (v_id, p_full_name, lower(p_work_email), p_company, p_website, p_industry, p_service, p_budget, p_custom_budget, p_goals, p_message, 'new')
  returning id into v_row_id;
  insert into public.inquiry_status_history (inquiry_id, from_status, to_status, note)
  values (v_row_id, null, 'new', 'Inquiry submitted via the website.');
  return v_id;
end;
$$;
