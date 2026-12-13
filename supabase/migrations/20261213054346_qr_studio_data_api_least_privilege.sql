-- Least-privilege Data API grants for SDC QR Studio.
revoke all on table
  public.qr_studio_profiles,
  public.businesses,
  public.business_memberships,
  public.business_subscriptions,
  public.business_settings,
  public.business_tables,
  public.business_categories,
  public.business_items,
  public.business_invitations
from public, anon, authenticated;

revoke usage on schema public from public, anon;
grant usage on schema public to authenticated, service_role;

grant select, update on public.qr_studio_profiles to authenticated;
grant select, insert, update on public.businesses to authenticated;
grant select, insert on public.business_memberships to authenticated;
grant select on public.business_subscriptions to authenticated;
grant select, update on public.business_settings to authenticated;
grant select, insert, update, delete on public.business_tables to authenticated;
grant select, insert, update, delete on public.business_categories to authenticated;
grant select, insert, update, delete on public.business_items to authenticated;
grant select, update on public.business_invitations to authenticated;

grant all on table
  public.qr_studio_profiles,
  public.businesses,
  public.business_memberships,
  public.business_subscriptions,
  public.business_settings,
  public.business_tables,
  public.business_categories,
  public.business_items,
  public.business_invitations
to service_role;
