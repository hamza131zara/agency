# SDC QR Studio — Phase 3 backend setup

## Current delivery boundary

The business registration page, owner dashboard, responsive PWA shell and browser-demo interactions are committed to the SDC feature branch. The repository includes a database schema blueprint and a private staff-invitation Edge Function.

**No Supabase project has been created or modified for SDC QR Studio.** The connected account contains a separate active Naffeez project; it is not to be reused for this product. No dedicated QR Studio database was found. Do not point this app at Naffeez or another product database.

The schema file is a reviewable SQL blueprint, not an applied migration. The Supabase CLI is not installed in the connected build environment, so no formal migration file has been generated.

## Dedicated project configuration

Create or approve a separate Supabase project for SDC QR Studio before enabling live accounts. Configure:

- Auth email/password sign-up and email confirmation.
- If branded confirmation/invitation templates are required on a new Free project, configure a custom SMTP provider; newly created Free projects using Supabase default SMTP cannot customize Auth email templates.
- Site URL: `https://softwaredamagecontrol.com`.
- Redirect URL: `https://softwaredamagecontrol.com/products/qr-studio/business/`.
- Redirect URL for the active Netlify Deploy Preview while testing.
- Publishable key in Netlify runtime configuration.
- Server-side service-role key only in Supabase Edge Function secrets.

Netlify environment variables for the public browser bootstrap function must be QR-Studio-specific. This prevents it from inheriting another product's Supabase project settings:

- `QR_STUDIO_SUPABASE_URL`
- `QR_STUDIO_SUPABASE_PUBLISHABLE_KEY`

Optional legacy key fallback is disabled. Never place `service_role`, secret keys, SMTP credentials or provider secrets in `.env.example`, static HTML or browser JavaScript.

## Database setup

1. Install the current Supabase CLI and authenticate in a local development environment. CLI v3 runs against the local stack by default and prompts before hosted changes; explicitly link the dedicated QR Studio development project before any remote apply.
2. Run `supabase migration new qr_studio_business_workspace`.
3. Review and move the contents of `docs/QR_STUDIO_PHASE_3_SCHEMA.sql` into the generated migration.
4. Review the business ownership, membership, invitation-acceptance and storage policies.
5. Apply the migration to a dedicated development project, never Naffeez.
6. Verify table grants, RLS, storage policies and Auth triggers with two isolated test businesses and users.
7. Run Supabase Issues/Advisors and correct any security findings before production.
8. Explicitly expose the required tables in the Supabase Data API settings: `qr_studio_profiles`, `businesses`, `business_memberships`, `business_subscriptions`, `business_settings`, `business_categories`, `business_items` and `business_invitations`. New public tables are not automatically exposed on new projects; grant only the required roles after RLS is enabled.

A new business insert creates the owner membership, business settings and a seven-day trial record in a database trigger. Client code cannot write subscription status or payment-provider identifiers. The proposed plan prices are USD 10/month or USD 100/year; no payment is charged in this phase.

## Staff invitations

Deploy `supabase/functions/invite-business-member/index.ts` with JWT verification enabled. Configure these Edge Function secrets:

- `QR_STUDIO_SUPABASE_URL`
- `QR_STUDIO_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `QR_STUDIO_FRONTEND_URL`
- `QR_STUDIO_ALLOWED_ORIGINS` (comma-separated exact origins)

The service-role key remains server-side. The function verifies the caller and confirms active owner/manager membership before sending an invitation. Keep Supabase Edge Function JWT verification enabled; the function performs an additional `auth.getUser(token)` check and allows only the exact configured origins. Only owners can invite another manager. Invited staff must confirm their email and accept the pending invitation before membership access is created.

## Subscription and trial limitations

The seven-day trial record and two proposed plan prices are represented in the schema. Payment processing, billing webhooks, tax calculations, invoices, refunds, failed-payment handling and automatic expiry scheduling are not connected. Do not present the subscription as billable until a payment provider and commercial terms are approved.

## PWA notes

The business workspace includes an installable manifest and a service worker that caches only the local application shell. It does not cache Supabase APIs, credentials, account data, invitation responses or customer orders. iOS users may need to use Share → Add to Home Screen; the browser install prompt is not available on every platform.

## Live configuration checklist

- [ ] Dedicated SDC QR Studio project created and approved.
- [ ] Database schema migrated and RLS verified.
- [ ] Auth site URL, redirect URLs and email confirmation tested.
- [ ] Netlify public environment variables added.
- [ ] Invitation Edge Function deployed and secrets set.
- [ ] Storage bucket and private logo uploads tested.
- [ ] Two-business isolation tests passed.
- [ ] Subscription and payment provider implementation approved separately.
