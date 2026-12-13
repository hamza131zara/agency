-- Restrict business administration writes to owner and manager roles.
drop policy if exists "qr_studio_category_insert" on public.business_categories;
create policy "qr_studio_category_insert" on public.business_categories
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_category_update" on public.business_categories;
create policy "qr_studio_category_update" on public.business_categories
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager']))
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_category_delete" on public.business_categories;
create policy "qr_studio_category_delete" on public.business_categories
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager']));

drop policy if exists "qr_studio_item_insert" on public.business_items;
create policy "qr_studio_item_insert" on public.business_items
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_item_update" on public.business_items;
create policy "qr_studio_item_update" on public.business_items
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager']))
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_item_delete" on public.business_items;
create policy "qr_studio_item_delete" on public.business_items
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager']));

drop policy if exists "qr_studio_table_insert" on public.business_tables;
create policy "qr_studio_table_insert" on public.business_tables
for insert to authenticated
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_table_update" on public.business_tables;
create policy "qr_studio_table_update" on public.business_tables
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager']))
with check (private.has_business_role(business_id, array['owner','manager']));
drop policy if exists "qr_studio_table_delete" on public.business_tables;
create policy "qr_studio_table_delete" on public.business_tables
for delete to authenticated
using (private.has_business_role(business_id, array['owner','manager']));
