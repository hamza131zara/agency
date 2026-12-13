
-- QR Studio policy and index hardening: avoid overlapping permissive policies.
drop policy if exists "qr_studio_profile_read_own" on public.qr_studio_profiles;
drop policy if exists "qr_studio_profile_read_teammates" on public.qr_studio_profiles;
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
      and teammate_membership.membership_status = 'active'
      and private.has_business_role(own_membership.business_id, null)
  )
);

-- Category management: explicit policies per operation.
drop policy if exists "qr_studio_category_read" on public.business_categories;
drop policy if exists "qr_studio_category_manage" on public.business_categories;
create policy "qr_studio_category_read" on public.business_categories
for select to authenticated using (private.has_business_role(business_id, null));
create policy "qr_studio_category_insert" on public.business_categories
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_category_update" on public.business_categories
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_category_delete" on public.business_categories
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']));

-- Menu item management.
drop policy if exists "qr_studio_item_read" on public.business_items;
drop policy if exists "qr_studio_item_manage" on public.business_items;
create policy "qr_studio_item_read" on public.business_items
for select to authenticated using (private.has_business_role(business_id, null));
create policy "qr_studio_item_insert" on public.business_items
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_item_update" on public.business_items
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_item_delete" on public.business_items
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']));

-- Dining table management.
drop policy if exists "qr_studio_table_read" on public.business_tables;
drop policy if exists "qr_studio_table_manage" on public.business_tables;
create policy "qr_studio_table_read" on public.business_tables
for select to authenticated using (private.has_business_role(business_id, null));
create policy "qr_studio_table_insert" on public.business_tables
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_table_update" on public.business_tables
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));
create policy "qr_studio_table_delete" on public.business_tables
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']));

-- Cover foreign keys and prevent concurrent duplicate pending invitations.
create index if not exists businesses_owner_user_id_idx on public.businesses(owner_user_id);
create index if not exists businesses_created_by_idx on public.businesses(created_by);
create index if not exists business_memberships_invited_by_idx on public.business_memberships(invited_by);
create index if not exists business_items_category_id_idx on public.business_items(category_id);
create index if not exists business_invitations_business_id_idx on public.business_invitations(business_id);
create index if not exists business_invitations_invited_by_idx on public.business_invitations(invited_by);
create unique index if not exists business_invitations_pending_unique_idx
  on public.business_invitations(business_id, lower(invited_email))
  where status = 'pending';
