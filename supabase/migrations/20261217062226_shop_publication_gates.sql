-- Enforce every public Shop publication gate at the database policy layer.
create or replace function private.is_approved_affiliate_program(program_uuid uuid)
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$
 select exists(
  select 1 from public.affiliate_programs a
  where a.id=program_uuid and a.status='approved'
    and a.terms_reviewed_at between now()-interval '90 days' and now()
    and a.tag_value_secret_ref is not null
 );
$$;
create or replace function private.has_publishable_shop_product(product_uuid uuid)
returns boolean language sql stable security definer
set search_path = public, private, pg_temp
as $$
 select exists(
  select 1
  from public.shop_products p
  join public.shop_categories c on c.id=p.category_id and c.active=true
  join public.images i on i.id=p.image_id and i.permission_status='approved'
  join public.shop_product_links l on l.product_id=p.id and l.status='active'
  join public.affiliate_programs a on a.id=l.program_id
  where p.id=product_uuid and p.status='published'
    and p.age_suitability in ('general','teen')
    and (p.manual_price is null or p.price_checked_at between now()-interval '30 days' and now())
    and private.is_approved_affiliate_program(l.program_id)
    and a.tag_value_secret_ref is not null
    and lower(substring(l.destination_url from '^https://([^/]+)'))=lower(l.retailer_domain)
    and coalesce((select btrim(value #>> '{}') from public.site_settings where key='affiliate_disclosure' and is_public=true),'')<>''
 );
$$;
revoke all on function private.has_publishable_shop_product(uuid) from public;
grant execute on function private.has_publishable_shop_product(uuid) to anon,authenticated;
drop policy if exists "public published shop products" on public.shop_products;
create policy "public published shop products" on public.shop_products for select to anon,authenticated using (private.has_publishable_shop_product(id));
drop policy if exists "public active shop links" on public.shop_product_links;
create policy "public active shop links" on public.shop_product_links for select to anon,authenticated using (status='active' and private.has_publishable_shop_product(product_id));
drop policy if exists "public active shop categories" on public.shop_categories;
create policy "public active shop categories" on public.shop_categories for select to anon,authenticated using (active=true and exists(select 1 from public.shop_products p where p.category_id=shop_categories.id and private.has_publishable_shop_product(p.id)));
