-- Owner-only role assignment. The owner cannot demote themselves or grant another owner.
create or replace function private.assign_user_role(target_user uuid,new_role text)
returns void language plpgsql security definer
set search_path = public, auth, pg_temp
as $$
begin
 if not private.is_owner() then raise exception 'owner access required' using errcode='42501'; end if;
 if new_role not in ('viewer','editor','admin') then raise exception 'invalid role'; end if;
 if target_user=auth.uid() then raise exception 'you cannot change your own role' using errcode='42501'; end if;
 update public.profiles set role=new_role where user_id=target_user;
 if not found then raise exception 'profile not found'; end if;
end;
$$;
revoke all on function private.assign_user_role(uuid,text) from public,anon,authenticated;
create or replace function public.assign_user_role(p_user_id uuid,p_role text)
returns void language plpgsql security definer
set search_path = public, private, auth, pg_temp
as $$
begin
 perform private.assign_user_role(p_user_id,p_role);
end;
$$;
revoke all on function public.assign_user_role(uuid,text) from public,anon;
grant execute on function public.assign_user_role(uuid,text) to authenticated;
