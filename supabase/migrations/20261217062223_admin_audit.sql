-- Append-only admin mutation audit. Sensitive request and secret fields are deliberately excluded.
create or replace function private.audit_admin_mutation()
returns trigger
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
 v_row jsonb;
 v_before jsonb;
 v_after jsonb;
 v_id text;
 v_actor_email text;
begin
 if TG_OP = 'INSERT' then
   v_row := to_jsonb(NEW);
   v_after := v_row - array['requester_name','requester_email','description','tag_value_secret_ref','password','secret','affiliate_tag','url','value'];
   v_id := coalesce(v_row->>'id',v_row->>'slug',v_row->>'key',v_row->>'source_key',v_row->>'user_id');
 elsif TG_OP = 'UPDATE' then
   v_row := to_jsonb(NEW);
   v_before := to_jsonb(OLD) - array['requester_name','requester_email','description','tag_value_secret_ref','password','secret','affiliate_tag','url','value'];
   v_after := v_row - array['requester_name','requester_email','description','tag_value_secret_ref','password','secret','affiliate_tag','url','value'];
   v_id := coalesce(v_row->>'id',v_row->>'slug',v_row->>'key',v_row->>'source_key',v_row->>'user_id');
 else
   v_row := to_jsonb(OLD);
   v_before := v_row - array['requester_name','requester_email','description','tag_value_secret_ref','password','secret','affiliate_tag','url','value'];
   v_id := coalesce(v_row->>'id',v_row->>'slug',v_row->>'key',v_row->>'source_key',v_row->>'user_id');
 end if;
 if TG_TABLE_NAME = 'site_settings' then
   if TG_OP='INSERT' then v_after:=jsonb_build_object('key',v_row->>'key');
   elsif TG_OP='UPDATE' then v_before:=jsonb_build_object('key',to_jsonb(OLD)->>'key');v_after:=jsonb_build_object('key',v_row->>'key');
   else v_before:=jsonb_build_object('key',v_row->>'key'); end if;
 elsif TG_TABLE_NAME = 'profiles' then
   if TG_OP='INSERT' then v_after:=jsonb_build_object('role',v_row->>'role');
   elsif TG_OP='UPDATE' then v_before:=jsonb_build_object('role',to_jsonb(OLD)->>'role');v_after:=jsonb_build_object('role',v_row->>'role');
   else v_before:=jsonb_build_object('role',v_row->>'role'); end if;
 elsif TG_TABLE_NAME = 'takedown_requests' then
   if TG_OP='INSERT' then v_after:=jsonb_build_object('status',v_row->>'status');
   elsif TG_OP='UPDATE' then v_before:=jsonb_build_object('status',to_jsonb(OLD)->>'status');v_after:=jsonb_build_object('status',v_row->>'status');
   else v_before:=jsonb_build_object('status',v_row->>'status'); end if;
 end if;
 v_actor_email := nullif(auth.jwt()->>'email','');
 insert into public.audit_log(actor_id,actor_email,action,entity_type,entity_id,before_data,after_data)
 values(auth.uid(),v_actor_email,lower(TG_OP),TG_TABLE_NAME,v_id,v_before,v_after);
 if TG_OP='DELETE' then return OLD; end if;
 return NEW;
end;
$$;
revoke all on function private.audit_admin_mutation() from public,anon,authenticated;
do $$
declare t text;
begin
 foreach t in array array[
 'works','editions','work_relations','alt_titles','external_ids','people','work_people',
 'studios_publishers','work_studios_publishers','characters','work_characters','genres','tags',
 'work_genres','work_tags','episodes','chapters','volumes','trailers','availability','images',
 'source_configs','review_queue','takedown_requests','affiliate_programs','shop_categories',
 'shop_products','shop_product_links','site_settings','profiles'
 ] loop
  execute format('drop trigger if exists audit_admin_mutation on public.%I',t);
  execute format('create trigger audit_admin_mutation after insert or update or delete on public.%I for each row execute function private.audit_admin_mutation()',t);
 end loop;
end $$;
alter default privileges for role postgres in schema private revoke execute on functions from public;
