-- Keep one canonical business workspace per owner.
-- Empty duplicate rows left by simultaneous signup/confirmation callbacks
-- are removed, but deletion is refused if a duplicate contains business data.
do $$
declare
  duplicate_business record;
begin
  for duplicate_business in
    select id
    from (
      select b.id,
             row_number() over (
               partition by b.owner_user_id
               order by b.created_at asc, b.id asc
             ) as owner_workspace_number
      from public.businesses b
    ) ranked
    where owner_workspace_number > 1
  loop
    if exists (select 1 from public.business_categories where business_id = duplicate_business.id)
       or exists (select 1 from public.business_items where business_id = duplicate_business.id)
       or exists (select 1 from public.business_tables where business_id = duplicate_business.id)
       or exists (select 1 from public.business_invitations where business_id = duplicate_business.id)
       or exists (
         select 1 from storage.objects
         where bucket_id = 'qr-studio-assets'
           and name like 'business/' || duplicate_business.id::text || '/%'
       ) then
      raise exception 'Duplicate workspace % contains business data; refusing automatic deletion',
        duplicate_business.id;
    end if;
    delete from public.businesses where id = duplicate_business.id;
  end loop;
end;
$$;

create unique index if not exists business_single_workspace_per_owner_uidx
  on public.businesses(owner_user_id);
