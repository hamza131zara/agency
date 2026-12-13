-- SDC QR Studio — Phase 3 business workspace schema blueprint
-- REVIEW ONLY: this file has not been applied to a Supabase project.
-- Create a migration locally with: supabase migration new qr_studio_business_workspace
-- Then move this reviewed SQL into the generated migration and test on a dedicated QR Studio project.
-- Authorization is membership-based. Never trust auth user_metadata for roles or business access.

create schema if not exists private;

create table if not exists public.qr_studio_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  email text,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete restrict,
  created_by uuid not null references auth.users(id) on delete restrict,
  name text not null check (length(trim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  business_type text not null check (business_type in (
    'restaurant','cafe','hotel','food_truck','pub_bar','food_store',
    'drink_corner','retail_shop','service_business','other'
  )),
  contact_email text,
  phone text,
  address_text text,
  currency char(3) not null default 'PKR' check (currency ~ '^[A-Z]{3}$'),
  brand_color text not null default '#0f8778' check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  tagline text,
  logo_path text,
  preferred_billing_interval text not null default 'monthly'
    check (preferred_billing_interval in ('monthly','annual')),
  status text not null default 'active' check (status in ('active','suspended','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_memberships (
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','manager','waiter','kitchen','counter')),
  membership_status text not null default 'active' check (membership_status in ('invited','active','suspended')),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (business_id,user_id)
);

create index if not exists business_memberships_user_idx
  on public.business_memberships(user_id, membership_status);
create index if not exists business_memberships_business_role_idx
  on public.business_memberships(business_id, role, membership_status);

create table if not exists public.business_subscriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null unique references public.businesses(id) on delete cascade,
  status text not null default 'trialing' check (status in ('trialing','active','past_due','canceled','expired')),
  billing_interval text not null default 'monthly' check (billing_interval in ('monthly','annual')),
  monthly_price_minor integer not null default 1000 check (monthly_price_minor = 1000),
  annual_price_minor integer not null default 10000 check (annual_price_minor = 10000),
  currency char(3) not null default 'USD' check (currency = 'USD'),
  trial_started_at timestamptz not null default now(),
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  current_period_starts_at timestamptz not null default now(),
  current_period_ends_at timestamptz not null default (now() + interval '7 days'),
  provider text not null default 'not_configured' check (provider in ('not_configured','stripe','manual')),
  provider_customer_id text,
  provider_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_settings (
  business_id uuid primary key references public.businesses(id) on delete cascade,
  timezone text not null default 'Asia/Karachi',
  customer_ordering_enabled boolean not null default true,
  show_order_eta boolean not null default true,
  allow_whatsapp_button boolean not null default false,
  whatsapp_url text,
  telegram_url text,
  customer_contact jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


create table if not exists public.business_tables (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  table_code text not null check (table_code ~ '^[a-z0-9]+(?:-[a-z0-9]+)*
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 80),
  category_type text not null default 'product' check (category_type in ('product','service')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, category_type, name)
);

create table if not exists public.business_items (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  category_id uuid references public.business_categories(id) on delete set null,
  name text not null check (length(trim(name)) between 1 and 120),
  item_type text not null default 'product' check (item_type in ('product','service')),
  description text,
  price numeric(12,2) not null default 0 check (price >= 0),
  currency char(3) not null default 'PKR' check (currency ~ '^[A-Z]{3}$'),
  sku text,
  image_path text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists business_items_business_active_idx
  on public.business_items(business_id, is_active, sort_order);

create table if not exists public.business_invitations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  invited_email text not null,
  invited_user_id uuid references auth.users(id) on delete set null,
  role text not null check (role in ('manager','waiter','kitchen','counter')),
  status text not null default 'pending' check (status in ('pending','accepted','expired','revoked')),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null default (now() + interval '7 days'),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists business_invitations_invitee_idx
  on public.business_invitations(invited_user_id, status, expires_at);

-- This helper can only answer questions about the current authenticated user.
-- The private schema is not exposed through the Supabase Data API.
create or replace function private.has_business_role(
  p_business_id uuid,
  p_allowed_roles text[] default null
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.business_memberships as m
    where m.business_id = p_business_id
      and m.user_id = (select auth.uid())
      and m.membership_status = 'active'
      and (p_allowed_roles is null or m.role = any(p_allowed_roles))
  );
$$;

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function private.guard_business_item_category()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.category_id is not null and not exists (
    select 1
    from public.business_categories as category
    where category.id = new.category_id
      and category.business_id = new.business_id
      and category.category_type = new.item_type
  ) then
    raise exception 'Product/service category must belong to the same business and item type';
  end if;
  return new;
end;
$$;

create or replace function private.guard_business_identity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.owner_user_id is distinct from old.owner_user_id
     or new.created_by is distinct from old.created_by
     or new.slug is distinct from old.slug then
    raise exception 'Business ownership, creator and permanent slug cannot be changed';
  end if;
  return new;
end;
$$;

create or replace function private.guard_invitation_identity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.business_id is distinct from old.business_id
     or new.invited_email is distinct from old.invited_email
     or new.role is distinct from old.role
     or new.invited_by is distinct from old.invited_by
     or new.expires_at is distinct from old.expires_at then
    raise exception 'Invitation identity and assigned role cannot be changed';
  end if;

  -- Permit the server-side invitation service to bind the invited Auth user
  -- exactly once after inviteUserByEmail succeeds. No role/business/email
  -- attributes may change in the same statement.
  if old.invited_user_id is null and new.invited_user_id is not null
     and old.status = 'pending' and new.status = 'pending' then
    return new;
  end if;

  if new.invited_user_id is distinct from old.invited_user_id then
    raise exception 'Invitation account binding cannot be changed';
  end if;

  -- Users may only accept an active invitation. Server-side operators may
  -- also revoke or expire invitations without changing their identity.
  if old.status = 'pending' and new.status = 'accepted' then
    new.accepted_at = now();
    return new;
  elsif old.status = 'pending' and new.status in ('revoked','expired') then
    return new;
  end if;

  raise exception 'Only a pending invitation can change its status';
end;
$$;

create or replace function private.handle_new_qr_studio_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.qr_studio_profiles(id, display_name, email)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name','')), ''),
    new.email
  )
  on conflict (id) do update
    set email = excluded.email,
        updated_at = now();
  return new;
end;
$$;

create or replace function private.bootstrap_business_workspace()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.business_memberships(business_id,user_id,role,membership_status)
  values (new.id,new.owner_user_id,'owner','active')
  on conflict (business_id,user_id) do nothing;

  insert into public.business_subscriptions(
    business_id,status,billing_interval,trial_started_at,trial_ends_at,
    current_period_starts_at,current_period_ends_at
  )
  values (
    new.id,'trialing',new.preferred_billing_interval,now(),now()+interval '7 days',
    now(),now()+interval '7 days'
  )
  on conflict (business_id) do nothing;

  insert into public.business_settings(business_id)
  values (new.id)
  on conflict (business_id) do nothing;

  return new;
end;
$$;

drop trigger if exists qr_studio_auth_user_profile on auth.users;
create trigger qr_studio_auth_user_profile
after insert on auth.users
for each row execute function private.handle_new_qr_studio_user();

drop trigger if exists qr_studio_business_bootstrap on public.businesses;
create trigger qr_studio_business_bootstrap
after insert on public.businesses
for each row execute function private.bootstrap_business_workspace();

drop trigger if exists qr_studio_business_identity_guard on public.businesses;

drop trigger if exists qr_studio_item_category_guard on public.business_items;
create trigger qr_studio_item_category_guard
before insert or update of business_id, category_id, item_type
on public.business_items
for each row execute function private.guard_business_item_category();
create trigger qr_studio_business_identity_guard
before update on public.businesses
for each row execute function private.guard_business_identity();

drop trigger if exists qr_studio_invitation_identity_guard on public.business_invitations;
create trigger qr_studio_invitation_identity_guard
before update on public.business_invitations
for each row execute function private.guard_invitation_identity();

do $$
declare
  target_table text;
begin
  foreach target_table in array array[
    'qr_studio_profiles','businesses','business_memberships','business_subscriptions',
    'business_settings','business_tables','business_categories','business_items','business_invitations'
  ] loop
    execute format('drop trigger if exists %I on public.%I', 'touch_updated_at', target_table);
    if target_table <> 'business_invitations' then
      execute format('create trigger %I before update on public.%I for each row execute function private.touch_updated_at()', 'touch_updated_at', target_table);
    end if;
  end loop;
end;
$$;

alter table public.qr_studio_profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.business_memberships enable row level security;
alter table public.business_subscriptions enable row level security;
alter table public.business_settings enable row level security;
alter table public.business_tables enable row level security;
alter table public.business_categories enable row level security;
alter table public.business_items enable row level security;
alter table public.business_invitations enable row level security;

-- Profiles are private to the signed-in account.
drop policy if exists "qr_studio_profile_read_own" on public.qr_studio_profiles;
create policy "qr_studio_profile_read_own" on public.qr_studio_profiles
for select to authenticated using (id = (select auth.uid()));
drop policy if exists "qr_studio_profile_update_own" on public.qr_studio_profiles;
create policy "qr_studio_profile_update_own" on public.qr_studio_profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- Allow a business member to view only profiles of teammates sharing one of
-- their active business workspaces. This supports staff roster names/emails.
drop policy if exists "qr_studio_profile_read_teammates" on public.qr_studio_profiles;
create policy "qr_studio_profile_read_teammates" on public.qr_studio_profiles
for select to authenticated
using (
  exists (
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

-- A business is visible only to an active member of that business.
drop policy if exists "qr_studio_business_member_read" on public.businesses;
create policy "qr_studio_business_member_read" on public.businesses
for select to authenticated using (private.has_business_role(id, null));
drop policy if exists "qr_studio_business_owner_create" on public.businesses;
create policy "qr_studio_business_owner_create" on public.businesses
for insert to authenticated
with check (
  owner_user_id = (select auth.uid())
  and created_by = (select auth.uid())
);
drop policy if exists "qr_studio_business_owner_manager_update" on public.businesses;
create policy "qr_studio_business_owner_manager_update" on public.businesses
for update to authenticated
using (private.has_business_role(id, array['owner','manager']))
with check (private.has_business_role(id, array['owner','manager']));
-- Business closure is not self-service in this phase. Retention, export and
-- deletion must be handled through a reviewed server-side account-closure workflow.

-- Members can see their own team roster. Membership writes are handled by the
-- invitation acceptance policy/function and the private invitation service.
drop policy if exists "qr_studio_membership_read" on public.business_memberships;
create policy "qr_studio_membership_read" on public.business_memberships
for select to authenticated
using (private.has_business_role(business_id, null));

drop policy if exists "qr_studio_membership_accept_invitation" on public.business_memberships;
create policy "qr_studio_membership_accept_invitation" on public.business_memberships
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and membership_status = 'active'
  and exists (
    select 1
    from public.business_invitations as i
    where i.business_id = business_memberships.business_id
      and i.invited_user_id = (select auth.uid())
      and i.role = business_memberships.role
      and i.status = 'pending'
      and i.expires_at > now()
  )
);

-- Subscription status is readable to active business members. Client-side
-- updates are deliberately not granted; billing webhooks/secure server code own it.
drop policy if exists "qr_studio_subscription_read" on public.business_subscriptions;
create policy "qr_studio_subscription_read" on public.business_subscriptions
for select to authenticated
using (private.has_business_role(business_id, array['owner','manager']));

drop policy if exists "qr_studio_settings_read" on public.business_settings;
create policy "qr_studio_settings_read" on public.business_settings
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_settings_update" on public.business_settings;
create policy "qr_studio_settings_update" on public.business_settings
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager']))
with check (private.has_business_role(business_id, array['owner','manager']));


drop policy if exists "qr_studio_table_read" on public.business_tables;
create policy "qr_studio_table_read" on public.business_tables
for select to authenticated
using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_table_manage" on public.business_tables;
create policy "qr_studio_table_manage" on public.business_tables
for all to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));

drop policy if exists "qr_studio_category_read" on public.business_categories;
create policy "qr_studio_category_read" on public.business_categories
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_category_manage" on public.business_categories;
create policy "qr_studio_category_manage" on public.business_categories
for all to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));

drop policy if exists "qr_studio_item_read" on public.business_items;
create policy "qr_studio_item_read" on public.business_items
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_item_manage" on public.business_items;
create policy "qr_studio_item_manage" on public.business_items
for all to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));

