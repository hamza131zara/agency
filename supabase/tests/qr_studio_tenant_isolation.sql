-- SDC QR Studio tenant isolation regression test.
-- Run in a disposable/local Supabase database or the hosted SQL editor.
-- All fixtures are wrapped in a transaction and rolled back at the end.

begin;

create temp table qr_rls_test_ids (
  owner_a uuid, owner_b uuid,
  business_a uuid, business_b uuid,
  category_a uuid, category_b uuid,
  item_a uuid, item_b uuid,
  table_a uuid, table_b uuid
);
create temp table qr_rls_test_results (
  test_actor text,
  own_business_visible bigint, other_business_visible bigint,
  own_categories_visible bigint, other_categories_visible bigint,
  own_items_visible bigint, other_items_visible bigint,
  own_tables_visible bigint, other_tables_visible bigint,
  own_files_visible bigint, other_files_visible bigint
);
grant select on qr_rls_test_ids to authenticated;
grant insert on qr_rls_test_results to authenticated;

insert into auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('7f9a2e1a-3f27-4d91-ae7f-000000000001','authenticated','authenticated','qr-rls-owner-a@example.invalid',null,now(),
   '{"provider":"email","providers":["email"]}'::jsonb,'{"display_name":"RLS owner A"}'::jsonb,now(),now()),
  ('7f9a2e1a-3f27-4d91-ae7f-000000000002','authenticated','authenticated','qr-rls-owner-b@example.invalid',null,now(),
   '{"provider":"email","providers":["email"]}'::jsonb,'{"display_name":"RLS owner B"}'::jsonb,now(),now());

insert into qr_rls_test_ids
select
  '7f9a2e1a-3f27-4d91-ae7f-000000000001',
  '7f9a2e1a-3f27-4d91-ae7f-000000000002',
  gen_random_uuid(),gen_random_uuid(),
  gen_random_uuid(),gen_random_uuid(),
  gen_random_uuid(),gen_random_uuid(),
  gen_random_uuid(),gen_random_uuid();

insert into public.businesses(id,owner_user_id,created_by,name,slug,business_type,contact_email,currency)
select business_a,owner_a,owner_a,'RLS Test Business A','qr-rls-test-business-a','other','qr-rls-owner-a@example.invalid','PKR'
from qr_rls_test_ids
union all
select business_b,owner_b,owner_b,'RLS Test Business B','qr-rls-test-business-b','other','qr-rls-owner-b@example.invalid','PKR'
from qr_rls_test_ids;

insert into public.business_categories(id,business_id,name,category_type)
select category_a,business_a,'RLS Test Category A','product' from qr_rls_test_ids
union all
select category_b,business_b,'RLS Test Category B','product' from qr_rls_test_ids;

insert into public.business_items(id,business_id,category_id,name,item_type,price,currency)
select item_a,business_a,category_a,'RLS Test Item A','product',1,'PKR' from qr_rls_test_ids
union all
select item_b,business_b,category_b,'RLS Test Item B','product',1,'PKR' from qr_rls_test_ids;

insert into public.business_tables(id,business_id,table_code,label,capacity)
select table_a,business_a,'rls-test-table-a','RLS Test Table A',1 from qr_rls_test_ids
union all
select table_b,business_b,'rls-test-table-b','RLS Test Table B',1 from qr_rls_test_ids;

insert into storage.objects(bucket_id,name,owner,owner_id,metadata)
select 'qr-studio-assets','business/'||business_a::text||'/branding/rls-test-a.png',owner_a,owner_a::text,'{"mimetype":"image/png","size":1}'::jsonb
from qr_rls_test_ids
union all
select 'qr-studio-assets','business/'||business_b::text||'/branding/rls-test-b.png',owner_b,owner_b::text,'{"mimetype":"image/png","size":1}'::jsonb
from qr_rls_test_ids;

set local role authenticated;
select set_config('request.jwt.claim.sub',(select owner_a::text from qr_rls_test_ids),true);
insert into qr_rls_test_results
select 'owner A',
 (select count(*) from public.businesses where id=business_a),
 (select count(*) from public.businesses where id=business_b),
 (select count(*) from public.business_categories where business_id=business_a),
 (select count(*) from public.business_categories where business_id=business_b),
 (select count(*) from public.business_items where business_id=business_a),
 (select count(*) from public.business_items where business_id=business_b),
 (select count(*) from public.business_tables where business_id=business_a),
 (select count(*) from public.business_tables where business_id=business_b),
 (select count(*) from storage.objects where bucket_id='qr-studio-assets' and name like 'business/'||business_a::text||'/%'),
 (select count(*) from storage.objects where bucket_id='qr-studio-assets' and name like 'business/'||business_b::text||'/%')
from qr_rls_test_ids;

select set_config('request.jwt.claim.sub',(select owner_b::text from qr_rls_test_ids),true);
insert into qr_rls_test_results
select 'owner B',
 (select count(*) from public.businesses where id=business_b),
 (select count(*) from public.businesses where id=business_a),
 (select count(*) from public.business_categories where business_id=business_b),
 (select count(*) from public.business_categories where business_id=business_a),
 (select count(*) from public.business_items where business_id=business_b),
 (select count(*) from public.business_items where business_id=business_a),
 (select count(*) from public.business_tables where business_id=business_b),
 (select count(*) from public.business_tables where business_id=business_a),
 (select count(*) from storage.objects where bucket_id='qr-studio-assets' and name like 'business/'||business_b::text||'/%'),
 (select count(*) from storage.objects where bucket_id='qr-studio-assets' and name like 'business/'||business_a::text||'/%')
from qr_rls_test_ids;

reset role;

do $$
begin
  if exists (
    select 1 from qr_rls_test_results
    where own_business_visible <> 1 or other_business_visible <> 0
       or own_categories_visible <> 1 or other_categories_visible <> 0
       or own_items_visible <> 1 or other_items_visible <> 0
       or own_tables_visible <> 1 or other_tables_visible <> 0
       or own_files_visible <> 1 or other_files_visible <> 0
  ) then
    raise exception 'QR Studio tenant isolation regression detected';
  end if;
  if (select count(*) from qr_rls_test_results) <> 2 then
    raise exception 'QR Studio tenant isolation test did not run for both owners';
  end if;
end;
$$;

select * from qr_rls_test_results order by test_actor;
rollback;
