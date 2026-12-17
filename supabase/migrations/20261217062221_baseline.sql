-- Animangahub baseline schema snapshot generated from applied Supabase foundation.
-- Rebuilds schema, RLS, policies, functions, indexes, grants and safe seed rows.
create schema if not exists private; create schema if not exists extensions; create extension if not exists pg_trgm with schema extensions; create extension if not exists unaccent with schema extensions; grant usage on schema private to anon, authenticated; grant usage on schema extensions to anon, authenticated;

create table if not exists public.profiles (user_id uuid not null, email text, display_name text, avatar_url text, role text default 'viewer'::text not null, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.works (id uuid default gen_random_uuid() not null, slug text not null, canonical_title text not null, native_title text, description text, original_blurb text, blurb_reviewed boolean default false not null, blurb_ai_generated boolean default false not null, spoiler_risk text default 'none'::text not null, work_type text not null, format text, status text, publication_year integer, season text, season_year integer, origin_language text, age_rating text, is_adult boolean default false not null, publication_state text default 'draft'::text not null, featured boolean default false not null, source_primary text, popularity_score numeric, search_document tsvector generated always as (((setweight(to_tsvector('simple'::regconfig, COALESCE(canonical_title, ''::text)), 'A'::"char") || setweight(to_tsvector('simple'::regconfig, COALESCE(native_title, ''::text)), 'B'::"char")) || setweight(to_tsvector('simple'::regconfig, COALESCE(description, ''::text)), 'C'::"char"))) stored, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.editions (id uuid default gen_random_uuid() not null, work_id uuid not null, edition_title text, edition_type text, language text, publisher_id uuid, isbn10 text, isbn13 text, publication_date date, edition_number text, metadata jsonb default '{}'::jsonb not null, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.work_relations (id uuid default gen_random_uuid() not null, from_work_id uuid not null, to_work_id uuid not null, relation_type text not null, created_at timestamp with time zone default now() not null);

create table if not exists public.alt_titles (id uuid default gen_random_uuid() not null, work_id uuid not null, title text not null, language text, title_type text, source_key text, created_at timestamp with time zone default now() not null);

create table if not exists public.external_ids (id uuid default gen_random_uuid() not null, work_id uuid not null, source_key text not null, external_id text not null, external_url text, created_at timestamp with time zone default now() not null);

create table if not exists public.people (id uuid default gen_random_uuid() not null, slug text, name text not null, native_name text, biography text, image_id uuid, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.work_people (work_id uuid not null, person_id uuid not null, role text not null, character_name text);

create table if not exists public.studios_publishers (id uuid default gen_random_uuid() not null, slug text, name text not null, entity_type text not null, website_url text, country text, created_at timestamp with time zone default now() not null);

create table if not exists public.work_studios_publishers (work_id uuid not null, entity_id uuid not null, role text default 'publisher'::text not null);

create table if not exists public.characters (id uuid default gen_random_uuid() not null, slug text, name text not null, native_name text, description text, image_id uuid, created_at timestamp with time zone default now() not null);

create table if not exists public.work_characters (work_id uuid not null, character_id uuid not null, role text, voice_person_id uuid);

create table if not exists public.genres (id uuid default gen_random_uuid() not null, name text not null, slug text not null);

create table if not exists public.tags (id uuid default gen_random_uuid() not null, name text not null, slug text not null, category text);

create table if not exists public.work_genres (work_id uuid not null, genre_id uuid not null);

create table if not exists public.work_tags (work_id uuid not null, tag_id uuid not null);

create table if not exists public.episodes (id uuid default gen_random_uuid() not null, work_id uuid not null, episode_number numeric, title text, air_date date, runtime_minutes integer, official_url text, created_at timestamp with time zone default now() not null);

create table if not exists public.chapters (id uuid default gen_random_uuid() not null, work_id uuid not null, edition_id uuid, chapter_number numeric, volume_number numeric, title text, release_date date, official_url text, created_at timestamp with time zone default now() not null);

create table if not exists public.volumes (id uuid default gen_random_uuid() not null, work_id uuid not null, edition_id uuid, volume_number numeric, title text, publication_date date, isbn13 text, official_url text, created_at timestamp with time zone default now() not null);

create table if not exists public.trailers (id uuid default gen_random_uuid() not null, work_id uuid not null, provider text not null, video_id text not null, title text, thumbnail_url text, official_channel boolean default false not null, created_at timestamp with time zone default now() not null);

create table if not exists public.availability (id uuid default gen_random_uuid() not null, work_id uuid not null, provider_name text not null, provider_domain text not null, destination_url text not null, country_code character(2) not null, availability_type text not null, verified boolean default false not null, verified_at timestamp with time zone, last_checked_at timestamp with time zone, source_key text, created_at timestamp with time zone default now() not null);

create table if not exists public.images (id uuid default gen_random_uuid() not null, work_id uuid, person_id uuid, character_id uuid, storage_path text, source_url text, source_key text, license_name text, license_url text, attribution text, permission_reference text, permission_status text default 'unknown'::text not null, width integer, height integer, mime_type text, is_primary boolean default false not null, created_at timestamp with time zone default now() not null);

create table if not exists public.image_takedowns (id uuid default gen_random_uuid() not null, image_id uuid not null, reason text not null, requested_by text, status text default 'open'::text not null, created_at timestamp with time zone default now() not null, resolved_at timestamp with time zone);

create table if not exists public.source_configs (source_key text not null, display_name text not null, status text default 'off'::text not null, enabled boolean default false not null, feature_flags jsonb default '{}'::jsonb not null, license_url text, license_evidence_ref text, license_verified_at timestamp with time zone, commercial_allowed boolean default false not null, attribution_text text, requests_per_second numeric, max_daily_requests integer, owner_notes text, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.source_snapshots (id uuid default gen_random_uuid() not null, source_key text not null, external_id text not null, content_hash text not null, fetched_at timestamp with time zone default now() not null, expires_at timestamp with time zone, payload jsonb default '{}'::jsonb not null);

create table if not exists public.field_provenance (id uuid default gen_random_uuid() not null, work_id uuid not null, field_name text not null, source_key text not null, source_record_id text, confidence numeric, reviewed_by uuid, reviewed_at timestamp with time zone, created_at timestamp with time zone default now() not null);

create table if not exists public.sync_jobs (id uuid default gen_random_uuid() not null, source_key text not null, job_type text not null, status text default 'queued'::text not null, cursor jsonb, items_seen integer default 0 not null, items_changed integer default 0 not null, error_count integer default 0 not null, started_at timestamp with time zone, finished_at timestamp with time zone, created_at timestamp with time zone default now() not null);

create table if not exists public.sync_errors (id uuid default gen_random_uuid() not null, job_id uuid, source_key text not null, error_code text, message text not null, context jsonb default '{}'::jsonb not null, created_at timestamp with time zone default now() not null);

create table if not exists public.review_queue (id uuid default gen_random_uuid() not null, item_type text not null, candidate_payload jsonb not null, matched_work_id uuid, confidence numeric, reason text, status text default 'pending'::text not null, reviewed_by uuid, reviewed_at timestamp with time zone, created_at timestamp with time zone default now() not null);

create table if not exists public.takedown_requests (id uuid default gen_random_uuid() not null, requester_name text not null, requester_email text not null, target_url text, work_id uuid, image_id uuid, description text not null, status text default 'open'::text not null, legal_agent_placeholder boolean default true not null, created_at timestamp with time zone default now() not null, resolved_at timestamp with time zone);

create table if not exists public.audit_log (id uuid default gen_random_uuid() not null, actor_id uuid, actor_email text, action text not null, entity_type text, entity_id text, before_data jsonb, after_data jsonb, created_at timestamp with time zone default now() not null);

create table if not exists public.affiliate_programs (id uuid default gen_random_uuid() not null, name text not null, retailer_domain text not null, terms_url text not null, status text default 'unconfirmed'::text not null, approval_reference text, tag_value_secret_ref text, terms_reviewed_at timestamp with time zone, disclosure_text text, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.shop_categories (id uuid default gen_random_uuid() not null, name text not null, slug text not null, sort_order integer default 100 not null, active boolean default true not null);

create table if not exists public.shop_products (id uuid default gen_random_uuid() not null, slug text not null, title text not null, description text, category_id uuid, image_id uuid, age_suitability text default 'unknown'::text not null, status text default 'draft'::text not null, manual_price numeric, currency character(3), price_checked_at timestamp with time zone, created_at timestamp with time zone default now() not null, updated_at timestamp with time zone default now() not null);

create table if not exists public.shop_product_links (id uuid default gen_random_uuid() not null, product_id uuid not null, program_id uuid not null, retailer_domain text not null, destination_url text not null, status text default 'inactive'::text not null, last_checked_at timestamp with time zone, created_at timestamp with time zone default now() not null);

create table if not exists public.shop_clicks (id uuid default gen_random_uuid() not null, link_id uuid not null, clicked_at timestamp with time zone default now() not null, rounded_hour timestamp with time zone default date_trunc('hour'::text, now()) not null, referrer_path text, coarse_country character(2));

create table if not exists public.site_settings (key text not null, value jsonb not null, is_public boolean default false not null, updated_at timestamp with time zone default now() not null);

alter table public.profiles add constraint profiles_role_check CHECK ((role = ANY (ARRAY['viewer'::text, 'editor'::text, 'admin'::text, 'owner'::text])));

alter table public.profiles add constraint profiles_pkey PRIMARY KEY (user_id);

alter table public.profiles add constraint profiles_email_key UNIQUE (email);

alter table public.profiles add constraint profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

alter table public.works add constraint works_spoiler_risk_check CHECK ((spoiler_risk = ANY (ARRAY['none'::text, 'low'::text, 'high'::text])));

alter table public.works add constraint works_work_type_check CHECK ((work_type = ANY (ARRAY['anime'::text, 'manga'::text, 'manhwa'::text, 'manhua'::text, 'comic'::text, 'novel'::text, 'light_novel'::text, 'web_novel'::text])));

alter table public.works add constraint works_publication_state_check CHECK ((publication_state = ANY (ARRAY['draft'::text, 'review'::text, 'published'::text, 'removed'::text])));

alter table public.works add constraint works_pkey PRIMARY KEY (id);

alter table public.works add constraint works_slug_key UNIQUE (slug);

alter table public.editions add constraint editions_pkey PRIMARY KEY (id);

alter table public.editions add constraint editions_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_relations add constraint work_relations_check CHECK ((from_work_id <> to_work_id));

alter table public.work_relations add constraint work_relations_pkey PRIMARY KEY (id);

alter table public.work_relations add constraint work_relations_from_work_id_to_work_id_relation_type_key UNIQUE (from_work_id, to_work_id, relation_type);

alter table public.work_relations add constraint work_relations_from_work_id_fkey FOREIGN KEY (from_work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_relations add constraint work_relations_to_work_id_fkey FOREIGN KEY (to_work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.alt_titles add constraint alt_titles_pkey PRIMARY KEY (id);

alter table public.alt_titles add constraint alt_titles_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.external_ids add constraint external_ids_pkey PRIMARY KEY (id);

alter table public.external_ids add constraint external_ids_source_key_external_id_key UNIQUE (source_key, external_id);

alter table public.external_ids add constraint external_ids_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.people add constraint people_pkey PRIMARY KEY (id);

alter table public.people add constraint people_slug_key UNIQUE (slug);

alter table public.work_people add constraint work_people_pkey PRIMARY KEY (work_id, person_id, role);

alter table public.work_people add constraint work_people_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_people add constraint work_people_person_id_fkey FOREIGN KEY (person_id) REFERENCES people(id) ON DELETE CASCADE;

alter table public.studios_publishers add constraint studios_publishers_entity_type_check CHECK ((entity_type = ANY (ARRAY['studio'::text, 'publisher'::text, 'imprint'::text, 'label'::text])));

alter table public.studios_publishers add constraint studios_publishers_pkey PRIMARY KEY (id);

alter table public.studios_publishers add constraint studios_publishers_slug_key UNIQUE (slug);

alter table public.work_studios_publishers add constraint work_studios_publishers_pkey PRIMARY KEY (work_id, entity_id, role);

alter table public.work_studios_publishers add constraint work_studios_publishers_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_studios_publishers add constraint work_studios_publishers_entity_id_fkey FOREIGN KEY (entity_id) REFERENCES studios_publishers(id) ON DELETE CASCADE;

alter table public.characters add constraint characters_pkey PRIMARY KEY (id);

alter table public.characters add constraint characters_slug_key UNIQUE (slug);

alter table public.work_characters add constraint work_characters_pkey PRIMARY KEY (work_id, character_id);

alter table public.work_characters add constraint work_characters_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_characters add constraint work_characters_character_id_fkey FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE;

alter table public.work_characters add constraint work_characters_voice_person_id_fkey FOREIGN KEY (voice_person_id) REFERENCES people(id) ON DELETE SET NULL;

alter table public.genres add constraint genres_pkey PRIMARY KEY (id);

alter table public.genres add constraint genres_name_key UNIQUE (name);

alter table public.genres add constraint genres_slug_key UNIQUE (slug);

alter table public.tags add constraint tags_pkey PRIMARY KEY (id);

alter table public.tags add constraint tags_name_key UNIQUE (name);

alter table public.tags add constraint tags_slug_key UNIQUE (slug);

alter table public.work_genres add constraint work_genres_pkey PRIMARY KEY (work_id, genre_id);

alter table public.work_genres add constraint work_genres_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_genres add constraint work_genres_genre_id_fkey FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE;

alter table public.work_tags add constraint work_tags_pkey PRIMARY KEY (work_id, tag_id);

alter table public.work_tags add constraint work_tags_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.work_tags add constraint work_tags_tag_id_fkey FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE;

alter table public.episodes add constraint episodes_pkey PRIMARY KEY (id);

alter table public.episodes add constraint episodes_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.chapters add constraint chapters_pkey PRIMARY KEY (id);

alter table public.chapters add constraint chapters_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.chapters add constraint chapters_edition_id_fkey FOREIGN KEY (edition_id) REFERENCES editions(id) ON DELETE SET NULL;

alter table public.volumes add constraint volumes_pkey PRIMARY KEY (id);

alter table public.volumes add constraint volumes_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.volumes add constraint volumes_edition_id_fkey FOREIGN KEY (edition_id) REFERENCES editions(id) ON DELETE SET NULL;

alter table public.trailers add constraint trailers_pkey PRIMARY KEY (id);

alter table public.trailers add constraint trailers_provider_video_id_key UNIQUE (provider, video_id);

alter table public.trailers add constraint trailers_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.availability add constraint availability_pkey PRIMARY KEY (id);

alter table public.availability add constraint availability_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.images add constraint images_permission_status_check CHECK ((permission_status = ANY (ARRAY['unknown'::text, 'pending'::text, 'approved'::text, 'rejected'::text, 'revoked'::text])));

alter table public.images add constraint images_pkey PRIMARY KEY (id);

alter table public.images add constraint images_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.images add constraint images_person_id_fkey FOREIGN KEY (person_id) REFERENCES people(id) ON DELETE CASCADE;

alter table public.images add constraint images_character_id_fkey FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE;

alter table public.image_takedowns add constraint image_takedowns_pkey PRIMARY KEY (id);

alter table public.image_takedowns add constraint image_takedowns_image_id_fkey FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE;

alter table public.source_configs add constraint source_configs_status_check CHECK ((status = ANY (ARRAY['off'::text, 'conditional'::text, 'manual_lookup'::text, 'enabled'::text, 'paused'::text, 'blocked'::text])));

alter table public.source_configs add constraint source_configs_pkey PRIMARY KEY (source_key);

alter table public.source_snapshots add constraint source_snapshots_pkey PRIMARY KEY (id);

alter table public.source_snapshots add constraint source_snapshots_source_key_external_id_content_hash_key UNIQUE (source_key, external_id, content_hash);

alter table public.source_snapshots add constraint source_snapshots_source_key_fkey FOREIGN KEY (source_key) REFERENCES source_configs(source_key);

alter table public.field_provenance add constraint field_provenance_pkey PRIMARY KEY (id);

alter table public.field_provenance add constraint field_provenance_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE CASCADE;

alter table public.field_provenance add constraint field_provenance_source_key_fkey FOREIGN KEY (source_key) REFERENCES source_configs(source_key);

alter table public.field_provenance add constraint field_provenance_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES auth.users(id) ON DELETE SET NULL;

alter table public.sync_jobs add constraint sync_jobs_pkey PRIMARY KEY (id);

alter table public.sync_jobs add constraint sync_jobs_source_key_fkey FOREIGN KEY (source_key) REFERENCES source_configs(source_key);

alter table public.sync_errors add constraint sync_errors_pkey PRIMARY KEY (id);

alter table public.sync_errors add constraint sync_errors_job_id_fkey FOREIGN KEY (job_id) REFERENCES sync_jobs(id) ON DELETE CASCADE;

alter table public.sync_errors add constraint sync_errors_source_key_fkey FOREIGN KEY (source_key) REFERENCES source_configs(source_key);

alter table public.review_queue add constraint review_queue_pkey PRIMARY KEY (id);

alter table public.review_queue add constraint review_queue_matched_work_id_fkey FOREIGN KEY (matched_work_id) REFERENCES works(id) ON DELETE SET NULL;

alter table public.review_queue add constraint review_queue_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES auth.users(id) ON DELETE SET NULL;

alter table public.takedown_requests add constraint takedown_requests_pkey PRIMARY KEY (id);

alter table public.takedown_requests add constraint takedown_requests_work_id_fkey FOREIGN KEY (work_id) REFERENCES works(id) ON DELETE SET NULL;

alter table public.takedown_requests add constraint takedown_requests_image_id_fkey FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE SET NULL;

alter table public.audit_log add constraint audit_log_pkey PRIMARY KEY (id);

alter table public.audit_log add constraint audit_log_actor_id_fkey FOREIGN KEY (actor_id) REFERENCES auth.users(id) ON DELETE SET NULL;

alter table public.affiliate_programs add constraint affiliate_programs_status_check CHECK ((status = ANY (ARRAY['unconfirmed'::text, 'pending'::text, 'approved'::text, 'paused'::text, 'rejected'::text])));

alter table public.affiliate_programs add constraint affiliate_programs_pkey PRIMARY KEY (id);

alter table public.shop_categories add constraint shop_categories_pkey PRIMARY KEY (id);

alter table public.shop_categories add constraint shop_categories_name_key UNIQUE (name);

alter table public.shop_categories add constraint shop_categories_slug_key UNIQUE (slug);

alter table public.shop_products add constraint shop_products_status_check CHECK ((status = ANY (ARRAY['draft'::text, 'review'::text, 'published'::text, 'archived'::text])));

alter table public.shop_products add constraint shop_products_pkey PRIMARY KEY (id);

alter table public.shop_products add constraint shop_products_slug_key UNIQUE (slug);

alter table public.shop_products add constraint shop_products_category_id_fkey FOREIGN KEY (category_id) REFERENCES shop_categories(id) ON DELETE SET NULL;

alter table public.shop_products add constraint shop_products_image_id_fkey FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE SET NULL;

alter table public.shop_product_links add constraint shop_product_links_pkey PRIMARY KEY (id);

alter table public.shop_product_links add constraint shop_product_links_product_id_fkey FOREIGN KEY (product_id) REFERENCES shop_products(id) ON DELETE CASCADE;

alter table public.shop_product_links add constraint shop_product_links_program_id_fkey FOREIGN KEY (program_id) REFERENCES affiliate_programs(id) ON DELETE RESTRICT;

alter table public.shop_clicks add constraint shop_clicks_pkey PRIMARY KEY (id);

alter table public.shop_clicks add constraint shop_clicks_link_id_fkey FOREIGN KEY (link_id) REFERENCES shop_product_links(id) ON DELETE CASCADE;

alter table public.site_settings add constraint site_settings_pkey PRIMARY KEY (key);

CREATE INDEX IF NOT EXISTS works_search_document_idx ON public.works USING gin (search_document);

CREATE INDEX IF NOT EXISTS works_title_trgm_idx ON public.works USING gin (canonical_title gin_trgm_ops);

CREATE INDEX IF NOT EXISTS works_public_browse_idx ON public.works USING btree (work_type, publication_state, is_adult, publication_year DESC);

CREATE INDEX IF NOT EXISTS alt_titles_trgm_idx ON public.alt_titles USING gin (title gin_trgm_ops);

CREATE INDEX IF NOT EXISTS external_ids_lookup_idx ON public.external_ids USING btree (source_key, external_id);

CREATE INDEX IF NOT EXISTS availability_lookup_idx ON public.availability USING btree (work_id, country_code, verified, last_checked_at DESC);

CREATE INDEX IF NOT EXISTS review_queue_pending_idx ON public.review_queue USING btree (status, created_at);

CREATE INDEX IF NOT EXISTS sync_jobs_status_idx ON public.sync_jobs USING btree (status, created_at DESC);

CREATE INDEX IF NOT EXISTS shop_products_public_idx ON public.shop_products USING btree (status, category_id);

CREATE INDEX IF NOT EXISTS shop_clicks_rounded_idx ON public.shop_clicks USING btree (rounded_hour);

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
 RETURNS event_trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  cmd record;
  tbl name;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        SELECT c.relname INTO tbl FROM pg_catalog.pg_class c WHERE c.oid = cmd.objid;
        EXECUTE format('alter table if exists %I.%I enable row level security', cmd.schema_name, tbl);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$


CREATE OR REPLACE FUNCTION public.set_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public', 'pg_temp'
AS $function$
begin new.updated_at = now(); return new; end; $function$


CREATE OR REPLACE FUNCTION private.is_owner()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$ select coalesce(auth.jwt()->>'email','') = 'rohitbaswaraj@gmail.com' $function$


CREATE OR REPLACE FUNCTION private.current_app_role()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$ select case when public.is_owner() then 'owner' else coalesce((select p.role from public.profiles p where p.user_id=auth.uid()),'viewer') end $function$


CREATE OR REPLACE FUNCTION private.can_manage_catalog()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$ select public.current_app_role() in ('owner','admin','editor') $function$


CREATE OR REPLACE FUNCTION private.can_administer()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$ select public.current_app_role() in ('owner','admin') $function$


CREATE OR REPLACE FUNCTION private.bootstrap_profile()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
 insert into public.profiles(user_id,email,role)
 values(new.id,new.email,case when lower(coalesce(new.email,''))='rohitbaswaraj@gmail.com' then 'owner' else 'viewer' end)
 on conflict(user_id) do update set email=excluded.email;
 return new;
end; $function$


CREATE OR REPLACE FUNCTION public.search_works(search_query text, result_limit integer DEFAULT 10)
 RETURNS SETOF works
 LANGUAGE sql
 STABLE
 SET search_path TO 'public', 'extensions', 'pg_temp'
AS $function$
 select w.* from public.works w
 where w.publication_state='published' and not w.is_adult
 and (w.search_document @@ websearch_to_tsquery('simple',coalesce(search_query,'')) or w.canonical_title % search_query)
 order by ts_rank(w.search_document,websearch_to_tsquery('simple',coalesce(search_query,''))) desc
 limit least(greatest(result_limit,1),30)
$function$


CREATE OR REPLACE FUNCTION private.is_approved_affiliate_program(program_uuid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$ select exists(select 1 from public.affiliate_programs a where a.id=program_uuid and a.status='approved') $function$


CREATE OR REPLACE FUNCTION private.assign_user_role(target_user uuid, new_role text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'pg_temp'
AS $function$
begin
 if not private.is_owner() then raise exception 'owner access required' using errcode='42501'; end if;
 if new_role not in ('viewer','editor','admin') then raise exception 'invalid role'; end if;
 if target_user = auth.uid() and new_role <> 'owner' then
   update public.profiles set role=new_role where user_id=target_user;
 else
   update public.profiles set role=new_role where user_id=target_user;
 end if;
 if not found then raise exception 'profile not found'; end if;
 insert into public.audit_log(actor_id,actor_email,action,entity_type,entity_id,after_data)
 values(auth.uid(),auth.jwt()->>'email','role.assigned','profile',target_user::text,jsonb_build_object('role',new_role));
end; $function$


CREATE TRIGGER on_auth_user_created_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION private.bootstrap_profile();

alter table public.affiliate_programs enable row level security;

alter table public.alt_titles enable row level security;

alter table public.audit_log enable row level security;

alter table public.availability enable row level security;

alter table public.chapters enable row level security;

alter table public.characters enable row level security;

alter table public.editions enable row level security;

alter table public.episodes enable row level security;

alter table public.external_ids enable row level security;

alter table public.field_provenance enable row level security;

alter table public.genres enable row level security;

alter table public.image_takedowns enable row level security;

alter table public.images enable row level security;

alter table public.people enable row level security;

alter table public.profiles enable row level security;

alter table public.review_queue enable row level security;

alter table public.shop_categories enable row level security;

alter table public.shop_clicks enable row level security;

alter table public.shop_product_links enable row level security;

alter table public.shop_products enable row level security;

alter table public.site_settings enable row level security;

alter table public.source_configs enable row level security;

alter table public.source_snapshots enable row level security;

alter table public.studios_publishers enable row level security;

alter table public.sync_errors enable row level security;

alter table public.sync_jobs enable row level security;

alter table public.tags enable row level security;

alter table public.takedown_requests enable row level security;

alter table public.trailers enable row level security;

alter table public.volumes enable row level security;

alter table public.work_characters enable row level security;

alter table public.work_genres enable row level security;

alter table public.work_people enable row level security;

alter table public.work_relations enable row level security;

alter table public.work_studios_publishers enable row level security;

alter table public.work_tags enable row level security;

alter table public.works enable row level security;

drop policy if exists "owner affiliate programs" on public.affiliate_programs; create policy "owner affiliate programs" on public.affiliate_programs as permissive for ALL to authenticated using (private.is_owner()) with check (private.is_owner());

drop policy if exists "public alt titles" on public.alt_titles; create policy "public alt titles" on public.alt_titles as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = alt_titles.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage alt titles" on public.alt_titles; create policy "staff manage alt titles" on public.alt_titles as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "owner audit log" on public.audit_log; create policy "owner audit log" on public.audit_log as permissive for SELECT to authenticated using (private.is_owner());

drop policy if exists "staff audit insert" on public.audit_log; create policy "staff audit insert" on public.audit_log as permissive for INSERT to authenticated with check (private.can_administer());

drop policy if exists "public verified availability" on public.availability; create policy "public verified availability" on public.availability as permissive for SELECT to anon, authenticated using (((verified = true) AND (last_checked_at > (now() - '14 days'::interval)) AND (EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = availability.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult))))));

drop policy if exists "staff manage availability" on public.availability; create policy "staff manage availability" on public.availability as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public chapters" on public.chapters; create policy "public chapters" on public.chapters as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = chapters.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage chapters" on public.chapters; create policy "staff manage chapters" on public.chapters as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public characters" on public.characters; create policy "public characters" on public.characters as permissive for SELECT to anon, authenticated using (true);

drop policy if exists "staff manage characters" on public.characters; create policy "staff manage characters" on public.characters as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public catalog related rows" on public.editions; create policy "public catalog related rows" on public.editions as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = editions.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage editions" on public.editions; create policy "staff manage editions" on public.editions as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public episodes" on public.episodes; create policy "public episodes" on public.episodes as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = episodes.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage episodes" on public.episodes; create policy "staff manage episodes" on public.episodes as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public external ids" on public.external_ids; create policy "public external ids" on public.external_ids as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = external_ids.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage external ids" on public.external_ids; create policy "staff manage external ids" on public.external_ids as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "staff provenance" on public.field_provenance; create policy "staff provenance" on public.field_provenance as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public genres" on public.genres; create policy "public genres" on public.genres as permissive for SELECT to anon, authenticated using (true);

drop policy if exists "staff manage genres" on public.genres; create policy "staff manage genres" on public.genres as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "staff image takedowns" on public.image_takedowns; create policy "staff image takedowns" on public.image_takedowns as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "public permitted images" on public.images; create policy "public permitted images" on public.images as permissive for SELECT to anon, authenticated using (((permission_status = 'approved'::text) AND (EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = images.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult))))));

drop policy if exists "staff manage images" on public.images; create policy "staff manage images" on public.images as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public people" on public.people; create policy "public people" on public.people as permissive for SELECT to anon, authenticated using (true);

drop policy if exists "staff manage people" on public.people; create policy "staff manage people" on public.people as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "owner manage profiles" on public.profiles; create policy "owner manage profiles" on public.profiles as permissive for ALL to authenticated using (private.is_owner()) with check (private.is_owner());

drop policy if exists "self read profile" on public.profiles; create policy "self read profile" on public.profiles as permissive for SELECT to authenticated using (((user_id = auth.uid()) OR private.can_administer()));

drop policy if exists "self update profile" on public.profiles; create policy "self update profile" on public.profiles as permissive for UPDATE to authenticated using ((user_id = auth.uid())) with check ((user_id = auth.uid()));

drop policy if exists "staff review queue" on public.review_queue; create policy "staff review queue" on public.review_queue as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public active shop categories" on public.shop_categories; create policy "public active shop categories" on public.shop_categories as permissive for SELECT to anon, authenticated using ((active = true));

drop policy if exists "staff manage shop categories" on public.shop_categories; create policy "staff manage shop categories" on public.shop_categories as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "owner shop clicks" on public.shop_clicks; create policy "owner shop clicks" on public.shop_clicks as permissive for ALL to authenticated using (private.is_owner()) with check (private.is_owner());

drop policy if exists "public active shop links" on public.shop_product_links; create policy "public active shop links" on public.shop_product_links as permissive for SELECT to anon, authenticated using (((status = 'active'::text) AND private.is_approved_affiliate_program(program_id) AND (EXISTS ( SELECT 1
   FROM shop_products p
  WHERE ((p.id = shop_product_links.product_id) AND (p.status = 'published'::text))))));

drop policy if exists "staff manage shop links" on public.shop_product_links; create policy "staff manage shop links" on public.shop_product_links as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public published shop products" on public.shop_products; create policy "public published shop products" on public.shop_products as permissive for SELECT to anon, authenticated using (((status = 'published'::text) AND (age_suitability <> 'adult'::text) AND (EXISTS ( SELECT 1
   FROM shop_categories c
  WHERE ((c.id = shop_products.category_id) AND (c.active = true))))));