drop policy if exists "qr_studio_invitation_read" on public.business_invitations;
create policy "qr_studio_invitation_read" on public.business_invitations
for select to authenticated
using (
  invited_user_id = (select auth.uid())
  or private.has_business_role(business_id, array['owner','manager'])
);
drop policy if exists "qr_studio_invitation_accept" on public.business_invitations;
create policy "qr_studio_invitation_accept" on public.business_invitations
for update to authenticated
using (
  invited_user_id = (select auth.uid())
  and status = 'pending'
  and expires_at > now()
)
with check (
  invited_user_id = (select auth.uid())
  and status = 'accepted'
);

-- Invited users accept their own pending invitation. This is an invoker function:
-- RLS on both tables still applies and the invitation identity trigger prevents
-- changing the assigned business or role.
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
     and status = 'pending'
     and expires_at > now()
   for update;

  if not found then
    raise exception 'Invitation not found, expired or not assigned to this account';
  end if;

  insert into public.business_memberships(business_id,user_id,role,membership_status,invited_by)
  values (invitation.business_id,(select auth.uid()),invitation.role,'active',invitation.invited_by)
  on conflict (business_id,user_id) do nothing;

  update public.business_invitations
     set status = 'accepted'
   where id = invitation.id;

  return true;
end;
$$;

