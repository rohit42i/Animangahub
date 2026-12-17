create or replace function public.resolve_affiliate_redirect(p_link_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, vault, pg_temp
as $$
declare
  v record;
  v_tag text;
  v_disclosure text;
  v_destination_host text;
  v_programme_domain text;
begin
  select
    l.id as link_id,
    l.product_id,
    l.destination_url,
    l.retailer_domain,
    p.status as product_status,
    p.age_suitability,
    p.image_id,
    d.age_suitability_confirmed,
    m.product_identifier,
    t.tracking_parameter,
    a.status as programme_status,
    a.retailer_domain as programme_domain,
    a.tag_value_secret_ref
  into v
  from public.shop_product_links l
  join public.shop_products p on p.id = l.product_id
  join public.shop_product_details d on d.product_id = p.id
  join public.shop_link_metadata m on m.link_id = l.id
  join public.affiliate_programs a on a.id = l.program_id
  join public.affiliate_program_tracking t on t.program_id = a.id
  where l.id = p_link_id and l.status = 'active'
  limit 1;

  if not found then raise exception 'Link unavailable'; end if;
  if v.product_status <> 'published' or v.age_suitability = 'adult' or not v.age_suitability_confirmed then
    raise exception 'Product unavailable';
  end if;
  if coalesce(trim(v.product_identifier), '') = '' then
    raise exception 'Retailer product identifier missing';
  end if;
  if v.programme_status <> 'approved' then raise exception 'Affiliate programme unavailable'; end if;

  v_destination_host := lower(split_part(split_part(regexp_replace(v.destination_url, '^https://', '', 'i'), '/', 1), ':', 1));
  v_programme_domain := lower(regexp_replace(v.programme_domain, '^www\.', ''));
  if v.destination_url !~* '^https://' or
     v_destination_host <> v_programme_domain or
     lower(regexp_replace(v.retailer_domain, '^www\.', '')) <> v_programme_domain then
    raise exception 'Retailer destination mismatch';
  end if;

  if not exists (
    select 1 from public.affiliate_retailer_verifications r
    where lower(r.retailer_domain) = v_programme_domain and r.active = true
  ) then raise exception 'Retailer is not verified'; end if;

  if not exists (
    select 1 from public.images i
    where i.id = v.image_id
      and lower(i.permission_status) = 'approved'
      and i.product_id = v.product_id
      and i.permission_reference is not null
      and i.license_name is not null
  ) then raise exception 'Image permission unavailable'; end if;

  select coalesce(value #>> '{}', value->>'text', value->>'disclosure', '')
  into v_disclosure
  from public.site_settings
  where key = 'affiliate_disclosure' and is_public = true
  limit 1;
  if coalesce(trim(v_disclosure), '') = '' then raise exception 'Affiliate disclosure is not configured'; end if;

  select decrypted_secret into v_tag
  from vault.decrypted_secrets
  where id::text = v.tag_value_secret_ref or name = v.tag_value_secret_ref
  limit 1;
  if coalesce(v_tag, '') = '' or coalesce(v.tracking_parameter, '') = '' then
    raise exception 'Affiliate tag is not configured';
  end if;

  insert into public.shop_click_daily_aggregates(aggregate_date, product_id, link_id, clicks, updated_at)
  values (current_date, v.product_id, v.link_id, 1, now())
  on conflict (aggregate_date, link_id)
  do update set clicks = public.shop_click_daily_aggregates.clicks + 1, updated_at = now();

  return jsonb_build_object(
    'destination_url', v.destination_url,
    'tracking_parameter', v.tracking_parameter,
    'tag_value', v_tag
  );
end;
$$;

revoke all on function public.resolve_affiliate_redirect(uuid) from public, anon, authenticated;
grant execute on function public.resolve_affiliate_redirect(uuid) to service_role;