drop policy if exists "staff manage shop products" on public.shop_products; create policy "staff manage shop products" on public.shop_products as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "owner manage settings" on public.site_settings; create policy "owner manage settings" on public.site_settings as permissive for ALL to authenticated using (private.is_owner()) with check (private.is_owner());

drop policy if exists "public settings" on public.site_settings; create policy "public settings" on public.site_settings as permissive for SELECT to anon, authenticated using ((is_public = true));

drop policy if exists "staff source configs" on public.source_configs; create policy "staff source configs" on public.source_configs as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "staff snapshots" on public.source_snapshots; create policy "staff snapshots" on public.source_snapshots as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "public studios" on public.studios_publishers; create policy "public studios" on public.studios_publishers as permissive for SELECT to anon, authenticated using (true);

drop policy if exists "staff manage studios" on public.studios_publishers; create policy "staff manage studios" on public.studios_publishers as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "staff sync errors" on public.sync_errors; create policy "staff sync errors" on public.sync_errors as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "staff sync jobs" on public.sync_jobs; create policy "staff sync jobs" on public.sync_jobs as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "public tags" on public.tags; create policy "public tags" on public.tags as permissive for SELECT to anon, authenticated using (true);

drop policy if exists "staff manage tags" on public.tags; create policy "staff manage tags" on public.tags as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "staff takedowns" on public.takedown_requests; create policy "staff takedowns" on public.takedown_requests as permissive for ALL to authenticated using (private.can_administer()) with check (private.can_administer());