revoke all on function public.accept_business_invitation(uuid) from public, anon;
grant execute on function public.accept_business_invitation(uuid) to authenticated;

-- The helper schema is not exposed in the Data API. Authenticated clients may
-- execute only the membership-check helper; trigger functions remain private.
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
revoke all on function private.has_business_role(uuid,text[]) from public, anon;
grant execute on function private.has_business_role(uuid,text[]) to authenticated;
revoke all on function private.handle_new_qr_studio_user() from public, anon, authenticated;
revoke all on function private.bootstrap_business_workspace() from public, anon, authenticated;
revoke all on function private.guard_business_identity() from public, anon, authenticated;
revoke all on function private.guard_business_item_category() from public, anon, authenticated;
revoke all on function private.guard_invitation_identity() from public, anon, authenticated;
revoke all on function private.touch_updated_at() from public, anon, authenticated;

grant select, update on public.qr_studio_profiles to authenticated;
grant select, insert, update on public.businesses to authenticated;
grant select, insert on public.business_memberships to authenticated;
grant select on public.business_subscriptions to authenticated;
grant select, update on public.business_settings to authenticated;
grant select, insert, update, delete on public.business_tables to authenticated;
grant select, insert, update, delete on public.business_categories to authenticated;
grant select, insert, update, delete on public.business_items to authenticated;
grant select, update on public.business_invitations to authenticated;

