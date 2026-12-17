-- AnimangaHub feature extensions.
-- Adds only new tables. Existing tables, policies and data are not altered.
-- No foreign keys to existing tables are introduced in this migration.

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
  tracking_parameter text,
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

create table if not exists public.affiliate_retailer_verifications (
  retailer_domain text primary key,
  retailer_type text not null check (retailer_type in ('official_retailer','publisher_store','brand_store')),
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
  status text not null default 'draft' check (status in ('draft','published','removed')),
  created_at timestamptz not null default now(),
  unique (work_id, source_label)
);

create table if not exists public.work_spoiler_content (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null,
  content text not null,
  spoiler_label text not null,
  status text not null default 'draft' check (status in ('draft','published','removed')),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.shop_product_details enable row level security;
alter table public.shop_link_metadata enable row level security;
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
    where p.id = product_id and p.status = 'published'
      and p.age_suitability <> 'adult'
  )
);

drop policy if exists "catalogue staff manage shop product details" on public.shop_product_details;
create policy "catalogue staff manage shop product details"
on public.shop_product_details for all to authenticated
using (private.can_manage_catalog())
with check (private.can_manage_catalog());

drop policy if exists "owner manages shop link metadata" on public.shop_link_metadata;
create policy "owner manages shop link metadata"
on public.shop_link_metadata for all to authenticated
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
grant select, insert, update, delete on public.shop_link_metadata, public.affiliate_retailer_verifications to authenticated;
grant select on public.shop_click_daily_aggregates to authenticated;
grant all on public.shop_click_daily_aggregates to service_role;