drop policy if exists "public trailers" on public.trailers; create policy "public trailers" on public.trailers as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = trailers.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage trailers" on public.trailers; create policy "staff manage trailers" on public.trailers as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public volumes" on public.volumes; create policy "public volumes" on public.volumes as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = volumes.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage volumes" on public.volumes; create policy "staff manage volumes" on public.volumes as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work characters" on public.work_characters; create policy "public work characters" on public.work_characters as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_characters.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage work characters" on public.work_characters; create policy "staff manage work characters" on public.work_characters as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work genres" on public.work_genres; create policy "public work genres" on public.work_genres as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_genres.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage work genres" on public.work_genres; create policy "staff manage work genres" on public.work_genres as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work people" on public.work_people; create policy "public work people" on public.work_people as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_people.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage work people" on public.work_people; create policy "staff manage work people" on public.work_people as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work relations" on public.work_relations; create policy "public work relations" on public.work_relations as permissive for SELECT to anon, authenticated using (((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_relations.from_work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))) AND (EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_relations.to_work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult))))));

drop policy if exists "staff manage relations" on public.work_relations; create policy "staff manage relations" on public.work_relations as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work studios" on public.work_studios_publishers; create policy "public work studios" on public.work_studios_publishers as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_studios_publishers.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage work studios" on public.work_studios_publishers; create policy "staff manage work studios" on public.work_studios_publishers as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public work tags" on public.work_tags; create policy "public work tags" on public.work_tags as permissive for SELECT to anon, authenticated using ((EXISTS ( SELECT 1
   FROM works w
  WHERE ((w.id = work_tags.work_id) AND (w.publication_state = 'published'::text) AND (NOT w.is_adult)))));

drop policy if exists "staff manage work tags" on public.work_tags; create policy "staff manage work tags" on public.work_tags as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

drop policy if exists "public published works" on public.works; create policy "public published works" on public.works as permissive for SELECT to anon, authenticated using (((publication_state = 'published'::text) AND (is_adult = false)));

drop policy if exists "staff manage works" on public.works; create policy "staff manage works" on public.works as permissive for ALL to authenticated using (private.can_manage_catalog()) with check (private.can_manage_catalog());

grant DELETE, INSERT, SELECT, UPDATE on table public.affiliate_programs to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.affiliate_programs to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.alt_titles to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.alt_titles to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.alt_titles to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.audit_log to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.audit_log to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.availability to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.availability to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.availability to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.chapters to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.chapters to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.chapters to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.characters to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.characters to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.characters to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.editions to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.editions to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.editions to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.episodes to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.episodes to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.episodes to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.external_ids to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.external_ids to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.external_ids to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.field_provenance to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.field_provenance to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.genres to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.genres to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.genres to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.image_takedowns to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.image_takedowns to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.images to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.images to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.images to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.people to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.people to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.people to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.profiles to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE on table public.profiles to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.profiles to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.review_queue to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.review_queue to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_categories to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_categories to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_categories to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.shop_clicks to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_clicks to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_product_links to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_product_links to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_product_links to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_products to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_products to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.shop_products to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.site_settings to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.site_settings to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.site_settings to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.source_configs to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.source_configs to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.source_snapshots to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.source_snapshots to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.studios_publishers to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.studios_publishers to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.studios_publishers to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.sync_errors to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.sync_errors to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.sync_jobs to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.sync_jobs to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.tags to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.tags to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.tags to service_role;

grant DELETE, INSERT, SELECT, UPDATE on table public.takedown_requests to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.takedown_requests to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.trailers to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.trailers to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.trailers to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.volumes to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.volumes to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.volumes to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_characters to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_characters to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_characters to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_genres to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_genres to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_genres to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_people to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_people to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_people to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_relations to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_relations to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_relations to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_studios_publishers to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_studios_publishers to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_studios_publishers to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_tags to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_tags to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.work_tags to service_role;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.works to anon;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.works to authenticated;

grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on table public.works to service_role;

grant INSERT (approval_reference), INSERT (created_at), INSERT (disclosure_text), INSERT (id), INSERT (name), INSERT (retailer_domain), INSERT (status), INSERT (tag_value_secret_ref), INSERT (terms_reviewed_at), INSERT (terms_url), INSERT (updated_at), SELECT (approval_reference), SELECT (created_at), SELECT (disclosure_text), SELECT (id), SELECT (name), SELECT (retailer_domain), SELECT (status), SELECT (tag_value_secret_ref), SELECT (terms_reviewed_at), SELECT (terms_url), SELECT (updated_at), UPDATE (approval_reference), UPDATE (created_at), UPDATE (disclosure_text), UPDATE (id), UPDATE (name), UPDATE (retailer_domain), UPDATE (status), UPDATE (tag_value_secret_ref), UPDATE (terms_reviewed_at), UPDATE (terms_url), UPDATE (updated_at) on table public.affiliate_programs to authenticated;

grant INSERT (approval_reference), INSERT (created_at), INSERT (disclosure_text), INSERT (id), INSERT (name), INSERT (retailer_domain), INSERT (status), INSERT (tag_value_secret_ref), INSERT (terms_reviewed_at), INSERT (terms_url), INSERT (updated_at), REFERENCES (approval_reference), REFERENCES (created_at), REFERENCES (disclosure_text), REFERENCES (id), REFERENCES (name), REFERENCES (retailer_domain), REFERENCES (status), REFERENCES (tag_value_secret_ref), REFERENCES (terms_reviewed_at), REFERENCES (terms_url), REFERENCES (updated_at), SELECT (approval_reference), SELECT (created_at), SELECT (disclosure_text), SELECT (id), SELECT (name), SELECT (retailer_domain), SELECT (status), SELECT (tag_value_secret_ref), SELECT (terms_reviewed_at), SELECT (terms_url), SELECT (updated_at), UPDATE (approval_reference), UPDATE (created_at), UPDATE (disclosure_text), UPDATE (id), UPDATE (name), UPDATE (retailer_domain), UPDATE (status), UPDATE (tag_value_secret_ref), UPDATE (terms_reviewed_at), UPDATE (terms_url), UPDATE (updated_at) on table public.affiliate_programs to service_role;

grant INSERT (created_at), INSERT (id), INSERT (language), INSERT (source_key), INSERT (title), INSERT (title_type), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (language), REFERENCES (source_key), REFERENCES (title), REFERENCES (title_type), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (language), SELECT (source_key), SELECT (title), SELECT (title_type), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (language), UPDATE (source_key), UPDATE (title), UPDATE (title_type), UPDATE (work_id) on table public.alt_titles to anon;

grant INSERT (created_at), INSERT (id), INSERT (language), INSERT (source_key), INSERT (title), INSERT (title_type), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (language), REFERENCES (source_key), REFERENCES (title), REFERENCES (title_type), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (language), SELECT (source_key), SELECT (title), SELECT (title_type), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (language), UPDATE (source_key), UPDATE (title), UPDATE (title_type), UPDATE (work_id) on table public.alt_titles to authenticated;

grant INSERT (created_at), INSERT (id), INSERT (language), INSERT (source_key), INSERT (title), INSERT (title_type), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (language), REFERENCES (source_key), REFERENCES (title), REFERENCES (title_type), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (language), SELECT (source_key), SELECT (title), SELECT (title_type), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (language), UPDATE (source_key), UPDATE (title), UPDATE (title_type), UPDATE (work_id) on table public.alt_titles to service_role;

grant INSERT (action), INSERT (actor_email), INSERT (actor_id), INSERT (after_data), INSERT (before_data), INSERT (created_at), INSERT (entity_id), INSERT (entity_type), INSERT (id), SELECT (action), SELECT (actor_email), SELECT (actor_id), SELECT (after_data), SELECT (before_data), SELECT (created_at), SELECT (entity_id), SELECT (entity_type), SELECT (id), UPDATE (action), UPDATE (actor_email), UPDATE (actor_id), UPDATE (after_data), UPDATE (before_data), UPDATE (created_at), UPDATE (entity_id), UPDATE (entity_type), UPDATE (id) on table public.audit_log to authenticated;