-- Storage bucket for business logos and item images. Objects are private.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values (
  'qr-studio-assets',
  'qr-studio-assets',
  false,
  2097152,
  array['image/png','image/jpeg','image/webp','image/svg+xml']
)
on conflict (id) do nothing;

drop policy if exists "qr_studio_asset_member_read" on storage.objects;
create policy "qr_studio_asset_member_read" on storage.objects
for select to authenticated
using (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
)
with check (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
);

-- Explicit API table grants and RLS work together. If the project's Data API
-- allow-list is restricted, expose only the required qr_studio tables there.
),
  label text not null check (length(trim(label)) between 1 and 60),
  area text check (area is null or length(trim(area)) <= 60),
  capacity smallint not null default 2 check (capacity between 1 and 50),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, table_code)
);
create index if not exists business_tables_business_active_idx
  on public.business_tables(business_id, is_active, sort_order);

create table if not exists public.business_categories (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 80),
  category_type text not null default 'product' check (category_type in ('product','service')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, category_type, name)
);

create table if not exists public.business_items (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  category_id uuid references public.business_categories(id) on delete set null,
  name text not null check (length(trim(name)) between 1 and 120),
  item_type text not null default 'product' check (item_type in ('product','service')),
  description text,
  price numeric(12,2) not null default 0 check (price >= 0),
  currency char(3) not null default 'PKR' check (currency ~ '^[A-Z]{3}$'),
  sku text,
  image_path text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists business_items_business_active_idx
  on public.business_items(business_id, is_active, sort_order);

create table if not exists public.business_invitations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  invited_email text not null,
  invited_user_id uuid references auth.users(id) on delete set null,
  role text not null check (role in ('manager','waiter','kitchen','counter')),
  status text not null default 'pending' check (status in ('pending','accepted','expired','revoked')),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null default (now() + interval '7 days'),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists business_invitations_invitee_idx
  on public.business_invitations(invited_user_id, status, expires_at);

-- This helper can only answer questions about the current authenticated user.
-- The private schema is not exposed through the Supabase Data API.
create or replace function private.has_business_role(
  p_business_id uuid,
  p_allowed_roles text[] default null
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.business_memberships as m
    where m.business_id = p_business_id
      and m.user_id = (select auth.uid())
      and m.membership_status = 'active'
      and (p_allowed_roles is null or m.role = any(p_allowed_roles))
  );
$$;

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function private.guard_business_item_category()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.category_id is not null and not exists (
    select 1
    from public.business_categories as category
    where category.id = new.category_id
      and category.business_id = new.business_id
      and category.category_type = new.item_type
  ) then
    raise exception 'Product/service category must belong to the same business and item type';
  end if;
  return new;
end;
$$;

create or replace function private.guard_business_identity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.owner_user_id is distinct from old.owner_user_id
     or new.created_by is distinct from old.created_by
     or new.slug is distinct from old.slug then
    raise exception 'Business ownership, creator and permanent slug cannot be changed';
  end if;
  return new;
end;
$$;

create or replace function private.guard_invitation_identity()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.business_id is distinct from old.business_id
     or new.invited_email is distinct from old.invited_email
     or new.role is distinct from old.role
     or new.invited_by is distinct from old.invited_by
     or new.expires_at is distinct from old.expires_at then
    raise exception 'Invitation identity and assigned role cannot be changed';
  end if;

  -- Permit the server-side invitation service to bind the invited Auth user
  -- exactly once after inviteUserByEmail succeeds. No role/business/email
  -- attributes may change in the same statement.
  if old.invited_user_id is null and new.invited_user_id is not null
     and old.status = 'pending' and new.status = 'pending' then
    return new;
  end if;

  if new.invited_user_id is distinct from old.invited_user_id then
    raise exception 'Invitation account binding cannot be changed';
  end if;

  -- Users may only accept an active invitation. Server-side operators may
  -- also revoke or expire invitations without changing their identity.
  if old.status = 'pending' and new.status = 'accepted' then
    new.accepted_at = now();
    return new;
  elsif old.status = 'pending' and new.status in ('revoked','expired') then
    return new;
  end if;

  raise exception 'Only a pending invitation can change its status';
end;
$$;

create or replace function private.handle_new_qr_studio_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.qr_studio_profiles(id, display_name, email)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name','')), ''),
    new.email
  )
  on conflict (id) do update
    set email = excluded.email,
        updated_at = now();
  return new;
