-- Public takedown intake: rate-limited by email, with no IP collection.
create or replace function public.submit_takedown_request(
 p_requester_name text,
 p_requester_email text,
 p_target_url text,
 p_description text
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
 v_id uuid;
 v_email text := lower(trim(coalesce(p_requester_email,'')));
 v_name text := trim(coalesce(p_requester_name,''));
 v_description text := trim(coalesce(p_description,''));
 v_url text := trim(coalesce(p_target_url,''));
 v_recent integer;
begin
 if length(v_name) < 2 or length(v_name) > 120 then
   raise exception 'Enter a name between 2 and 120 characters.';
 end if;
 if length(v_email) > 254 or v_email !~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' then
   raise exception 'Enter a valid email address.';
 end if;
 if length(v_description) < 30 or length(v_description) > 4000 then
   raise exception 'Describe the request in 30 to 4000 characters.';
 end if;
 if v_url <> '' and (length(v_url) > 2048 or v_url !~ '^https?://') then
   raise exception 'Target URL must be a valid HTTP or HTTPS URL.';
 end if;
 select count(*) into v_recent from public.takedown_requests
 where lower(requester_email)=v_email and created_at > now()-interval '1 hour';
 if v_recent >= 3 then raise exception 'Too many requests from this email. Please try again later.'; end if;
 insert into public.takedown_requests(requester_name,requester_email,target_url,description)
 values(v_name,v_email,nullif(v_url,''),v_description) returning id into v_id;
 return v_id;
end;
$$;
revoke all on function public.submit_takedown_request(text,text,text,text) from public;
grant execute on function public.submit_takedown_request(text,text,text,text) to anon,authenticated;