grant INSERT (action), INSERT (actor_email), INSERT (actor_id), INSERT (after_data), INSERT (before_data), INSERT (created_at), INSERT (entity_id), INSERT (entity_type), INSERT (id), REFERENCES (action), REFERENCES (actor_email), REFERENCES (actor_id), REFERENCES (after_data), REFERENCES (before_data), REFERENCES (created_at), REFERENCES (entity_id), REFERENCES (entity_type), REFERENCES (id), SELECT (action), SELECT (actor_email), SELECT (actor_id), SELECT (after_data), SELECT (before_data), SELECT (created_at), SELECT (entity_id), SELECT (entity_type), SELECT (id), UPDATE (action), UPDATE (actor_email), UPDATE (actor_id), UPDATE (after_data), UPDATE (before_data), UPDATE (created_at), UPDATE (entity_id), UPDATE (entity_type), UPDATE (id) on table public.audit_log to service_role;

grant INSERT (availability_type), INSERT (country_code), INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (provider_domain), INSERT (provider_name), INSERT (source_key), INSERT (verified), INSERT (verified_at), INSERT (work_id), REFERENCES (availability_type), REFERENCES (country_code), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (provider_domain), REFERENCES (provider_name), REFERENCES (source_key), REFERENCES (verified), REFERENCES (verified_at), REFERENCES (work_id), SELECT (availability_type), SELECT (country_code), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (provider_domain), SELECT (provider_name), SELECT (source_key), SELECT (verified), SELECT (verified_at), SELECT (work_id), UPDATE (availability_type), UPDATE (country_code), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (provider_domain), UPDATE (provider_name), UPDATE (source_key), UPDATE (verified), UPDATE (verified_at), UPDATE (work_id) on table public.availability to anon;

grant INSERT (availability_type), INSERT (country_code), INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (provider_domain), INSERT (provider_name), INSERT (source_key), INSERT (verified), INSERT (verified_at), INSERT (work_id), REFERENCES (availability_type), REFERENCES (country_code), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (provider_domain), REFERENCES (provider_name), REFERENCES (source_key), REFERENCES (verified), REFERENCES (verified_at), REFERENCES (work_id), SELECT (availability_type), SELECT (country_code), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (provider_domain), SELECT (provider_name), SELECT (source_key), SELECT (verified), SELECT (verified_at), SELECT (work_id), UPDATE (availability_type), UPDATE (country_code), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (provider_domain), UPDATE (provider_name), UPDATE (source_key), UPDATE (verified), UPDATE (verified_at), UPDATE (work_id) on table public.availability to authenticated;

grant INSERT (availability_type), INSERT (country_code), INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (provider_domain), INSERT (provider_name), INSERT (source_key), INSERT (verified), INSERT (verified_at), INSERT (work_id), REFERENCES (availability_type), REFERENCES (country_code), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (provider_domain), REFERENCES (provider_name), REFERENCES (source_key), REFERENCES (verified), REFERENCES (verified_at), REFERENCES (work_id), SELECT (availability_type), SELECT (country_code), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (provider_domain), SELECT (provider_name), SELECT (source_key), SELECT (verified), SELECT (verified_at), SELECT (work_id), UPDATE (availability_type), UPDATE (country_code), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (provider_domain), UPDATE (provider_name), UPDATE (source_key), UPDATE (verified), UPDATE (verified_at), UPDATE (work_id) on table public.availability to service_role;

grant INSERT (chapter_number), INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (official_url), INSERT (release_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (chapter_number), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (official_url), REFERENCES (release_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (chapter_number), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (official_url), SELECT (release_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (chapter_number), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (official_url), UPDATE (release_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.chapters to anon;

grant INSERT (chapter_number), INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (official_url), INSERT (release_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (chapter_number), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (official_url), REFERENCES (release_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (chapter_number), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (official_url), SELECT (release_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (chapter_number), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (official_url), UPDATE (release_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.chapters to authenticated;

grant INSERT (chapter_number), INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (official_url), INSERT (release_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (chapter_number), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (official_url), REFERENCES (release_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (chapter_number), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (official_url), SELECT (release_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (chapter_number), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (official_url), UPDATE (release_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.chapters to service_role;

grant INSERT (created_at), INSERT (description), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), REFERENCES (created_at), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), SELECT (created_at), SELECT (description), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), UPDATE (created_at), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug) on table public.characters to anon;

grant INSERT (created_at), INSERT (description), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), REFERENCES (created_at), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), SELECT (created_at), SELECT (description), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), UPDATE (created_at), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug) on table public.characters to authenticated;

grant INSERT (created_at), INSERT (description), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), REFERENCES (created_at), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), SELECT (created_at), SELECT (description), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), UPDATE (created_at), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug) on table public.characters to service_role;

grant INSERT (created_at), INSERT (edition_number), INSERT (edition_title), INSERT (edition_type), INSERT (id), INSERT (isbn10), INSERT (isbn13), INSERT (language), INSERT (metadata), INSERT (publication_date), INSERT (publisher_id), INSERT (updated_at), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_number), REFERENCES (edition_title), REFERENCES (edition_type), REFERENCES (id), REFERENCES (isbn10), REFERENCES (isbn13), REFERENCES (language), REFERENCES (metadata), REFERENCES (publication_date), REFERENCES (publisher_id), REFERENCES (updated_at), REFERENCES (work_id), SELECT (created_at), SELECT (edition_number), SELECT (edition_title), SELECT (edition_type), SELECT (id), SELECT (isbn10), SELECT (isbn13), SELECT (language), SELECT (metadata), SELECT (publication_date), SELECT (publisher_id), SELECT (updated_at), SELECT (work_id), UPDATE (created_at), UPDATE (edition_number), UPDATE (edition_title), UPDATE (edition_type), UPDATE (id), UPDATE (isbn10), UPDATE (isbn13), UPDATE (language), UPDATE (metadata), UPDATE (publication_date), UPDATE (publisher_id), UPDATE (updated_at), UPDATE (work_id) on table public.editions to anon;

grant INSERT (created_at), INSERT (edition_number), INSERT (edition_title), INSERT (edition_type), INSERT (id), INSERT (isbn10), INSERT (isbn13), INSERT (language), INSERT (metadata), INSERT (publication_date), INSERT (publisher_id), INSERT (updated_at), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_number), REFERENCES (edition_title), REFERENCES (edition_type), REFERENCES (id), REFERENCES (isbn10), REFERENCES (isbn13), REFERENCES (language), REFERENCES (metadata), REFERENCES (publication_date), REFERENCES (publisher_id), REFERENCES (updated_at), REFERENCES (work_id), SELECT (created_at), SELECT (edition_number), SELECT (edition_title), SELECT (edition_type), SELECT (id), SELECT (isbn10), SELECT (isbn13), SELECT (language), SELECT (metadata), SELECT (publication_date), SELECT (publisher_id), SELECT (updated_at), SELECT (work_id), UPDATE (created_at), UPDATE (edition_number), UPDATE (edition_title), UPDATE (edition_type), UPDATE (id), UPDATE (isbn10), UPDATE (isbn13), UPDATE (language), UPDATE (metadata), UPDATE (publication_date), UPDATE (publisher_id), UPDATE (updated_at), UPDATE (work_id) on table public.editions to authenticated;

grant INSERT (created_at), INSERT (edition_number), INSERT (edition_title), INSERT (edition_type), INSERT (id), INSERT (isbn10), INSERT (isbn13), INSERT (language), INSERT (metadata), INSERT (publication_date), INSERT (publisher_id), INSERT (updated_at), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_number), REFERENCES (edition_title), REFERENCES (edition_type), REFERENCES (id), REFERENCES (isbn10), REFERENCES (isbn13), REFERENCES (language), REFERENCES (metadata), REFERENCES (publication_date), REFERENCES (publisher_id), REFERENCES (updated_at), REFERENCES (work_id), SELECT (created_at), SELECT (edition_number), SELECT (edition_title), SELECT (edition_type), SELECT (id), SELECT (isbn10), SELECT (isbn13), SELECT (language), SELECT (metadata), SELECT (publication_date), SELECT (publisher_id), SELECT (updated_at), SELECT (work_id), UPDATE (created_at), UPDATE (edition_number), UPDATE (edition_title), UPDATE (edition_type), UPDATE (id), UPDATE (isbn10), UPDATE (isbn13), UPDATE (language), UPDATE (metadata), UPDATE (publication_date), UPDATE (publisher_id), UPDATE (updated_at), UPDATE (work_id) on table public.editions to service_role;

grant INSERT (air_date), INSERT (created_at), INSERT (episode_number), INSERT (id), INSERT (official_url), INSERT (runtime_minutes), INSERT (title), INSERT (work_id), REFERENCES (air_date), REFERENCES (created_at), REFERENCES (episode_number), REFERENCES (id), REFERENCES (official_url), REFERENCES (runtime_minutes), REFERENCES (title), REFERENCES (work_id), SELECT (air_date), SELECT (created_at), SELECT (episode_number), SELECT (id), SELECT (official_url), SELECT (runtime_minutes), SELECT (title), SELECT (work_id), UPDATE (air_date), UPDATE (created_at), UPDATE (episode_number), UPDATE (id), UPDATE (official_url), UPDATE (runtime_minutes), UPDATE (title), UPDATE (work_id) on table public.episodes to anon;

grant INSERT (air_date), INSERT (created_at), INSERT (episode_number), INSERT (id), INSERT (official_url), INSERT (runtime_minutes), INSERT (title), INSERT (work_id), REFERENCES (air_date), REFERENCES (created_at), REFERENCES (episode_number), REFERENCES (id), REFERENCES (official_url), REFERENCES (runtime_minutes), REFERENCES (title), REFERENCES (work_id), SELECT (air_date), SELECT (created_at), SELECT (episode_number), SELECT (id), SELECT (official_url), SELECT (runtime_minutes), SELECT (title), SELECT (work_id), UPDATE (air_date), UPDATE (created_at), UPDATE (episode_number), UPDATE (id), UPDATE (official_url), UPDATE (runtime_minutes), UPDATE (title), UPDATE (work_id) on table public.episodes to authenticated;

grant INSERT (air_date), INSERT (created_at), INSERT (episode_number), INSERT (id), INSERT (official_url), INSERT (runtime_minutes), INSERT (title), INSERT (work_id), REFERENCES (air_date), REFERENCES (created_at), REFERENCES (episode_number), REFERENCES (id), REFERENCES (official_url), REFERENCES (runtime_minutes), REFERENCES (title), REFERENCES (work_id), SELECT (air_date), SELECT (created_at), SELECT (episode_number), SELECT (id), SELECT (official_url), SELECT (runtime_minutes), SELECT (title), SELECT (work_id), UPDATE (air_date), UPDATE (created_at), UPDATE (episode_number), UPDATE (id), UPDATE (official_url), UPDATE (runtime_minutes), UPDATE (title), UPDATE (work_id) on table public.episodes to service_role;

grant INSERT (created_at), INSERT (external_id), INSERT (external_url), INSERT (id), INSERT (source_key), INSERT (work_id), REFERENCES (created_at), REFERENCES (external_id), REFERENCES (external_url), REFERENCES (id), REFERENCES (source_key), REFERENCES (work_id), SELECT (created_at), SELECT (external_id), SELECT (external_url), SELECT (id), SELECT (source_key), SELECT (work_id), UPDATE (created_at), UPDATE (external_id), UPDATE (external_url), UPDATE (id), UPDATE (source_key), UPDATE (work_id) on table public.external_ids to anon;

grant INSERT (created_at), INSERT (external_id), INSERT (external_url), INSERT (id), INSERT (source_key), INSERT (work_id), REFERENCES (created_at), REFERENCES (external_id), REFERENCES (external_url), REFERENCES (id), REFERENCES (source_key), REFERENCES (work_id), SELECT (created_at), SELECT (external_id), SELECT (external_url), SELECT (id), SELECT (source_key), SELECT (work_id), UPDATE (created_at), UPDATE (external_id), UPDATE (external_url), UPDATE (id), UPDATE (source_key), UPDATE (work_id) on table public.external_ids to authenticated;

grant INSERT (created_at), INSERT (external_id), INSERT (external_url), INSERT (id), INSERT (source_key), INSERT (work_id), REFERENCES (created_at), REFERENCES (external_id), REFERENCES (external_url), REFERENCES (id), REFERENCES (source_key), REFERENCES (work_id), SELECT (created_at), SELECT (external_id), SELECT (external_url), SELECT (id), SELECT (source_key), SELECT (work_id), UPDATE (created_at), UPDATE (external_id), UPDATE (external_url), UPDATE (id), UPDATE (source_key), UPDATE (work_id) on table public.external_ids to service_role;