end;
$$;

create or replace function private.bootstrap_business_workspace()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.business_memberships(business_id,user_id,role,membership_status)
  values (new.id,new.owner_user_id,'owner','active')
  on conflict (business_id,user_id) do nothing;

  insert into public.business_subscriptions(
    business_id,status,billing_interval,trial_started_at,trial_ends_at,
    current_period_starts_at,current_period_ends_at
  )
  values (
    new.id,'trialing',new.preferred_billing_interval,now(),now()+interval '7 days',
    now(),now()+interval '7 days'
  )
  on conflict (business_id) do nothing;

  insert into public.business_settings(business_id)
  values (new.id)
  on conflict (business_id) do nothing;

  return new;
end;
$$;

drop trigger if exists qr_studio_auth_user_profile on auth.users;
create trigger qr_studio_auth_user_profile
after insert on auth.users
for each row execute function private.handle_new_qr_studio_user();

drop trigger if exists qr_studio_business_bootstrap on public.businesses;
create trigger qr_studio_business_bootstrap
after insert on public.businesses
for each row execute function private.bootstrap_business_workspace();

drop trigger if exists qr_studio_business_identity_guard on public.businesses;

drop trigger if exists qr_studio_item_category_guard on public.business_items;
create trigger qr_studio_item_category_guard
before insert or update of business_id, category_id, item_type
on public.business_items
for each row execute function private.guard_business_item_category();
create trigger qr_studio_business_identity_guard
before update on public.businesses
for each row execute function private.guard_business_identity();

