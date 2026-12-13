-- Team role and membership lifecycle management.
-- This SECURITY DEFINER RPC is the only browser-authorized path for staff
-- role changes and soft removal; direct UPDATE/DELETE on memberships remains revoked.
create or replace function public.manage_business_member(
  p_business_id uuid,
  p_user_id uuid,
  p_action text,
  p_role text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_role text;
  target_role text;
  target_status text;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  select m.role into actor_role
    from public.business_memberships as m
   where m.business_id = p_business_id
     and m.user_id = (select auth.uid())
     and m.membership_status = 'active';

  if actor_role is null or actor_role not in ('owner','manager') then
    raise exception 'Owner or manager access required' using errcode = '42501';
  end if;

  if p_user_id = (select auth.uid()) then
    raise exception 'You cannot change or suspend your own membership' using errcode = '42501';
  end if;

  select m.role, m.membership_status into target_role, target_status
    from public.business_memberships as m
   where m.business_id = p_business_id
     and m.user_id = p_user_id
   for update;

  if target_role is null then
    raise exception 'Team member not found' using errcode = 'P0002';
  end if;

  if target_role = 'owner' then
    raise exception 'The business owner cannot be changed or suspended here' using errcode = '42501';
  end if;

  if actor_role = 'manager' and target_role = 'manager' then
    raise exception 'Managers cannot manage another manager' using errcode = '42501';
  end if;

  if p_action = 'change_role' then
    if p_role is null or p_role not in ('manager','waiter','kitchen','counter') then
      raise exception 'Choose a valid staff role' using errcode = '22023';
    end if;
    if actor_role = 'manager' and p_role = 'manager' then
      raise exception 'Only the owner can assign the manager role' using errcode = '42501';
    end if;
    update public.business_memberships
       set role = p_role, updated_at = now()
     where business_id = p_business_id and user_id = p_user_id;
  elsif p_action = 'suspend' then
    if target_status = 'suspended' then return; end if;
    update public.business_memberships
       set membership_status = 'suspended', updated_at = now()
     where business_id = p_business_id and user_id = p_user_id;
  elsif p_action = 'reactivate' then
    if target_status = 'active' then return; end if;
    update public.business_memberships
       set membership_status = 'active', updated_at = now()
     where business_id = p_business_id and user_id = p_user_id;
  else
    raise exception 'Unsupported team management action' using errcode = '22023';
  end if;
end;
$$;

revoke all on function public.manage_business_member(uuid,uuid,text,text) from public, anon, authenticated;
grant execute on function public.manage_business_member(uuid,uuid,text,text) to authenticated, service_role;

-- Active workspace users may still identify a suspended member in their team roster.
drop policy if exists "qr_studio_profile_read_visible" on public.qr_studio_profiles;
create policy "qr_studio_profile_read_visible" on public.qr_studio_profiles
for select to authenticated
using (
  id = (select auth.uid())
  or exists (
    select 1
    from public.business_memberships as own_membership
    join public.business_memberships as teammate_membership
      on teammate_membership.business_id = own_membership.business_id
    where own_membership.user_id = (select auth.uid())
      and own_membership.membership_status = 'active'
      and teammate_membership.user_id = qr_studio_profiles.id
      and teammate_membership.membership_status in ('active','suspended')
      and private.has_business_role(own_membership.business_id, null)
  )
);