grant INSERT (confidence), INSERT (created_at), INSERT (field_name), INSERT (id), INSERT (reviewed_at), INSERT (reviewed_by), INSERT (source_key), INSERT (source_record_id), INSERT (work_id), SELECT (confidence), SELECT (created_at), SELECT (field_name), SELECT (id), SELECT (reviewed_at), SELECT (reviewed_by), SELECT (source_key), SELECT (source_record_id), SELECT (work_id), UPDATE (confidence), UPDATE (created_at), UPDATE (field_name), UPDATE (id), UPDATE (reviewed_at), UPDATE (reviewed_by), UPDATE (source_key), UPDATE (source_record_id), UPDATE (work_id) on table public.field_provenance to authenticated;

grant INSERT (confidence), INSERT (created_at), INSERT (field_name), INSERT (id), INSERT (reviewed_at), INSERT (reviewed_by), INSERT (source_key), INSERT (source_record_id), INSERT (work_id), REFERENCES (confidence), REFERENCES (created_at), REFERENCES (field_name), REFERENCES (id), REFERENCES (reviewed_at), REFERENCES (reviewed_by), REFERENCES (source_key), REFERENCES (source_record_id), REFERENCES (work_id), SELECT (confidence), SELECT (created_at), SELECT (field_name), SELECT (id), SELECT (reviewed_at), SELECT (reviewed_by), SELECT (source_key), SELECT (source_record_id), SELECT (work_id), UPDATE (confidence), UPDATE (created_at), UPDATE (field_name), UPDATE (id), UPDATE (reviewed_at), UPDATE (reviewed_by), UPDATE (source_key), UPDATE (source_record_id), UPDATE (work_id) on table public.field_provenance to service_role;

grant INSERT (id), INSERT (name), INSERT (slug), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (id), SELECT (name), SELECT (slug), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.genres to anon;

grant INSERT (id), INSERT (name), INSERT (slug), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (id), SELECT (name), SELECT (slug), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.genres to authenticated;

grant INSERT (id), INSERT (name), INSERT (slug), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (id), SELECT (name), SELECT (slug), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.genres to service_role;

grant INSERT (created_at), INSERT (id), INSERT (image_id), INSERT (reason), INSERT (requested_by), INSERT (resolved_at), INSERT (status), SELECT (created_at), SELECT (id), SELECT (image_id), SELECT (reason), SELECT (requested_by), SELECT (resolved_at), SELECT (status), UPDATE (created_at), UPDATE (id), UPDATE (image_id), UPDATE (reason), UPDATE (requested_by), UPDATE (resolved_at), UPDATE (status) on table public.image_takedowns to authenticated;

grant INSERT (created_at), INSERT (id), INSERT (image_id), INSERT (reason), INSERT (requested_by), INSERT (resolved_at), INSERT (status), REFERENCES (created_at), REFERENCES (id), REFERENCES (image_id), REFERENCES (reason), REFERENCES (requested_by), REFERENCES (resolved_at), REFERENCES (status), SELECT (created_at), SELECT (id), SELECT (image_id), SELECT (reason), SELECT (requested_by), SELECT (resolved_at), SELECT (status), UPDATE (created_at), UPDATE (id), UPDATE (image_id), UPDATE (reason), UPDATE (requested_by), UPDATE (resolved_at), UPDATE (status) on table public.image_takedowns to service_role;

grant INSERT (attribution), INSERT (character_id), INSERT (created_at), INSERT (height), INSERT (id), INSERT (is_primary), INSERT (license_name), INSERT (license_url), INSERT (mime_type), INSERT (permission_reference), INSERT (permission_status), INSERT (person_id), INSERT (source_key), INSERT (source_url), INSERT (storage_path), INSERT (width), INSERT (work_id), REFERENCES (attribution), REFERENCES (character_id), REFERENCES (created_at), REFERENCES (height), REFERENCES (id), REFERENCES (is_primary), REFERENCES (license_name), REFERENCES (license_url), REFERENCES (mime_type), REFERENCES (permission_reference), REFERENCES (permission_status), REFERENCES (person_id), REFERENCES (source_key), REFERENCES (source_url), REFERENCES (storage_path), REFERENCES (width), REFERENCES (work_id), SELECT (attribution), SELECT (character_id), SELECT (created_at), SELECT (height), SELECT (id), SELECT (is_primary), SELECT (license_name), SELECT (license_url), SELECT (mime_type), SELECT (permission_reference), SELECT (permission_status), SELECT (person_id), SELECT (source_key), SELECT (source_url), SELECT (storage_path), SELECT (width), SELECT (work_id), UPDATE (attribution), UPDATE (character_id), UPDATE (created_at), UPDATE (height), UPDATE (id), UPDATE (is_primary), UPDATE (license_name), UPDATE (license_url), UPDATE (mime_type), UPDATE (permission_reference), UPDATE (permission_status), UPDATE (person_id), UPDATE (source_key), UPDATE (source_url), UPDATE (storage_path), UPDATE (width), UPDATE (work_id) on table public.images to anon;

grant INSERT (attribution), INSERT (character_id), INSERT (created_at), INSERT (height), INSERT (id), INSERT (is_primary), INSERT (license_name), INSERT (license_url), INSERT (mime_type), INSERT (permission_reference), INSERT (permission_status), INSERT (person_id), INSERT (source_key), INSERT (source_url), INSERT (storage_path), INSERT (width), INSERT (work_id), REFERENCES (attribution), REFERENCES (character_id), REFERENCES (created_at), REFERENCES (height), REFERENCES (id), REFERENCES (is_primary), REFERENCES (license_name), REFERENCES (license_url), REFERENCES (mime_type), REFERENCES (permission_reference), REFERENCES (permission_status), REFERENCES (person_id), REFERENCES (source_key), REFERENCES (source_url), REFERENCES (storage_path), REFERENCES (width), REFERENCES (work_id), SELECT (attribution), SELECT (character_id), SELECT (created_at), SELECT (height), SELECT (id), SELECT (is_primary), SELECT (license_name), SELECT (license_url), SELECT (mime_type), SELECT (permission_reference), SELECT (permission_status), SELECT (person_id), SELECT (source_key), SELECT (source_url), SELECT (storage_path), SELECT (width), SELECT (work_id), UPDATE (attribution), UPDATE (character_id), UPDATE (created_at), UPDATE (height), UPDATE (id), UPDATE (is_primary), UPDATE (license_name), UPDATE (license_url), UPDATE (mime_type), UPDATE (permission_reference), UPDATE (permission_status), UPDATE (person_id), UPDATE (source_key), UPDATE (source_url), UPDATE (storage_path), UPDATE (width), UPDATE (work_id) on table public.images to authenticated;

grant INSERT (attribution), INSERT (character_id), INSERT (created_at), INSERT (height), INSERT (id), INSERT (is_primary), INSERT (license_name), INSERT (license_url), INSERT (mime_type), INSERT (permission_reference), INSERT (permission_status), INSERT (person_id), INSERT (source_key), INSERT (source_url), INSERT (storage_path), INSERT (width), INSERT (work_id), REFERENCES (attribution), REFERENCES (character_id), REFERENCES (created_at), REFERENCES (height), REFERENCES (id), REFERENCES (is_primary), REFERENCES (license_name), REFERENCES (license_url), REFERENCES (mime_type), REFERENCES (permission_reference), REFERENCES (permission_status), REFERENCES (person_id), REFERENCES (source_key), REFERENCES (source_url), REFERENCES (storage_path), REFERENCES (width), REFERENCES (work_id), SELECT (attribution), SELECT (character_id), SELECT (created_at), SELECT (height), SELECT (id), SELECT (is_primary), SELECT (license_name), SELECT (license_url), SELECT (mime_type), SELECT (permission_reference), SELECT (permission_status), SELECT (person_id), SELECT (source_key), SELECT (source_url), SELECT (storage_path), SELECT (width), SELECT (work_id), UPDATE (attribution), UPDATE (character_id), UPDATE (created_at), UPDATE (height), UPDATE (id), UPDATE (is_primary), UPDATE (license_name), UPDATE (license_url), UPDATE (mime_type), UPDATE (permission_reference), UPDATE (permission_status), UPDATE (person_id), UPDATE (source_key), UPDATE (source_url), UPDATE (storage_path), UPDATE (width), UPDATE (work_id) on table public.images to service_role;

grant INSERT (biography), INSERT (created_at), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), INSERT (updated_at), REFERENCES (biography), REFERENCES (created_at), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), REFERENCES (updated_at), SELECT (biography), SELECT (created_at), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), SELECT (updated_at), UPDATE (biography), UPDATE (created_at), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug), UPDATE (updated_at) on table public.people to anon;

grant INSERT (biography), INSERT (created_at), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), INSERT (updated_at), REFERENCES (biography), REFERENCES (created_at), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), REFERENCES (updated_at), SELECT (biography), SELECT (created_at), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), SELECT (updated_at), UPDATE (biography), UPDATE (created_at), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug), UPDATE (updated_at) on table public.people to authenticated;

grant INSERT (biography), INSERT (created_at), INSERT (id), INSERT (image_id), INSERT (name), INSERT (native_name), INSERT (slug), INSERT (updated_at), REFERENCES (biography), REFERENCES (created_at), REFERENCES (id), REFERENCES (image_id), REFERENCES (name), REFERENCES (native_name), REFERENCES (slug), REFERENCES (updated_at), SELECT (biography), SELECT (created_at), SELECT (id), SELECT (image_id), SELECT (name), SELECT (native_name), SELECT (slug), SELECT (updated_at), UPDATE (biography), UPDATE (created_at), UPDATE (id), UPDATE (image_id), UPDATE (name), UPDATE (native_name), UPDATE (slug), UPDATE (updated_at) on table public.people to service_role;

grant INSERT (avatar_url), INSERT (created_at), INSERT (display_name), INSERT (email), INSERT (role), INSERT (updated_at), INSERT (user_id), REFERENCES (avatar_url), REFERENCES (created_at), REFERENCES (display_name), REFERENCES (email), REFERENCES (role), REFERENCES (updated_at), REFERENCES (user_id), SELECT (avatar_url), SELECT (created_at), SELECT (display_name), SELECT (email), SELECT (role), SELECT (updated_at), SELECT (user_id), UPDATE (avatar_url), UPDATE (created_at), UPDATE (display_name), UPDATE (email), UPDATE (role), UPDATE (updated_at), UPDATE (user_id) on table public.profiles to anon;

grant INSERT (avatar_url), INSERT (created_at), INSERT (display_name), INSERT (email), INSERT (role), INSERT (updated_at), INSERT (user_id), REFERENCES (avatar_url), REFERENCES (created_at), REFERENCES (display_name), REFERENCES (email), REFERENCES (role), REFERENCES (updated_at), REFERENCES (user_id), SELECT (avatar_url), SELECT (created_at), SELECT (display_name), SELECT (email), SELECT (role), SELECT (updated_at), SELECT (user_id), UPDATE (avatar_url), UPDATE (display_name) on table public.profiles to authenticated;

grant INSERT (avatar_url), INSERT (created_at), INSERT (display_name), INSERT (email), INSERT (role), INSERT (updated_at), INSERT (user_id), REFERENCES (avatar_url), REFERENCES (created_at), REFERENCES (display_name), REFERENCES (email), REFERENCES (role), REFERENCES (updated_at), REFERENCES (user_id), SELECT (avatar_url), SELECT (created_at), SELECT (display_name), SELECT (email), SELECT (role), SELECT (updated_at), SELECT (user_id), UPDATE (avatar_url), UPDATE (created_at), UPDATE (display_name), UPDATE (email), UPDATE (role), UPDATE (updated_at), UPDATE (user_id) on table public.profiles to service_role;

grant INSERT (candidate_payload), INSERT (confidence), INSERT (created_at), INSERT (id), INSERT (item_type), INSERT (matched_work_id), INSERT (reason), INSERT (reviewed_at), INSERT (reviewed_by), INSERT (status), SELECT (candidate_payload), SELECT (confidence), SELECT (created_at), SELECT (id), SELECT (item_type), SELECT (matched_work_id), SELECT (reason), SELECT (reviewed_at), SELECT (reviewed_by), SELECT (status), UPDATE (candidate_payload), UPDATE (confidence), UPDATE (created_at), UPDATE (id), UPDATE (item_type), UPDATE (matched_work_id), UPDATE (reason), UPDATE (reviewed_at), UPDATE (reviewed_by), UPDATE (status) on table public.review_queue to authenticated;

grant INSERT (candidate_payload), INSERT (confidence), INSERT (created_at), INSERT (id), INSERT (item_type), INSERT (matched_work_id), INSERT (reason), INSERT (reviewed_at), INSERT (reviewed_by), INSERT (status), REFERENCES (candidate_payload), REFERENCES (confidence), REFERENCES (created_at), REFERENCES (id), REFERENCES (item_type), REFERENCES (matched_work_id), REFERENCES (reason), REFERENCES (reviewed_at), REFERENCES (reviewed_by), REFERENCES (status), SELECT (candidate_payload), SELECT (confidence), SELECT (created_at), SELECT (id), SELECT (item_type), SELECT (matched_work_id), SELECT (reason), SELECT (reviewed_at), SELECT (reviewed_by), SELECT (status), UPDATE (candidate_payload), UPDATE (confidence), UPDATE (created_at), UPDATE (id), UPDATE (item_type), UPDATE (matched_work_id), UPDATE (reason), UPDATE (reviewed_at), UPDATE (reviewed_by), UPDATE (status) on table public.review_queue to service_role;