drop trigger if exists qr_studio_invitation_identity_guard on public.business_invitations;
create trigger qr_studio_invitation_identity_guard
before update on public.business_invitations
for each row execute function private.guard_invitation_identity();

do $$
declare
  target_table text;
begin
  foreach target_table in array array[
    'qr_studio_profiles','businesses','business_memberships','business_subscriptions',
    'business_settings','business_categories','business_items','business_invitations'
  ] loop
    execute format('drop trigger if exists %I on public.%I', 'touch_updated_at', target_table);
    if target_table <> 'business_invitations' then
      execute format('create trigger %I before update on public.%I for each row execute function private.touch_updated_at()', 'touch_updated_at', target_table);
    end if;
  end loop;
end;
$$;

alter table public.qr_studio_profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.business_memberships enable row level security;
alter table public.business_subscriptions enable row level security;
alter table public.business_settings enable row level security;
alter table public.business_categories enable row level security;
alter table public.business_items enable row level security;
alter table public.business_invitations enable row level security;

-- Profiles are private to the signed-in account.
drop policy if exists "qr_studio_profile_read_own" on public.qr_studio_profiles;
create policy "qr_studio_profile_read_own" on public.qr_studio_profiles
for select to authenticated using (id = (select auth.uid()));
drop policy if exists "qr_studio_profile_update_own" on public.qr_studio_profiles;
create policy "qr_studio_profile_update_own" on public.qr_studio_profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- Allow a business member to view only profiles of teammates sharing one of
-- their active business workspaces. This supports staff roster names/emails.
drop policy if exists "qr_studio_profile_read_teammates" on public.qr_studio_profiles;
create policy "qr_studio_profile_read_teammates" on public.qr_studio_profiles
for select to authenticated
using (
  exists (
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

-- A business is visible only to an active member of that business.
drop policy if exists "qr_studio_business_member_read" on public.businesses;
create policy "qr_studio_business_member_read" on public.businesses
for select to authenticated using (private.has_business_role(id, null));
drop policy if exists "qr_studio_business_owner_create" on public.businesses;
create policy "qr_studio_business_owner_create" on public.businesses
for insert to authenticated
with check (
  owner_user_id = (select auth.uid())
  and created_by = (select auth.uid())
);
drop policy if exists "qr_studio_business_owner_manager_update" on public.businesses;
create policy "qr_studio_business_owner_manager_update" on public.businesses
for update to authenticated
using (private.has_business_role(id, array['owner','manager']))
with check (private.has_business_role(id, array['owner','manager']));
-- Business closure is not self-service in this phase. Retention, export and
-- deletion must be handled through a reviewed server-side account-closure workflow.

-- Members can see their own team roster. Membership writes are handled by the
-- invitation acceptance policy/function and the private invitation service.
drop policy if exists "qr_studio_membership_read" on public.business_memberships;
create policy "qr_studio_membership_read" on public.business_memberships
for select to authenticated
using (private.has_business_role(business_id, null));

drop policy if exists "qr_studio_membership_accept_invitation" on public.business_memberships;
create policy "qr_studio_membership_accept_invitation" on public.business_memberships
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and membership_status = 'active'
  and exists (
    select 1
    from public.business_invitations as i
    where i.business_id = business_memberships.business_id
      and i.invited_user_id = (select auth.uid())
      and i.role = business_memberships.role
      and i.status = 'pending'
      and i.expires_at > now()
  )
);

-- Subscription status is readable to active business members. Client-side
-- updates are deliberately not granted; billing webhooks/secure server code own it.
drop policy if exists "qr_studio_subscription_read" on public.business_subscriptions;
create policy "qr_studio_subscription_read" on public.business_subscriptions
for select to authenticated
using (private.has_business_role(business_id, array['owner','manager']));

drop policy if exists "qr_studio_settings_read" on public.business_settings;
create policy "qr_studio_settings_read" on public.business_settings
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_settings_update" on public.business_settings;
create policy "qr_studio_settings_update" on public.business_settings
for update to authenticated
using (private.has_business_role(business_id, array['owner','manager']))
with check (private.has_business_role(business_id, array['owner','manager']));

drop policy if exists "qr_studio_category_read" on public.business_categories;
create policy "qr_studio_category_read" on public.business_categories
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_category_manage" on public.business_categories;
create policy "qr_studio_category_manage" on public.business_categories
for all to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));

