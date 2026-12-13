-- SDC QR Studio invitation acceptance regression test.
-- Exercises the real RLS-protected RPC, but all fixtures are rolled back.

begin;

create temp table qr_invite_test_ids (
  invitee_id uuid,
  business_id uuid,
  owner_id uuid,
  invitation_id uuid
);
create temp table qr_invite_test_result (
  rpc_accepted boolean,
  membership_role text,
  membership_status text,
  invitation_status text
);
grant select on qr_invite_test_ids to authenticated;
grant insert on qr_invite_test_result to authenticated;

insert into auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values (
  '7f9a2e1a-3f27-4d91-ae7f-000000000003',
  'authenticated','authenticated','qr-invite-acceptance-test@example.invalid',null,now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Invitation acceptance test"}'::jsonb,
  now(),now()
);

insert into qr_invite_test_ids
select
  '7f9a2e1a-3f27-4d91-ae7f-000000000003',
  b.id,
  b.owner_user_id,
  gen_random_uuid()
from public.businesses b
order by b.created_at asc
limit 1;

insert into public.business_invitations (
  id, business_id, invited_email, invited_user_id, role, status, invited_by, expires_at
)
select invitation_id,business_id,'qr-invite-acceptance-test@example.invalid',
       invitee_id,'waiter','pending',owner_id,now()+interval '7 days'
from qr_invite_test_ids;

set local role authenticated;
select set_config('request.jwt.claim.sub',(select invitee_id::text from qr_invite_test_ids),true);
select public.accept_business_invitation((select invitation_id from qr_invite_test_ids));

insert into qr_invite_test_result
select
  true,
  (select role from public.business_memberships m, qr_invite_test_ids i
   where m.business_id=i.business_id and m.user_id=i.invitee_id),
  (select membership_status from public.business_memberships m, qr_invite_test_ids i
   where m.business_id=i.business_id and m.user_id=i.invitee_id),
  (select status from public.business_invitations v, qr_invite_test_ids i
   where v.id=i.invitation_id);

reset role;

do $$
begin
  if not exists (
    select 1 from qr_invite_test_result
    where rpc_accepted is true
      and membership_role = 'waiter'
      and membership_status = 'active'
      and invitation_status = 'accepted'
  ) then
    raise exception 'QR Studio invitation acceptance regression detected';
  end if;
end;
$$;

select * from qr_invite_test_result;
rollback;
