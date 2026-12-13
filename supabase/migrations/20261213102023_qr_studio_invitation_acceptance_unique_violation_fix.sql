-- Avoid PostgreSQL's RLS rejection on INSERT ... ON CONFLICT.
-- Keep insert policy checks and handle only a real unique-violation retry.
create or replace function public.accept_business_invitation(p_invitation_id uuid)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  invitation public.business_invitations%rowtype;
begin
  select *
    into invitation
    from public.business_invitations
   where id = p_invitation_id
     and invited_user_id = (select auth.uid())
     and expires_at > now();

  if not found then
    raise exception 'Invitation not found, expired or not assigned to this account';
  end if;

  if invitation.status = 'accepted' then
    if exists (
      select 1
      from public.business_memberships as existing_membership
      where existing_membership.business_id = invitation.business_id
        and existing_membership.user_id = (select auth.uid())
        and existing_membership.role = invitation.role
        and existing_membership.membership_status = 'active'
    ) then
      return true;
    end if;
    raise exception 'Invitation was already accepted but membership is not active';
  end if;

  if invitation.status <> 'pending' then
    raise exception 'Invitation is no longer pending';
  end if;

  begin
    insert into public.business_memberships(business_id,user_id,role,membership_status,invited_by)
    values (invitation.business_id,(select auth.uid()),invitation.role,'active',invitation.invited_by);
  exception when unique_violation then
    if not exists (
      select 1
      from public.business_memberships as existing_membership
      where existing_membership.business_id = invitation.business_id
        and existing_membership.user_id = (select auth.uid())
        and existing_membership.role = invitation.role
        and existing_membership.membership_status = 'active'
    ) then
      raise;
    end if;
  end;

  update public.business_invitations
     set status = 'accepted'
   where id = invitation.id
     and invited_user_id = (select auth.uid())
     and status = 'pending'
     and expires_at > now();

  if not found then
    if exists (
      select 1
      from public.business_invitations as current_invitation
      join public.business_memberships as current_membership
        on current_membership.business_id = current_invitation.business_id
       and current_membership.user_id = (select auth.uid())
       and current_membership.role = current_invitation.role
       and current_membership.membership_status = 'active'
      where current_invitation.id = invitation.id
        and current_invitation.invited_user_id = (select auth.uid())
        and current_invitation.status = 'accepted'
    ) then
      return true;
    end if;
    raise exception 'Invitation could not be accepted; it may have expired or been revoked';
  end if;

  return true;
end;
$$;

revoke all on function public.accept_business_invitation(uuid) from public, anon;
grant execute on function public.accept_business_invitation(uuid) to authenticated;
