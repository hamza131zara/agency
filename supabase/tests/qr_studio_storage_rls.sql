-- SDC QR Studio private asset Storage RLS regression test.
-- All temporary Auth/business/storage rows are rolled back at the end.

begin;

create temp table qr_storage_test_ids (owner_a uuid, owner_b uuid, business_a uuid, business_b uuid);
create temp table qr_storage_test_flags (cross_business_upload_blocked boolean);
create temp table qr_storage_test_results (
  owner_a_own_upload_visible bigint,
  owner_a_cross_upload_blocked boolean,
  owner_a_own_read bigint,
  owner_a_other_read bigint,
  owner_b_own_upload_visible bigint,
  owner_b_own_read bigint,
  owner_b_other_read bigint
);
grant select on qr_storage_test_ids, qr_storage_test_flags to authenticated;
grant insert on qr_storage_test_flags, qr_storage_test_results to authenticated;

insert into auth.users(id,aud,role,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at)
values
('7f9a2e1a-3f27-4d91-ae7f-000000000004','authenticated','authenticated','qr-storage-owner-a@example.invalid',now(),
 '{"provider":"email","providers":["email"]}'::jsonb,'{"display_name":"Storage Owner A"}'::jsonb,now(),now()),
('7f9a2e1a-3f27-4d91-ae7f-000000000005','authenticated','authenticated','qr-storage-owner-b@example.invalid',now(),
 '{"provider":"email","providers":["email"]}'::jsonb,'{"display_name":"Storage Owner B"}'::jsonb,now(),now());

insert into qr_storage_test_ids
values(
 '7f9a2e1a-3f27-4d91-ae7f-000000000004',
 '7f9a2e1a-3f27-4d91-ae7f-000000000005',
 gen_random_uuid(),gen_random_uuid()
);

insert into public.businesses(id,owner_user_id,created_by,name,slug,business_type,contact_email,currency)
select business_a,owner_a,owner_a,'QR Storage Test A','qr-storage-test-a','other','qr-storage-owner-a@example.invalid','PKR'
from qr_storage_test_ids
union all
select business_b,owner_b,owner_b,'QR Storage Test B','qr-storage-test-b','other','qr-storage-owner-b@example.invalid','PKR'
from qr_storage_test_ids;

set local role authenticated;
select set_config('request.jwt.claim.sub',(select owner_a::text from qr_storage_test_ids),true);

insert into storage.objects(bucket_id,name,owner,owner_id,metadata)
select 'qr-studio-assets','business/'||business_a::text||'/branding/storage-test-a.png',
       owner_a,owner_a::text,'{"mimetype":"image/png","size":1}'::jsonb
from qr_storage_test_ids;

do $$
begin
  begin
    insert into storage.objects(bucket_id,name,owner,owner_id,metadata)
    select 'qr-studio-assets','business/'||business_b::text||'/branding/forbidden-cross-business.png',
           owner_a,owner_a::text,'{"mimetype":"image/png","size":1}'::jsonb
    from qr_storage_test_ids;
    insert into qr_storage_test_flags values(false);
  exception when insufficient_privilege then
    insert into qr_storage_test_flags values(true);
  end;
end;
$$;

insert into qr_storage_test_results(
  owner_a_own_upload_visible,owner_a_cross_upload_blocked,owner_a_own_read,owner_a_other_read
)
select
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_a::text||'/branding/storage-test-a.png'),
  (select cross_business_upload_blocked from qr_storage_test_flags),
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_a::text||'/branding/storage-test-a.png'),
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_b::text||'/branding/forbidden-cross-business.png');

select set_config('request.jwt.claim.sub',(select owner_b::text from qr_storage_test_ids),true);

insert into storage.objects(bucket_id,name,owner,owner_id,metadata)
select 'qr-studio-assets','business/'||business_b::text||'/branding/storage-test-b.png',
       owner_b,owner_b::text,'{"mimetype":"image/png","size":1}'::jsonb
from qr_storage_test_ids;

insert into qr_storage_test_results(owner_b_own_upload_visible,owner_b_own_read,owner_b_other_read)
select
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_b::text||'/branding/storage-test-b.png'),
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_b::text||'/branding/storage-test-b.png'),
  (select count(*) from storage.objects o,qr_storage_test_ids i
   where o.bucket_id='qr-studio-assets' and o.name='business/'||i.business_a::text||'/branding/storage-test-a.png');

reset role;

do $$
begin
  if not exists (
    select 1 from qr_storage_test_results
    where owner_a_own_upload_visible=1
      and owner_a_cross_upload_blocked is true
      and owner_a_own_read=1
      and owner_a_other_read=0
  ) then
    raise exception 'QR Studio Storage policy failed for owner A';
  end if;
  if not exists (
    select 1 from qr_storage_test_results
    where owner_b_own_upload_visible=1
      and owner_b_own_read=1
      and owner_b_other_read=0
  ) then
    raise exception 'QR Studio Storage policy failed for owner B';
  end if;
end;
$$;

select * from qr_storage_test_results;
rollback;
