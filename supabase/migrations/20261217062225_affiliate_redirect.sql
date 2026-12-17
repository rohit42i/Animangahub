-- Affiliate redirect click logging uses coarse fields only; no IP, user ID or fingerprint.
create or replace function private.is_approved_affiliate_program(program_uuid uuid)
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$
 select exists(select 1 from public.affiliate_programs a where a.id=program_uuid and a.status='approved' and a.terms_reviewed_at is not null and a.terms_reviewed_at >= now()-interval '90 days');
$$;
create or replace function public.record_shop_click(p_link_id uuid,p_referrer_path text default null,p_coarse_country text default null)
returns void language plpgsql security definer
set search_path = public, private, pg_temp
as $$
declare v_path text:=left(coalesce(p_referrer_path,''),200);v_country text:=upper(left(coalesce(p_coarse_country,''),2));
begin
 if not exists(select 1 from public.shop_product_links l join public.shop_products p on p.id=l.product_id where l.id=p_link_id and l.status='active' and p.status='published' and private.is_approved_affiliate_program(l.program_id)) then return; end if;
 if v_path !~ '^/' then v_path:=''; end if;
 if v_country !~ '^[A-Z]{2}$' then v_country:=''; end if;
 insert into public.shop_clicks(link_id,referrer_path,coarse_country) values(p_link_id,nullif(v_path,''),nullif(v_country,''));
end;
$$;
revoke all on function public.record_shop_click(uuid,text,text) from public;
grant execute on function public.record_shop_click(uuid,text,text) to anon,authenticated;
