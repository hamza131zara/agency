# SDC QR Studio — Phase 3 backend setup and handoff

## Project isolation

SDC QR Studio has its own Supabase project and database. It is separate from Naffeez and every other SDC product.

- Project: **SDC QR Studio**
- Project reference: `cqczgdrcgxwvfxlbrhze`
- Region: `ap-south-1` (Mumbai)
- Project URL: `https://cqczgdrcgxwvfxlbrhze.supabase.co`
- Status at setup: `ACTIVE_HEALTHY`
- Project creation quote at setup: **$0/month** (usage and plan charges may still vary).

Use this project only for SDC QR Studio. Future SDC products such as Project 2 and Project 3 should each get their own independent Supabase project. Do not add them as shared schemas or tenants inside the QR Studio project, and never point this product at Naffeez.

## What is deployed

### Database

The QR Studio workspace migrations are applied to the dedicated project:

- `20261213053707_qr_studio_business_workspace`
- `20261213054004_qr_studio_workspace_policy_hardening`
- `20261213054346_qr_studio_data_api_least_privilege`
- `20261213054441_qr_studio_storage_policy_path_fix`
- `20261213054743_qr_studio_admin_roles_only`
- `20261213055132_qr_studio_team_role_management`
- `20261213055402_qr_studio_team_management_server_only`
- `20261213101320_qr_studio_single_workspace_per_owner`
- `20261213101936_qr_studio_invitation_acceptance_rls_fix`
- `20261213102023_qr_studio_invitation_acceptance_unique_violation_fix`

The database contains nine QR Studio tables, each with Row Level Security enabled. One account owns one business workspace in this phase; a unique owner index and signup race handling prevent duplicate workspaces.

- `qr_studio_profiles`
- `businesses`
- `business_memberships`
- `business_subscriptions`
- `business_settings`
- `business_tables`
- `business_categories`
- `business_items`
- `business_invitations`

The migration creates the private `qr-studio-assets` Storage bucket for business logos and item images. Storage objects are not public; authenticated members read assets only for their own business, and owner/manager roles manage uploads. A follow-up storage migration explicitly qualifies `storage.objects.name` in every object-path policy to avoid ambiguous column resolution.

A new business creates its owner membership, default settings and seven-day trial record in a database trigger. Membership-based authorization controls access; user-editable Auth metadata is not trusted for business roles. The policy-hardening migration separates read and write policies and adds supporting indexes. The final Data API migration removes `anon` and broad `PUBLIC` table access, then grants only the specific operations required to `authenticated` users and the server-side `service_role`. Anonymous reads were verified false for all nine tables; effective authenticated privileges match the application needs. Security, performance and health checks report complete; the latest warning-level advisor query returned no issues.

### Application

The branch includes these Phase 3 workspace capabilities:

- Email/password business registration and sign-in, with owner business creation.
- Owner and manager workspace access, plus waiter, kitchen and counter membership roles.
- Staff invitations through the JWT-verified `invite-business-member` Edge Function. New accounts receive a Supabase Auth invitation email; existing QR Studio accounts receive a one-time sign-in link. Pending invitations appear in the team roster and can be resent. External delivery requires custom SMTP; see `docs/QR_STUDIO_EMAIL_SETUP.md`.
- Staff role changes and suspend/reactivate actions use the JWT-verified `manage-business-member` Edge Function. Its privileged database routine is executable only by `service_role`, never browser users. Owners can manage manager and staff roles; managers can manage only waiter/kitchen/counter staff. No one can alter or suspend the owner through this feature.
- Only owner/manager roles can edit business settings, menu categories/items and dining tables; waiter, kitchen and counter users are recognized but routed to a later operations workspace.
- Business profile editing (name, type, business contact, phone, address and currency).
- Business branding (logo, brand color and tagline); logo files are stored privately in the QR Studio bucket.
- Menu/category management: create, edit, pause/reactivate and delete categories.
- Product/service management: create, edit name/price, pause/reactivate and delete items.
- Dining table management: create, edit label/area/capacity, pause/reactivate and delete tables.
- Subscription view with seven-day trial status and monthly/yearly preference.
- Installable PWA shell that caches local application assets only, not account data or private API responses.

Invitations are checked before an existing membership during sign-in, so a returning user can accept an invitation to another business and open the invited workspace. The dashboard honours that business context after acceptance.

The owner dashboard currently serves owners and managers. Waiter, kitchen and counter accounts authenticate and are recognized as members, and their roles can be administered, but their day-to-day service, kitchen and counter-operation screens belong to the separate Restaurant Operations phase.

## App configuration and key handling

The Netlify function `/.netlify/functions/qr-studio-config` returns only the QR Studio project URL and its publishable key. It uses QR-Studio-specific environment overrides when configured and otherwise falls back to the dedicated QR Studio publishable configuration. A publishable key is intended for browser use and does not bypass RLS.

Optional Netlify overrides:

- `QR_STUDIO_SUPABASE_URL`
- `QR_STUDIO_SUPABASE_PUBLISHABLE_KEY`

Never place a Supabase secret/service-role key, SMTP password or payment-provider secret in browser code, a public environment file or static site content. Both staff Edge Functions use the project-provided server-side `SUPABASE_SERVICE_ROLE_KEY` environment variable only inside their Edge Function runtimes.

## Authentication URL configuration — verified