drop policy if exists "qr_studio_item_read" on public.business_items;
create policy "qr_studio_item_read" on public.business_items
for select to authenticated using (private.has_business_role(business_id, null));
drop policy if exists "qr_studio_item_manage" on public.business_items;
create policy "qr_studio_item_manage" on public.business_items
for all to authenticated
using (private.has_business_role(business_id, array['owner','manager','counter']))
with check (private.has_business_role(business_id, array['owner','manager','counter']));

drop policy if exists "qr_studio_invitation_read" on public.business_invitations;
create policy "qr_studio_invitation_read" on public.business_invitations
for select to authenticated
using (
  invited_user_id = (select auth.uid())
  or private.has_business_role(business_id, array['owner','manager'])
);
drop policy if exists "qr_studio_invitation_accept" on public.business_invitations;
create policy "qr_studio_invitation_accept" on public.business_invitations
for update to authenticated
using (
  invited_user_id = (select auth.uid())
  and status = 'pending'
  and expires_at > now()
)
with check (
  invited_user_id = (select auth.uid())
  and status = 'accepted'
);

-- Invited users accept their own pending invitation. This is an invoker function:
-- RLS on both tables still applies and the invitation identity trigger prevents
-- changing the assigned business or role.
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
     and status = 'pending'
     and expires_at > now()
   for update;

  if not found then
    raise exception 'Invitation not found, expired or not assigned to this account';
  end if;

  insert into public.business_memberships(business_id,user_id,role,membership_status,invited_by)
  values (invitation.business_id,(select auth.uid()),invitation.role,'active',invitation.invited_by)
  on conflict (business_id,user_id) do nothing;

  update public.business_invitations
     set status = 'accepted'
   where id = invitation.id;

  return true;
end;
$$;

revoke all on function public.accept_business_invitation(uuid) from public, anon;
grant execute on function public.accept_business_invitation(uuid) to authenticated;

-- The helper schema is not exposed in the Data API. Authenticated clients may
-- execute only the membership-check helper; trigger functions remain private.
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
revoke all on function private.has_business_role(uuid,text[]) from public, anon;
grant execute on function private.has_business_role(uuid,text[]) to authenticated;
revoke all on function private.handle_new_qr_studio_user() from public, anon, authenticated;
revoke all on function private.bootstrap_business_workspace() from public, anon, authenticated;
revoke all on function private.guard_business_identity() from public, anon, authenticated;
revoke all on function private.guard_business_item_category() from public, anon, authenticated;
revoke all on function private.guard_invitation_identity() from public, anon, authenticated;
revoke all on function private.touch_updated_at() from public, anon, authenticated;

grant select, update on public.qr_studio_profiles to authenticated;
grant select, insert, update on public.businesses to authenticated;
grant select, insert on public.business_memberships to authenticated;
grant select on public.business_subscriptions to authenticated;
grant select, update on public.business_settings to authenticated;
grant select, insert, update, delete on public.business_categories to authenticated;
grant select, insert, update, delete on public.business_items to authenticated;
grant select, update on public.business_invitations to authenticated;

-- Storage bucket for business logos and item images. Objects are private.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values (
  'qr-studio-assets',
  'qr-studio-assets',
  false,
  2097152,
  array['image/png','image/jpeg','image/webp','image/svg+xml']
)
on conflict (id) do nothing;

drop policy if exists "qr_studio_asset_member_read" on storage.objects;
create policy "qr_studio_asset_member_read" on storage.objects
for select to authenticated
using (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
)
with check (
  bucket_id = 'qr-studio-assets'
  and exists (
    select 1 from public.businesses as b
    where b.id::text = (storage.foldername(name))[2]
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
    where b.id::text = (storage.foldername(name))[2]
      and private.has_business_role(b.id, array['owner','manager'])
  )
);

-- Explicit API table grants and RLS work together. If the project's Data API
-- allow-list is restricted, expose only the required qr_studio tables there.
