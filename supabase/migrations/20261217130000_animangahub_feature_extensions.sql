-- AnimangaHub feature extensions.
-- Creates new tables only. No existing table, policy or row is altered.
-- No foreign keys to existing tables are added in this migration.

create table if not exists public.shop_product_details (
  product_id uuid primary key,
  brand text,
  featured boolean not null default false,
  age_suitability_confirmed boolean not null default false,
  related_work_ids uuid[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.shop_link_metadata (
  link_id uuid primary key,
  product_identifier text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.affiliate_program_tracking (
  program_id uuid primary key,
  tracking_parameter text not null
    check (tracking_parameter ~ '^[A-Za-z0-9_-]{1,64}$'),
  updated_at timestamptz not null default now()
);

create table if not exists public.shop_click_daily_aggregates (
  aggregate_date date not null,
  product_id uuid not null,
  link_id uuid not null,
  clicks bigint not null default 0 check (clicks >= 0),
  updated_at timestamptz not null default now(),
  primary key (aggregate_date, link_id)
);


create table if not exists public.affiliate_redirect_auth (
  id uuid primary key default gen_random_uuid(),
  secret_id uuid not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.affiliate_redirect_auth enable row level security;
drop policy if exists "owner manages affiliate redirect auth" on public.affiliate_redirect_auth;
create policy "owner manages affiliate redirect auth"
on public.affiliate_redirect_auth for all to authenticated
using (private.is_owner()) with check (private.is_owner());
grant all on public.affiliate_redirect_auth to authenticated, service_role;

create table if not exists public.affiliate_retailer_verifications (
  retailer_domain text primary key,
  retailer_type text not null
    check (retailer_type in ('official_retailer','publisher_store','brand_store')),
  evidence_url text not null,
  evidence_note text,
  active boolean not null default false,
  verified_by uuid,
  verified_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.work_ratings (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  rating numeric(5,2) not null check (rating >= 0),
  rating_scale text not null,
  source_label text not null,
  source_url text,
  checked_at timestamptz not null,
  status text not null default 'draft'
    check (status in ('draft','published','removed')),
  created_at timestamptz not null default now(),
  unique (work_id, source_label)
);

create table if not exists public.work_spoiler_content (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  content text not null,
  spoiler_label text not null,
  status text not null default 'draft'
    check (status in ('draft','published','removed')),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.shop_product_details enable row level security;
alter table public.shop_link_metadata enable row level security;
alter table public.affiliate_program_tracking enable row level security;
alter table public.shop_click_daily_aggregates enable row level security;
alter table public.affiliate_retailer_verifications enable row level security;
alter table public.work_ratings enable row level security;
alter table public.work_spoiler_content enable row level security;

drop policy if exists "published shop product details are public" on public.shop_product_details;
create policy "published shop product details are public"
on public.shop_product_details for select to anon, authenticated
using (
  exists (
    select 1 from public.shop_products p
    where p.id = product_id
      and p.status = 'published'
      and p.age_suitability <> 'adult'
  )
);

drop policy if exists "catalogue staff manage shop product details" on public.shop_product_details;
create policy "catalogue staff manage shop product details"
on public.shop_product_details for all to authenticated
using (private.can_manage_catalog())
with check (private.can_manage_catalog());

drop policy if exists "catalogue staff manage shop link metadata" on public.shop_link_metadata;
create policy "catalogue staff manage shop link metadata"
on public.shop_link_metadata for all to authenticated
using (private.can_manage_catalog())
with check (private.can_manage_catalog());

drop policy if exists "owner manages affiliate tracking parameters" on public.affiliate_program_tracking;
create policy "owner manages affiliate tracking parameters"
on public.affiliate_program_tracking for all to authenticated
using (private.is_owner())
with check (private.is_owner());

drop policy if exists "admins read aggregated shop clicks" on public.shop_click_daily_aggregates;
create policy "admins read aggregated shop clicks"
on public.shop_click_daily_aggregates for select to authenticated
using (private.can_administer());

drop policy if exists "service role writes aggregated shop clicks" on public.shop_click_daily_aggregates;
create policy "service role writes aggregated shop clicks"
on public.shop_click_daily_aggregates for all to service_role
using (true) with check (true);

drop policy if exists "owner manages retailer verifications" on public.affiliate_retailer_verifications;
create policy "owner manages retailer verifications"
on public.affiliate_retailer_verifications for all to authenticated
using (private.is_owner())
with check (private.is_owner());

drop policy if exists "published work ratings are public" on public.work_ratings;
create policy "published work ratings are public"
on public.work_ratings for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1 from public.works w
    where w.id = work_id
      and w.publication_state = 'published'
      and w.is_adult = false
  )
);

drop policy if exists "catalogue staff manage work ratings" on public.work_ratings;
create policy "catalogue staff manage work ratings"
on public.work_ratings for all to authenticated
using (private.can_manage_catalog())
with check (private.can_manage_catalog());

drop policy if exists "published work spoilers are public" on public.work_spoiler_content;
create policy "published work spoilers are public"
on public.work_spoiler_content for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1 from public.works w
    where w.id = work_id
      and w.publication_state = 'published'
      and w.is_adult = false
  )
);

drop policy if exists "catalogue staff manage work spoilers" on public.work_spoiler_content;
create policy "catalogue staff manage work spoilers"
on public.work_spoiler_content for all to authenticated
using (private.can_manage_catalog())
with check (private.can_manage_catalog());

grant select on public.shop_product_details, public.work_ratings, public.work_spoiler_content to anon, authenticated;
grant select, insert, update, delete on public.shop_product_details, public.work_ratings, public.work_spoiler_content to authenticated;
grant select, insert, update, delete on public.shop_link_metadata, public.affiliate_retailer_verifications, public.affiliate_program_tracking to authenticated;
grant select on public.shop_click_daily_aggregates to authenticated;
grant all on public.shop_click_daily_aggregates to service_role;

-- Service-only resolver. It returns the affiliate tag only to the redirect Worker.
-- Clicks are aggregated by day and link; no IP, user ID or raw click event is stored.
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
  v_headers jsonb;
  v_expected_secret text;
  v_provided_secret text;
begin
  v_headers := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  v_provided_secret := coalesce(v_headers->>'x-redirect-secret', '');
  select ds.decrypted_secret into v_expected_secret
  from public.affiliate_redirect_auth a
  join vault.decrypted_secrets ds on ds.id = a.secret_id
  where a.active = true
  order by a.created_at desc
  limit 1;
  if v_expected_secret is null or v_provided_secret is distinct from v_expected_secret then
    raise exception using errcode = '42501', message = 'Forbidden';
  end if;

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
grant execute on function public.resolve_affiliate_redirect(uuid) to anon, service_role;

-- The trusted Edge Function verifies the owner identity before calling this service-only function.
create or replace function public.store_affiliate_secret(
  p_program_id uuid,
  p_tag_value text,
  p_tracking_parameter text
)
returns void
language plpgsql
security definer
set search_path = public, vault, pg_temp
as $$
declare
  v_secret_id uuid;
begin
  if p_tag_value is null or length(trim(p_tag_value)) = 0
     or p_tracking_parameter is null
     or p_tracking_parameter !~ '^[A-Za-z0-9_-]{1,64}$' then
    raise exception 'Invalid affiliate tag settings';
  end if;
  if not exists (select 1 from public.affiliate_programs where id = p_program_id) then
    raise exception 'Affiliate programme not found';
  end if;

  select nullif(tag_value_secret_ref, '')::uuid into v_secret_id
  from public.affiliate_programs where id = p_program_id;

  if v_secret_id is null then
    v_secret_id := vault.create_secret(
      p_tag_value,
      'affiliate_program_' || p_program_id::text,
      'Affiliate tracking tag for Animangahub programme',
      null
    );
  else
    perform vault.update_secret(v_secret_id, p_tag_value, null, null, null);
  end if;

  update public.affiliate_programs
    set tag_value_secret_ref = v_secret_id::text, updated_at = now()
    where id = p_program_id;

  insert into public.affiliate_program_tracking(program_id, tracking_parameter, updated_at)
  values (p_program_id, p_tracking_parameter, now())
  on conflict (program_id) do update
    set tracking_parameter = excluded.tracking_parameter, updated_at = now();
end;
$$;

revoke all on function public.store_affiliate_secret(uuid, text, text) from public, anon, authenticated;
grant execute on function public.store_affiliate_secret(uuid, text, text) to service_role;


-- Public-safe projection: only domains already approved by the owner are exposed.
-- The evidence URL and internal notes remain owner-only in the base table.
create or replace view public.verified_retailer_domains
with (security_barrier = true)
as
select retailer_domain
from public.affiliate_retailer_verifications
where active = true;

grant select on public.verified_retailer_domains to anon, authenticated;


-- Public-safe active programme projection. It never exposes the affiliate tag or Vault reference.
create or replace view public.verified_affiliate_programs
with (security_barrier = true)
as
select a.id, a.name, a.retailer_domain, a.status,
       (a.tag_value_secret_ref is not null and t.tracking_parameter is not null) as tag_configured
from public.affiliate_programs a
join public.affiliate_program_tracking t on t.program_id = a.id
where a.status = 'approved';

grant select on public.verified_affiliate_programs to anon, authenticated;


-- Audit all editorial/administrative mutations on new feature tables.
create or replace function private.audit_animangahub_feature_mutation()
returns trigger
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_before jsonb;
  v_after jsonb;
  v_row jsonb;
  v_entity_id text;
  v_actor_email text;
begin
  if tg_op = 'INSERT' then
    v_after := to_jsonb(new);
    v_row := v_after;
  elsif tg_op = 'UPDATE' then
    v_before := to_jsonb(old);
    v_after := to_jsonb(new);
    v_row := v_after;
  else
    v_before := to_jsonb(old);
    v_row := v_before;
  end if;

  v_entity_id := coalesce(
    v_row->>'id',
    v_row->>'product_id',
    v_row->>'link_id',
    v_row->>'program_id',
    v_row->>'retailer_domain',
    v_row->>'work_id'
  );
  v_actor_email := coalesce(auth.jwt()->>'email', 'system');

  insert into public.audit_log(actor_id, actor_email, action, entity_type, entity_id, before_data, after_data)
  values (
    auth.uid(),
    v_actor_email,
    lower(tg_op),
    tg_table_name,
    v_entity_id,
    v_before,
    v_after
  );

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke all on function private.audit_animangahub_feature_mutation() from public, anon, authenticated;

drop trigger if exists audit_animangahub_feature_mutation on public.shop_product_details;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.shop_product_details
for each row execute function private.audit_animangahub_feature_mutation();

drop trigger if exists audit_animangahub_feature_mutation on public.shop_link_metadata;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.shop_link_metadata
for each row execute function private.audit_animangahub_feature_mutation();

drop trigger if exists audit_animangahub_feature_mutation on public.affiliate_program_tracking;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.affiliate_program_tracking
for each row execute function private.audit_animangahub_feature_mutation();

drop trigger if exists audit_animangahub_feature_mutation on public.affiliate_retailer_verifications;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.affiliate_retailer_verifications
for each row execute function private.audit_animangahub_feature_mutation();

drop trigger if exists audit_animangahub_feature_mutation on public.work_ratings;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.work_ratings
for each row execute function private.audit_animangahub_feature_mutation();

drop trigger if exists audit_animangahub_feature_mutation on public.work_spoiler_content;
create trigger audit_animangahub_feature_mutation after insert or update or delete on public.work_spoiler_content
for each row execute function private.audit_animangahub_feature_mutation();