The owner has manually configured **SDC QR Studio → Authentication → URL Configuration** and shared a screenshot confirming the saved values.

**Site URL**
- `https://softwaredamagecontrol.com`

**Redirect URLs**
- `https://softwaredamagecontrol.com`
- `https://softwaredamagecontrol.com/products/qr-studio/business/`
- `https://www.softwaredamagecontrol.com/products/qr-studio/business/`
- `https://deploy-preview-68--software-damage-control.netlify.app/products/qr-studio/business/`

Keep the production and www business URLs. The Netlify preview entry is temporary; remove it after PR #68 is merged and the preview is retired. Owner account registration and confirmation email have been manually tested successfully. External staff invitation emails still require custom SMTP; follow `docs/QR_STUDIO_EMAIL_SETUP.md`.

## Staff invitation function

The function `invite-business-member` is deployed and active on the QR Studio project with JWT verification enabled. It:

- Verifies the signed-in user's JWT.
- Confirms active owner/manager membership in the requested business.
- Restricts manager invitations to the owner.
- Restricts invitations to manager, waiter, kitchen and counter roles.
- Prevents duplicate pending invitations.
- Creates an Auth invite for a new account or links an existing QR Studio account.
- Uses an exact allowed-origin list and sends no service-role credentials to the browser.

If the production or preview frontend origin changes, update the function's `defaultOrigins` list and redeploy. The current allow-list contains the SDC production origins and the PR #68 Netlify Deploy Preview origin.


## Auth email and invitation delivery

The owner has already set the production Site URL and redirect URL allow-list, and has manually confirmed a signup email. The external staff invitation path still requires a custom SMTP provider; Supabase's default SMTP is restricted to team-authorized recipients and a very low project-wide send limit. See the dedicated runbook at `docs/QR_STUDIO_EMAIL_SETUP.md` and the branded HTML templates in `supabase/templates/`.

The deployed `invite-business-member` function sends a signup invitation to new users or a sign-in magic link to existing QR Studio accounts. It leaves failed invitations pending and supports retry from the team roster. Successful delivery to a real external recipient has not yet been confirmed; do not mark email invitations production-ready until the runbook's new-user and existing-user tests pass.

## CLI and configuration-as-code

The repository includes `supabase/config.toml`. It identifies the dedicated QR Studio production remote by project reference and records the intended production Auth Site URL, Redirect URL allow-list, email confirmation setting, and JWT verification for both `invite-business-member` and `manage-business-member`. The same file keeps local development pointed at localhost.

The remote configuration block is stored in Git but has **not** been pushed to the hosted Auth service. Review it before applying. With Supabase CLI v3, after installing the CLI and authenticating, inspect the project config diff and then use the `production` remote only after confirming the proposed Auth changes. The manual Supabase Dashboard Auth URL Configuration path above remains the direct alternative.

Do not use a generic SDC Supabase project for this configuration. The repository's separate-product rule is documented in `docs/SDC_PRODUCT_BACKEND_ISOLATION.md`.

## Subscription and trial boundary

The seven-day trial record and proposed plan prices are represented in the database and UI:

- USD $10/month
- USD $100/year

These amounts are proposed product settings, not an approved live billing contract. Payment processing, subscriptions with a payment provider, billing webhooks, tax calculations, invoices, refunds, failed-payment handling and automatic trial-expiry scheduling are not connected. Choosing monthly or annual only stores a preference. **No payment is taken and no paid subscription is activated in this phase.**

## Verification still needed before public release

- [x] Create a dedicated SDC QR Studio project, separate from Naffeez.
- [x] Apply Phase 3 database migrations.
- [x] Enable RLS on all nine QR Studio tables.
- [x] Create the private business asset bucket and access policies.
- [x] Deploy the staff invitation Edge Function with JWT verification.
- [x] Connect the app's public bootstrap to the QR Studio project.
- [x] Set the Auth Site URL and exact Redirect URLs above (manually confirmed by the owner).
- [x] Test owner registration, email confirmation, sign-in, dashboard access and business profile (manually confirmed by the owner).
- [x] Verify two-business tenant isolation for business, categories, menu items, tables and private Storage reads with a rollback-only test.
- [x] Verify Storage object insert/read isolation and cross-business upload denial with a rollback-only test.
- [x] Test invitation acceptance and role activation with a rollback-only SQL regression test.
- [ ] Configure a production/custom SMTP sender and branded Auth templates; then test delivery to an external staff address.
- [ ] Complete a real staff invitation test for both a new account and an existing QR Studio account.
- [ ] Upload a real business logo using the owner session and verify the private signed-URL preview.
- [ ] Review the Auth leaked-password-protection warning. Supabase currently documents this feature as Pro plan and above; confirm the project plan and recurring cost before upgrading solely to enable it. If available, enable it and re-run the Auth/security advisor.
- [ ] Run the latest browser, responsive and accessibility checks and ensure the latest CI run is green.
- [ ] Approve commercial/billing terms before activating any paid subscription.

Do not merge PR #68 or announce public registration as launch-ready until the remaining Auth, email, tenant-isolation and browser verification checks have passed.

## Local migration workflow for later changes

The initial project migrations are already applied. For subsequent schema changes, use the standard Supabase CLI workflow in a local development environment, link explicitly to the SDC QR Studio project, create a new migration, review it, and apply only to the QR Studio development/staging target before production. Never link or apply QR Studio migrations against Naffeez or another SDC product project.