grant INSERT (active), INSERT (id), INSERT (name), INSERT (slug), INSERT (sort_order), REFERENCES (active), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (sort_order), SELECT (active), SELECT (id), SELECT (name), SELECT (slug), SELECT (sort_order), UPDATE (active), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (sort_order) on table public.shop_categories to anon;

grant INSERT (active), INSERT (id), INSERT (name), INSERT (slug), INSERT (sort_order), REFERENCES (active), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (sort_order), SELECT (active), SELECT (id), SELECT (name), SELECT (slug), SELECT (sort_order), UPDATE (active), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (sort_order) on table public.shop_categories to authenticated;

grant INSERT (active), INSERT (id), INSERT (name), INSERT (slug), INSERT (sort_order), REFERENCES (active), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (sort_order), SELECT (active), SELECT (id), SELECT (name), SELECT (slug), SELECT (sort_order), UPDATE (active), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (sort_order) on table public.shop_categories to service_role;

grant INSERT (clicked_at), INSERT (coarse_country), INSERT (id), INSERT (link_id), INSERT (referrer_path), INSERT (rounded_hour), SELECT (clicked_at), SELECT (coarse_country), SELECT (id), SELECT (link_id), SELECT (referrer_path), SELECT (rounded_hour), UPDATE (clicked_at), UPDATE (coarse_country), UPDATE (id), UPDATE (link_id), UPDATE (referrer_path), UPDATE (rounded_hour) on table public.shop_clicks to authenticated;

grant INSERT (clicked_at), INSERT (coarse_country), INSERT (id), INSERT (link_id), INSERT (referrer_path), INSERT (rounded_hour), REFERENCES (clicked_at), REFERENCES (coarse_country), REFERENCES (id), REFERENCES (link_id), REFERENCES (referrer_path), REFERENCES (rounded_hour), SELECT (clicked_at), SELECT (coarse_country), SELECT (id), SELECT (link_id), SELECT (referrer_path), SELECT (rounded_hour), UPDATE (clicked_at), UPDATE (coarse_country), UPDATE (id), UPDATE (link_id), UPDATE (referrer_path), UPDATE (rounded_hour) on table public.shop_clicks to service_role;

grant INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (product_id), INSERT (program_id), INSERT (retailer_domain), INSERT (status), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (product_id), REFERENCES (program_id), REFERENCES (retailer_domain), REFERENCES (status), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (product_id), SELECT (program_id), SELECT (retailer_domain), SELECT (status), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (product_id), UPDATE (program_id), UPDATE (retailer_domain), UPDATE (status) on table public.shop_product_links to anon;

grant INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (product_id), INSERT (program_id), INSERT (retailer_domain), INSERT (status), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (product_id), REFERENCES (program_id), REFERENCES (retailer_domain), REFERENCES (status), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (product_id), SELECT (program_id), SELECT (retailer_domain), SELECT (status), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (product_id), UPDATE (program_id), UPDATE (retailer_domain), UPDATE (status) on table public.shop_product_links to authenticated;

grant INSERT (created_at), INSERT (destination_url), INSERT (id), INSERT (last_checked_at), INSERT (product_id), INSERT (program_id), INSERT (retailer_domain), INSERT (status), REFERENCES (created_at), REFERENCES (destination_url), REFERENCES (id), REFERENCES (last_checked_at), REFERENCES (product_id), REFERENCES (program_id), REFERENCES (retailer_domain), REFERENCES (status), SELECT (created_at), SELECT (destination_url), SELECT (id), SELECT (last_checked_at), SELECT (product_id), SELECT (program_id), SELECT (retailer_domain), SELECT (status), UPDATE (created_at), UPDATE (destination_url), UPDATE (id), UPDATE (last_checked_at), UPDATE (product_id), UPDATE (program_id), UPDATE (retailer_domain), UPDATE (status) on table public.shop_product_links to service_role;

grant INSERT (age_suitability), INSERT (category_id), INSERT (created_at), INSERT (currency), INSERT (description), INSERT (id), INSERT (image_id), INSERT (manual_price), INSERT (price_checked_at), INSERT (slug), INSERT (status), INSERT (title), INSERT (updated_at), REFERENCES (age_suitability), REFERENCES (category_id), REFERENCES (created_at), REFERENCES (currency), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (manual_price), REFERENCES (price_checked_at), REFERENCES (slug), REFERENCES (status), REFERENCES (title), REFERENCES (updated_at), SELECT (age_suitability), SELECT (category_id), SELECT (created_at), SELECT (currency), SELECT (description), SELECT (id), SELECT (image_id), SELECT (manual_price), SELECT (price_checked_at), SELECT (slug), SELECT (status), SELECT (title), SELECT (updated_at), UPDATE (age_suitability), UPDATE (category_id), UPDATE (created_at), UPDATE (currency), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (manual_price), UPDATE (price_checked_at), UPDATE (slug), UPDATE (status), UPDATE (title), UPDATE (updated_at) on table public.shop_products to anon;

grant INSERT (age_suitability), INSERT (category_id), INSERT (created_at), INSERT (currency), INSERT (description), INSERT (id), INSERT (image_id), INSERT (manual_price), INSERT (price_checked_at), INSERT (slug), INSERT (status), INSERT (title), INSERT (updated_at), REFERENCES (age_suitability), REFERENCES (category_id), REFERENCES (created_at), REFERENCES (currency), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (manual_price), REFERENCES (price_checked_at), REFERENCES (slug), REFERENCES (status), REFERENCES (title), REFERENCES (updated_at), SELECT (age_suitability), SELECT (category_id), SELECT (created_at), SELECT (currency), SELECT (description), SELECT (id), SELECT (image_id), SELECT (manual_price), SELECT (price_checked_at), SELECT (slug), SELECT (status), SELECT (title), SELECT (updated_at), UPDATE (age_suitability), UPDATE (category_id), UPDATE (created_at), UPDATE (currency), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (manual_price), UPDATE (price_checked_at), UPDATE (slug), UPDATE (status), UPDATE (title), UPDATE (updated_at) on table public.shop_products to authenticated;

grant INSERT (age_suitability), INSERT (category_id), INSERT (created_at), INSERT (currency), INSERT (description), INSERT (id), INSERT (image_id), INSERT (manual_price), INSERT (price_checked_at), INSERT (slug), INSERT (status), INSERT (title), INSERT (updated_at), REFERENCES (age_suitability), REFERENCES (category_id), REFERENCES (created_at), REFERENCES (currency), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (manual_price), REFERENCES (price_checked_at), REFERENCES (slug), REFERENCES (status), REFERENCES (title), REFERENCES (updated_at), SELECT (age_suitability), SELECT (category_id), SELECT (created_at), SELECT (currency), SELECT (description), SELECT (id), SELECT (image_id), SELECT (manual_price), SELECT (price_checked_at), SELECT (slug), SELECT (status), SELECT (title), SELECT (updated_at), UPDATE (age_suitability), UPDATE (category_id), UPDATE (created_at), UPDATE (currency), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (manual_price), UPDATE (price_checked_at), UPDATE (slug), UPDATE (status), UPDATE (title), UPDATE (updated_at) on table public.shop_products to service_role;

grant INSERT (is_public), INSERT (key), INSERT (updated_at), INSERT (value), REFERENCES (is_public), REFERENCES (key), REFERENCES (updated_at), REFERENCES (value), SELECT (is_public), SELECT (key), SELECT (updated_at), SELECT (value), UPDATE (is_public), UPDATE (key), UPDATE (updated_at), UPDATE (value) on table public.site_settings to anon;

grant INSERT (is_public), INSERT (key), INSERT (updated_at), INSERT (value), REFERENCES (is_public), REFERENCES (key), REFERENCES (updated_at), REFERENCES (value), SELECT (is_public), SELECT (key), SELECT (updated_at), SELECT (value), UPDATE (is_public), UPDATE (key), UPDATE (updated_at), UPDATE (value) on table public.site_settings to authenticated;

grant INSERT (is_public), INSERT (key), INSERT (updated_at), INSERT (value), REFERENCES (is_public), REFERENCES (key), REFERENCES (updated_at), REFERENCES (value), SELECT (is_public), SELECT (key), SELECT (updated_at), SELECT (value), UPDATE (is_public), UPDATE (key), UPDATE (updated_at), UPDATE (value) on table public.site_settings to service_role;

grant INSERT (attribution_text), INSERT (commercial_allowed), INSERT (created_at), INSERT (display_name), INSERT (enabled), INSERT (feature_flags), INSERT (license_evidence_ref), INSERT (license_url), INSERT (license_verified_at), INSERT (max_daily_requests), INSERT (owner_notes), INSERT (requests_per_second), INSERT (source_key), INSERT (status), INSERT (updated_at), SELECT (attribution_text), SELECT (commercial_allowed), SELECT (created_at), SELECT (display_name), SELECT (enabled), SELECT (feature_flags), SELECT (license_evidence_ref), SELECT (license_url), SELECT (license_verified_at), SELECT (max_daily_requests), SELECT (owner_notes), SELECT (requests_per_second), SELECT (source_key), SELECT (status), SELECT (updated_at), UPDATE (attribution_text), UPDATE (commercial_allowed), UPDATE (created_at), UPDATE (display_name), UPDATE (enabled), UPDATE (feature_flags), UPDATE (license_evidence_ref), UPDATE (license_url), UPDATE (license_verified_at), UPDATE (max_daily_requests), UPDATE (owner_notes), UPDATE (requests_per_second), UPDATE (source_key), UPDATE (status), UPDATE (updated_at) on table public.source_configs to authenticated;

grant INSERT (attribution_text), INSERT (commercial_allowed), INSERT (created_at), INSERT (display_name), INSERT (enabled), INSERT (feature_flags), INSERT (license_evidence_ref), INSERT (license_url), INSERT (license_verified_at), INSERT (max_daily_requests), INSERT (owner_notes), INSERT (requests_per_second), INSERT (source_key), INSERT (status), INSERT (updated_at), REFERENCES (attribution_text), REFERENCES (commercial_allowed), REFERENCES (created_at), REFERENCES (display_name), REFERENCES (enabled), REFERENCES (feature_flags), REFERENCES (license_evidence_ref), REFERENCES (license_url), REFERENCES (license_verified_at), REFERENCES (max_daily_requests), REFERENCES (owner_notes), REFERENCES (requests_per_second), REFERENCES (source_key), REFERENCES (status), REFERENCES (updated_at), SELECT (attribution_text), SELECT (commercial_allowed), SELECT (created_at), SELECT (display_name), SELECT (enabled), SELECT (feature_flags), SELECT (license_evidence_ref), SELECT (license_url), SELECT (license_verified_at), SELECT (max_daily_requests), SELECT (owner_notes), SELECT (requests_per_second), SELECT (source_key), SELECT (status), SELECT (updated_at), UPDATE (attribution_text), UPDATE (commercial_allowed), UPDATE (created_at), UPDATE (display_name), UPDATE (enabled), UPDATE (feature_flags), UPDATE (license_evidence_ref), UPDATE (license_url), UPDATE (license_verified_at), UPDATE (max_daily_requests), UPDATE (owner_notes), UPDATE (requests_per_second), UPDATE (source_key), UPDATE (status), UPDATE (updated_at) on table public.source_configs to service_role;

grant INSERT (content_hash), INSERT (expires_at), INSERT (external_id), INSERT (fetched_at), INSERT (id), INSERT (payload), INSERT (source_key), SELECT (content_hash), SELECT (expires_at), SELECT (external_id), SELECT (fetched_at), SELECT (id), SELECT (payload), SELECT (source_key), UPDATE (content_hash), UPDATE (expires_at), UPDATE (external_id), UPDATE (fetched_at), UPDATE (id), UPDATE (payload), UPDATE (source_key) on table public.source_snapshots to authenticated;

grant INSERT (content_hash), INSERT (expires_at), INSERT (external_id), INSERT (fetched_at), INSERT (id), INSERT (payload), INSERT (source_key), REFERENCES (content_hash), REFERENCES (expires_at), REFERENCES (external_id), REFERENCES (fetched_at), REFERENCES (id), REFERENCES (payload), REFERENCES (source_key), SELECT (content_hash), SELECT (expires_at), SELECT (external_id), SELECT (fetched_at), SELECT (id), SELECT (payload), SELECT (source_key), UPDATE (content_hash), UPDATE (expires_at), UPDATE (external_id), UPDATE (fetched_at), UPDATE (id), UPDATE (payload), UPDATE (source_key) on table public.source_snapshots to service_role;

grant INSERT (country), INSERT (created_at), INSERT (entity_type), INSERT (id), INSERT (name), INSERT (slug), INSERT (website_url), REFERENCES (country), REFERENCES (created_at), REFERENCES (entity_type), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (website_url), SELECT (country), SELECT (created_at), SELECT (entity_type), SELECT (id), SELECT (name), SELECT (slug), SELECT (website_url), UPDATE (country), UPDATE (created_at), UPDATE (entity_type), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (website_url) on table public.studios_publishers to anon;

grant INSERT (country), INSERT (created_at), INSERT (entity_type), INSERT (id), INSERT (name), INSERT (slug), INSERT (website_url), REFERENCES (country), REFERENCES (created_at), REFERENCES (entity_type), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (website_url), SELECT (country), SELECT (created_at), SELECT (entity_type), SELECT (id), SELECT (name), SELECT (slug), SELECT (website_url), UPDATE (country), UPDATE (created_at), UPDATE (entity_type), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (website_url) on table public.studios_publishers to authenticated;

