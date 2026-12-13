-- Fix the private QR Studio asset path policies.
-- Always reference storage.objects.name explicitly to avoid resolving
-- "name" to public.businesses.name inside the EXISTS subquery.
drop policy if exists "qr_studio_asset_member_read" on storage.objects;
create policy "qr_studio_asset_member_read" on storage.objects
for select to authenticated
using (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(storage.objects.name))[2]
      and private.has_business_role(b.id, null)
  )
);

drop policy if exists "qr_studio_asset_manager_insert" on storage.objects;
create policy "qr_studio_asset_manager_insert" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(storage.objects.name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
);

drop policy if exists "qr_studio_asset_manager_update" on storage.objects;
create policy "qr_studio_asset_manager_update" on storage.objects
for update to authenticated
using (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(storage.objects.name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
)
with check (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(storage.objects.name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
);

drop policy if exists "qr_studio_asset_manager_delete" on storage.objects;
create policy "qr_studio_asset_manager_delete" on storage.objects
for delete to authenticated
using (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(storage.objects.name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
);