grant INSERT (country), INSERT (created_at), INSERT (entity_type), INSERT (id), INSERT (name), INSERT (slug), INSERT (website_url), REFERENCES (country), REFERENCES (created_at), REFERENCES (entity_type), REFERENCES (id), REFERENCES (name), REFERENCES (slug), REFERENCES (website_url), SELECT (country), SELECT (created_at), SELECT (entity_type), SELECT (id), SELECT (name), SELECT (slug), SELECT (website_url), UPDATE (country), UPDATE (created_at), UPDATE (entity_type), UPDATE (id), UPDATE (name), UPDATE (slug), UPDATE (website_url) on table public.studios_publishers to service_role;

grant INSERT (context), INSERT (created_at), INSERT (error_code), INSERT (id), INSERT (job_id), INSERT (message), INSERT (source_key), SELECT (context), SELECT (created_at), SELECT (error_code), SELECT (id), SELECT (job_id), SELECT (message), SELECT (source_key), UPDATE (context), UPDATE (created_at), UPDATE (error_code), UPDATE (id), UPDATE (job_id), UPDATE (message), UPDATE (source_key) on table public.sync_errors to authenticated;

grant INSERT (context), INSERT (created_at), INSERT (error_code), INSERT (id), INSERT (job_id), INSERT (message), INSERT (source_key), REFERENCES (context), REFERENCES (created_at), REFERENCES (error_code), REFERENCES (id), REFERENCES (job_id), REFERENCES (message), REFERENCES (source_key), SELECT (context), SELECT (created_at), SELECT (error_code), SELECT (id), SELECT (job_id), SELECT (message), SELECT (source_key), UPDATE (context), UPDATE (created_at), UPDATE (error_code), UPDATE (id), UPDATE (job_id), UPDATE (message), UPDATE (source_key) on table public.sync_errors to service_role;

grant INSERT (created_at), INSERT (cursor), INSERT (error_count), INSERT (finished_at), INSERT (id), INSERT (items_changed), INSERT (items_seen), INSERT (job_type), INSERT (source_key), INSERT (started_at), INSERT (status), SELECT (created_at), SELECT (cursor), SELECT (error_count), SELECT (finished_at), SELECT (id), SELECT (items_changed), SELECT (items_seen), SELECT (job_type), SELECT (source_key), SELECT (started_at), SELECT (status), UPDATE (created_at), UPDATE (cursor), UPDATE (error_count), UPDATE (finished_at), UPDATE (id), UPDATE (items_changed), UPDATE (items_seen), UPDATE (job_type), UPDATE (source_key), UPDATE (started_at), UPDATE (status) on table public.sync_jobs to authenticated;

grant INSERT (created_at), INSERT (cursor), INSERT (error_count), INSERT (finished_at), INSERT (id), INSERT (items_changed), INSERT (items_seen), INSERT (job_type), INSERT (source_key), INSERT (started_at), INSERT (status), REFERENCES (created_at), REFERENCES (cursor), REFERENCES (error_count), REFERENCES (finished_at), REFERENCES (id), REFERENCES (items_changed), REFERENCES (items_seen), REFERENCES (job_type), REFERENCES (source_key), REFERENCES (started_at), REFERENCES (status), SELECT (created_at), SELECT (cursor), SELECT (error_count), SELECT (finished_at), SELECT (id), SELECT (items_changed), SELECT (items_seen), SELECT (job_type), SELECT (source_key), SELECT (started_at), SELECT (status), UPDATE (created_at), UPDATE (cursor), UPDATE (error_count), UPDATE (finished_at), UPDATE (id), UPDATE (items_changed), UPDATE (items_seen), UPDATE (job_type), UPDATE (source_key), UPDATE (started_at), UPDATE (status) on table public.sync_jobs to service_role;

grant INSERT (category), INSERT (id), INSERT (name), INSERT (slug), REFERENCES (category), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (category), SELECT (id), SELECT (name), SELECT (slug), UPDATE (category), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.tags to anon;

grant INSERT (category), INSERT (id), INSERT (name), INSERT (slug), REFERENCES (category), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (category), SELECT (id), SELECT (name), SELECT (slug), UPDATE (category), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.tags to authenticated;

grant INSERT (category), INSERT (id), INSERT (name), INSERT (slug), REFERENCES (category), REFERENCES (id), REFERENCES (name), REFERENCES (slug), SELECT (category), SELECT (id), SELECT (name), SELECT (slug), UPDATE (category), UPDATE (id), UPDATE (name), UPDATE (slug) on table public.tags to service_role;

grant INSERT (created_at), INSERT (description), INSERT (id), INSERT (image_id), INSERT (legal_agent_placeholder), INSERT (requester_email), INSERT (requester_name), INSERT (resolved_at), INSERT (status), INSERT (target_url), INSERT (work_id), SELECT (created_at), SELECT (description), SELECT (id), SELECT (image_id), SELECT (legal_agent_placeholder), SELECT (requester_email), SELECT (requester_name), SELECT (resolved_at), SELECT (status), SELECT (target_url), SELECT (work_id), UPDATE (created_at), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (legal_agent_placeholder), UPDATE (requester_email), UPDATE (requester_name), UPDATE (resolved_at), UPDATE (status), UPDATE (target_url), UPDATE (work_id) on table public.takedown_requests to authenticated;

grant INSERT (created_at), INSERT (description), INSERT (id), INSERT (image_id), INSERT (legal_agent_placeholder), INSERT (requester_email), INSERT (requester_name), INSERT (resolved_at), INSERT (status), INSERT (target_url), INSERT (work_id), REFERENCES (created_at), REFERENCES (description), REFERENCES (id), REFERENCES (image_id), REFERENCES (legal_agent_placeholder), REFERENCES (requester_email), REFERENCES (requester_name), REFERENCES (resolved_at), REFERENCES (status), REFERENCES (target_url), REFERENCES (work_id), SELECT (created_at), SELECT (description), SELECT (id), SELECT (image_id), SELECT (legal_agent_placeholder), SELECT (requester_email), SELECT (requester_name), SELECT (resolved_at), SELECT (status), SELECT (target_url), SELECT (work_id), UPDATE (created_at), UPDATE (description), UPDATE (id), UPDATE (image_id), UPDATE (legal_agent_placeholder), UPDATE (requester_email), UPDATE (requester_name), UPDATE (resolved_at), UPDATE (status), UPDATE (target_url), UPDATE (work_id) on table public.takedown_requests to service_role;

grant INSERT (created_at), INSERT (id), INSERT (official_channel), INSERT (provider), INSERT (thumbnail_url), INSERT (title), INSERT (video_id), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (official_channel), REFERENCES (provider), REFERENCES (thumbnail_url), REFERENCES (title), REFERENCES (video_id), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (official_channel), SELECT (provider), SELECT (thumbnail_url), SELECT (title), SELECT (video_id), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (official_channel), UPDATE (provider), UPDATE (thumbnail_url), UPDATE (title), UPDATE (video_id), UPDATE (work_id) on table public.trailers to anon;

grant INSERT (created_at), INSERT (id), INSERT (official_channel), INSERT (provider), INSERT (thumbnail_url), INSERT (title), INSERT (video_id), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (official_channel), REFERENCES (provider), REFERENCES (thumbnail_url), REFERENCES (title), REFERENCES (video_id), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (official_channel), SELECT (provider), SELECT (thumbnail_url), SELECT (title), SELECT (video_id), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (official_channel), UPDATE (provider), UPDATE (thumbnail_url), UPDATE (title), UPDATE (video_id), UPDATE (work_id) on table public.trailers to authenticated;

grant INSERT (created_at), INSERT (id), INSERT (official_channel), INSERT (provider), INSERT (thumbnail_url), INSERT (title), INSERT (video_id), INSERT (work_id), REFERENCES (created_at), REFERENCES (id), REFERENCES (official_channel), REFERENCES (provider), REFERENCES (thumbnail_url), REFERENCES (title), REFERENCES (video_id), REFERENCES (work_id), SELECT (created_at), SELECT (id), SELECT (official_channel), SELECT (provider), SELECT (thumbnail_url), SELECT (title), SELECT (video_id), SELECT (work_id), UPDATE (created_at), UPDATE (id), UPDATE (official_channel), UPDATE (provider), UPDATE (thumbnail_url), UPDATE (title), UPDATE (video_id), UPDATE (work_id) on table public.trailers to service_role;

grant INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (isbn13), INSERT (official_url), INSERT (publication_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (isbn13), REFERENCES (official_url), REFERENCES (publication_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (isbn13), SELECT (official_url), SELECT (publication_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (isbn13), UPDATE (official_url), UPDATE (publication_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.volumes to anon;

grant INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (isbn13), INSERT (official_url), INSERT (publication_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (isbn13), REFERENCES (official_url), REFERENCES (publication_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (isbn13), SELECT (official_url), SELECT (publication_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (isbn13), UPDATE (official_url), UPDATE (publication_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.volumes to authenticated;

grant INSERT (created_at), INSERT (edition_id), INSERT (id), INSERT (isbn13), INSERT (official_url), INSERT (publication_date), INSERT (title), INSERT (volume_number), INSERT (work_id), REFERENCES (created_at), REFERENCES (edition_id), REFERENCES (id), REFERENCES (isbn13), REFERENCES (official_url), REFERENCES (publication_date), REFERENCES (title), REFERENCES (volume_number), REFERENCES (work_id), SELECT (created_at), SELECT (edition_id), SELECT (id), SELECT (isbn13), SELECT (official_url), SELECT (publication_date), SELECT (title), SELECT (volume_number), SELECT (work_id), UPDATE (created_at), UPDATE (edition_id), UPDATE (id), UPDATE (isbn13), UPDATE (official_url), UPDATE (publication_date), UPDATE (title), UPDATE (volume_number), UPDATE (work_id) on table public.volumes to service_role;

grant INSERT (character_id), INSERT (role), INSERT (voice_person_id), INSERT (work_id), REFERENCES (character_id), REFERENCES (role), REFERENCES (voice_person_id), REFERENCES (work_id), SELECT (character_id), SELECT (role), SELECT (voice_person_id), SELECT (work_id), UPDATE (character_id), UPDATE (role), UPDATE (voice_person_id), UPDATE (work_id) on table public.work_characters to anon;

grant INSERT (character_id), INSERT (role), INSERT (voice_person_id), INSERT (work_id), REFERENCES (character_id), REFERENCES (role), REFERENCES (voice_person_id), REFERENCES (work_id), SELECT (character_id), SELECT (role), SELECT (voice_person_id), SELECT (work_id), UPDATE (character_id), UPDATE (role), UPDATE (voice_person_id), UPDATE (work_id) on table public.work_characters to authenticated;

grant INSERT (character_id), INSERT (role), INSERT (voice_person_id), INSERT (work_id), REFERENCES (character_id), REFERENCES (role), REFERENCES (voice_person_id), REFERENCES (work_id), SELECT (character_id), SELECT (role), SELECT (voice_person_id), SELECT (work_id), UPDATE (character_id), UPDATE (role), UPDATE (voice_person_id), UPDATE (work_id) on table public.work_characters to service_role;

grant INSERT (genre_id), INSERT (work_id), REFERENCES (genre_id), REFERENCES (work_id), SELECT (genre_id), SELECT (work_id), UPDATE (genre_id), UPDATE (work_id) on table public.work_genres to anon;

grant INSERT (genre_id), INSERT (work_id), REFERENCES (genre_id), REFERENCES (work_id), SELECT (genre_id), SELECT (work_id), UPDATE (genre_id), UPDATE (work_id) on table public.work_genres to authenticated;

grant INSERT (genre_id), INSERT (work_id), REFERENCES (genre_id), REFERENCES (work_id), SELECT (genre_id), SELECT (work_id), UPDATE (genre_id), UPDATE (work_id) on table public.work_genres to service_role;

grant INSERT (character_name), INSERT (person_id), INSERT (role), INSERT (work_id), REFERENCES (character_name), REFERENCES (person_id), REFERENCES (role), REFERENCES (work_id), SELECT (character_name), SELECT (person_id), SELECT (role), SELECT (work_id), UPDATE (character_name), UPDATE (person_id), UPDATE (role), UPDATE (work_id) on table public.work_people to anon;

grant INSERT (character_name), INSERT (person_id), INSERT (role), INSERT (work_id), REFERENCES (character_name), REFERENCES (person_id), REFERENCES (role), REFERENCES (work_id), SELECT (character_name), SELECT (person_id), SELECT (role), SELECT (work_id), UPDATE (character_name), UPDATE (person_id), UPDATE (role), UPDATE (work_id) on table public.work_people to authenticated;

grant INSERT (character_name), INSERT (person_id), INSERT (role), INSERT (work_id), REFERENCES (character_name), REFERENCES (person_id), REFERENCES (role), REFERENCES (work_id), SELECT (character_name), SELECT (person_id), SELECT (role), SELECT (work_id), UPDATE (character_name), UPDATE (person_id), UPDATE (role), UPDATE (work_id) on table public.work_people to service_role;

grant INSERT (created_at), INSERT (from_work_id), INSERT (id), INSERT (relation_type), INSERT (to_work_id), REFERENCES (created_at), REFERENCES (from_work_id), REFERENCES (id), REFERENCES (relation_type), REFERENCES (to_work_id), SELECT (created_at), SELECT (from_work_id), SELECT (id), SELECT (relation_type), SELECT (to_work_id), UPDATE (created_at), UPDATE (from_work_id), UPDATE (id), UPDATE (relation_type), UPDATE (to_work_id) on table public.work_relations to anon;

grant INSERT (created_at), INSERT (from_work_id), INSERT (id), INSERT (relation_type), INSERT (to_work_id), REFERENCES (created_at), REFERENCES (from_work_id), REFERENCES (id), REFERENCES (relation_type), REFERENCES (to_work_id), SELECT (created_at), SELECT (from_work_id), SELECT (id), SELECT (relation_type), SELECT (to_work_id), UPDATE (created_at), UPDATE (from_work_id), UPDATE (id), UPDATE (relation_type), UPDATE (to_work_id) on table public.work_relations to authenticated;

grant INSERT (created_at), INSERT (from_work_id), INSERT (id), INSERT (relation_type), INSERT (to_work_id), REFERENCES (created_at), REFERENCES (from_work_id), REFERENCES (id), REFERENCES (relation_type), REFERENCES (to_work_id), SELECT (created_at), SELECT (from_work_id), SELECT (id), SELECT (relation_type), SELECT (to_work_id), UPDATE (created_at), UPDATE (from_work_id), UPDATE (id), UPDATE (relation_type), UPDATE (to_work_id) on table public.work_relations to service_role;

grant INSERT (entity_id), INSERT (role), INSERT (work_id), REFERENCES (entity_id), REFERENCES (role), REFERENCES (work_id), SELECT (entity_id), SELECT (role), SELECT (work_id), UPDATE (entity_id), UPDATE (role), UPDATE (work_id) on table public.work_studios_publishers to anon;

grant INSERT (entity_id), INSERT (role), INSERT (work_id), REFERENCES (entity_id), REFERENCES (role), REFERENCES (work_id), SELECT (entity_id), SELECT (role), SELECT (work_id), UPDATE (entity_id), UPDATE (role), UPDATE (work_id) on table public.work_studios_publishers to authenticated;

grant INSERT (entity_id), INSERT (role), INSERT (work_id), REFERENCES (entity_id), REFERENCES (role), REFERENCES (work_id), SELECT (entity_id), SELECT (role), SELECT (work_id), UPDATE (entity_id), UPDATE (role), UPDATE (work_id) on table public.work_studios_publishers to service_role;

grant INSERT (tag_id), INSERT (work_id), REFERENCES (tag_id), REFERENCES (work_id), SELECT (tag_id), SELECT (work_id), UPDATE (tag_id), UPDATE (work_id) on table public.work_tags to anon;

grant INSERT (tag_id), INSERT (work_id), REFERENCES (tag_id), REFERENCES (work_id), SELECT (tag_id), SELECT (work_id), UPDATE (tag_id), UPDATE (work_id) on table public.work_tags to authenticated;

grant INSERT (tag_id), INSERT (work_id), REFERENCES (tag_id), REFERENCES (work_id), SELECT (tag_id), SELECT (work_id), UPDATE (tag_id), UPDATE (work_id) on table public.work_tags to service_role;

grant INSERT (age_rating), INSERT (blurb_ai_generated), INSERT (blurb_reviewed), INSERT (canonical_title), INSERT (created_at), INSERT (description), INSERT (featured), INSERT (format), INSERT (id), INSERT (is_adult), INSERT (native_title), INSERT (origin_language), INSERT (original_blurb), INSERT (popularity_score), INSERT (publication_state), INSERT (publication_year), INSERT (search_document), INSERT (season), INSERT (season_year), INSERT (slug), INSERT (source_primary), INSERT (spoiler_risk), INSERT (status), INSERT (updated_at), INSERT (work_type), REFERENCES (age_rating), REFERENCES (blurb_ai_generated), REFERENCES (blurb_reviewed), REFERENCES (canonical_title), REFERENCES (created_at), REFERENCES (description), REFERENCES (featured), REFERENCES (format), REFERENCES (id), REFERENCES (is_adult), REFERENCES (native_title), REFERENCES (origin_language), REFERENCES (original_blurb), REFERENCES (popularity_score), REFERENCES (publication_state), REFERENCES (publication_year), REFERENCES (search_document), REFERENCES (season), REFERENCES (season_year), REFERENCES (slug), REFERENCES (source_primary), REFERENCES (spoiler_risk), REFERENCES (status), REFERENCES (updated_at), REFERENCES (work_type), SELECT (age_rating), SELECT (blurb_ai_generated), SELECT (blurb_reviewed), SELECT (canonical_title), SELECT (created_at), SELECT (description), SELECT (featured), SELECT (format), SELECT (id), SELECT (is_adult), SELECT (native_title), SELECT (origin_language), SELECT (original_blurb), SELECT (popularity_score), SELECT (publication_state), SELECT (publication_year), SELECT (search_document), SELECT (season), SELECT (season_year), SELECT (slug), SELECT (source_primary), SELECT (spoiler_risk), SELECT (status), SELECT (updated_at), SELECT (work_type), UPDATE (age_rating), UPDATE (blurb_ai_generated), UPDATE (blurb_reviewed), UPDATE (canonical_title), UPDATE (created_at), UPDATE (description), UPDATE (featured), UPDATE (format), UPDATE (id), UPDATE (is_adult), UPDATE (native_title), UPDATE (origin_language), UPDATE (original_blurb), UPDATE (popularity_score), UPDATE (publication_state), UPDATE (publication_year), UPDATE (search_document), UPDATE (season), UPDATE (season_year), UPDATE (slug), UPDATE (source_primary), UPDATE (spoiler_risk), UPDATE (status), UPDATE (updated_at), UPDATE (work_type) on table public.works to anon;

grant INSERT (age_rating), INSERT (blurb_ai_generated), INSERT (blurb_reviewed), INSERT (canonical_title), INSERT (created_at), INSERT (description), INSERT (featured), INSERT (format), INSERT (id), INSERT (is_adult), INSERT (native_title), INSERT (origin_language), INSERT (original_blurb), INSERT (popularity_score), INSERT (publication_state), INSERT (publication_year), INSERT (search_document), INSERT (season), INSERT (season_year), INSERT (slug), INSERT (source_primary), INSERT (spoiler_risk), INSERT (status), INSERT (updated_at), INSERT (work_type), REFERENCES (age_rating), REFERENCES (blurb_ai_generated), REFERENCES (blurb_reviewed), REFERENCES (canonical_title), REFERENCES (created_at), REFERENCES (description), REFERENCES (featured), REFERENCES (format), REFERENCES (id), REFERENCES (is_adult), REFERENCES (native_title), REFERENCES (origin_language), REFERENCES (original_blurb), REFERENCES (popularity_score), REFERENCES (publication_state), REFERENCES (publication_year), REFERENCES (search_document), REFERENCES (season), REFERENCES (season_year), REFERENCES (slug), REFERENCES (source_primary), REFERENCES (spoiler_risk), REFERENCES (status), REFERENCES (updated_at), REFERENCES (work_type), SELECT (age_rating), SELECT (blurb_ai_generated), SELECT (blurb_reviewed), SELECT (canonical_title), SELECT (created_at), SELECT (description), SELECT (featured), SELECT (format), SELECT (id), SELECT (is_adult), SELECT (native_title), SELECT (origin_language), SELECT (original_blurb), SELECT (popularity_score), SELECT (publication_state), SELECT (publication_year), SELECT (search_document), SELECT (season), SELECT (season_year), SELECT (slug), SELECT (source_primary), SELECT (spoiler_risk), SELECT (status), SELECT (updated_at), SELECT (work_type), UPDATE (age_rating), UPDATE (blurb_ai_generated), UPDATE (blurb_reviewed), UPDATE (canonical_title), UPDATE (created_at), UPDATE (description), UPDATE (featured), UPDATE (format), UPDATE (id), UPDATE (is_adult), UPDATE (native_title), UPDATE (origin_language), UPDATE (original_blurb), UPDATE (popularity_score), UPDATE (publication_state), UPDATE (publication_year), UPDATE (search_document), UPDATE (season), UPDATE (season_year), UPDATE (slug), UPDATE (source_primary), UPDATE (spoiler_risk), UPDATE (status), UPDATE (updated_at), UPDATE (work_type) on table public.works to authenticated;

grant INSERT (age_rating), INSERT (blurb_ai_generated), INSERT (blurb_reviewed), INSERT (canonical_title), INSERT (created_at), INSERT (description), INSERT (featured), INSERT (format), INSERT (id), INSERT (is_adult), INSERT (native_title), INSERT (origin_language), INSERT (original_blurb), INSERT (popularity_score), INSERT (publication_state), INSERT (publication_year), INSERT (search_document), INSERT (season), INSERT (season_year), INSERT (slug), INSERT (source_primary), INSERT (spoiler_risk), INSERT (status), INSERT (updated_at), INSERT (work_type), REFERENCES (age_rating), REFERENCES (blurb_ai_generated), REFERENCES (blurb_reviewed), REFERENCES (canonical_title), REFERENCES (created_at), REFERENCES (description), REFERENCES (featured), REFERENCES (format), REFERENCES (id), REFERENCES (is_adult), REFERENCES (native_title), REFERENCES (origin_language), REFERENCES (original_blurb), REFERENCES (popularity_score), REFERENCES (publication_state), REFERENCES (publication_year), REFERENCES (search_document), REFERENCES (season), REFERENCES (season_year), REFERENCES (slug), REFERENCES (source_primary), REFERENCES (spoiler_risk), REFERENCES (status), REFERENCES (updated_at), REFERENCES (work_type), SELECT (age_rating), SELECT (blurb_ai_generated), SELECT (blurb_reviewed), SELECT (canonical_title), SELECT (created_at), SELECT (description), SELECT (featured), SELECT (format), SELECT (id), SELECT (is_adult), SELECT (native_title), SELECT (origin_language), SELECT (original_blurb), SELECT (popularity_score), SELECT (publication_state), SELECT (publication_year), SELECT (search_document), SELECT (season), SELECT (season_year), SELECT (slug), SELECT (source_primary), SELECT (spoiler_risk), SELECT (status), SELECT (updated_at), SELECT (work_type), UPDATE (age_rating), UPDATE (blurb_ai_generated), UPDATE (blurb_reviewed), UPDATE (canonical_title), UPDATE (created_at), UPDATE (description), UPDATE (featured), UPDATE (format), UPDATE (id), UPDATE (is_adult), UPDATE (native_title), UPDATE (origin_language), UPDATE (original_blurb), UPDATE (popularity_score), UPDATE (publication_state), UPDATE (publication_year), UPDATE (search_document), UPDATE (season), UPDATE (season_year), UPDATE (slug), UPDATE (source_primary), UPDATE (spoiler_risk), UPDATE (status), UPDATE (updated_at), UPDATE (work_type) on table public.works to service_role;

insert into public.source_configs(source_key,display_name,status,enabled,license_url,commercial_allowed,requests_per_second,owner_notes) values
 ('open_library','Open Library','manual_lookup',true,'https://openlibrary.org/developers/api',false,1,'Human-initiated low-volume lookup only. No bulk ingestion or high-traffic commercial backend.'),
 ('anilist','AniList','off',false,'https://docs.anilist.co/guide/terms-of-use',false,0,'Disabled pending written authorization for competing anime/manga discovery use.'),
 ('google_books','Google Books','off',false,'https://developers.google.com/books/docs/v1/using',false,0,'Stub only pending quota, commercial terms and attribution review.'),
 ('wikidata','Wikidata','off',false,'https://www.wikidata.org/wiki/Wikidata:Licensing',false,0,'Stub only; review media separately.'),
 ('tmdb','TMDB','off',false,'https://www.themoviedb.org/api-terms-of-use',false,0,'Stub only; written commercial agreement required.'),
 ('mangadex','MangaDex','blocked',false,'https://mangadex.org/terms',false,0,'Blocked pending written permission.'),
 ('myanimelist','MyAnimeList','off',false,'https://myanimelist.net/apiconfig/references/api/v2',false,0,'Stub only; commercial terms not approved.'),
 ('jikan','Jikan','blocked',false,'https://jikan.moe/',false,0,'Blocked in production; dev/test only and disabled.') on conflict(source_key) do nothing;
 insert into public.shop_categories(name,slug,sort_order) values ('Manga','manga',1),('Light Novels','light-novels',2),('Comics','comics',3),('Merchandise','merchandise',4) on conflict(slug) do nothing;
 insert into public.site_settings(key,value,is_public) values ('contact_email','"atmarekhasupport@gmail.com"',true),('affiliate_disclosure','"Animangahub may earn a commission when you buy through qualifying links. This does not change the price you pay."',true),('affiliate_revenue_model','"affiliate_commissions_only"',false),('click_retention_days','90',false),('cookie_consent_required','true',true) on conflict(key) do nothing;
 insert into public.profiles(user_id,email,role) select id,email,case when lower(coalesce(email,''))='rohitbaswaraj@gmail.com' then 'owner' else 'viewer' end from auth.users on conflict(user_id) do nothing;