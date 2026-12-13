# SDC QR Studio — Auth email and staff invitation setup

## Current verified state

- The production Site URL and all three QR Studio business-registration redirect URLs have been added in the SDC QR Studio Supabase project.
- Owner registration, confirmation email, email confirmation, dashboard sign-in and business-profile editing have been tested manually.
- The private `invite-business-member` Edge Function is deployed with JWT verification. It sends an Auth invitation to a new address and a one-time sign-in link to an existing QR Studio account.
- A pending team invitation is now visible in the owner/manager team roster. The same role/address can be retried with **Resend email**. If delivery fails, the pending invitation remains available for retry; a different role for the same pending email must be resolved by the owner first.
- The invitation acceptance RPC has been tested through a rollback-only database regression test: it created the invited membership and marked the invitation accepted, then rolled all fixtures back.
- The real email delivery test for an external staff address has not yet been completed. The default Supabase SMTP service is not suitable for this.

## Why custom SMTP is required

Supabase's built-in SMTP service is intended for development/testing. It only sends to addresses on the Supabase organization team, has a current project-wide limit of two messages per hour, and provides no delivery SLA. It refuses mail to arbitrary external staff addresses until a custom SMTP provider is configured. These restrictions apply regardless of the project's plan. Custom SMTP can be configured on the Free Plan; enabling it through the Dashboard raises the default email-send rate limit to 30 per hour.

Official reference: https://supabase.com/docs/guides/auth/auth-smtp

## Configure a production sender

Choose an SMTP provider and verify a sending domain you control. Supabase documents providers including Resend, AWS SES, Postmark, Twilio SendGrid, ZeptoMail and Brevo.

In the **SDC QR Studio** Supabase project:

1. Open **Authentication → SMTP Settings**.
2. Enable custom SMTP.
3. Enter the provider's SMTP host, port, username and password.
4. Set a verified sender address, for example `no-reply@your-verified-sending-domain`, and sender name `SDC QR Studio`.
5. Save and run a test email to an address outside your Supabase organization team.
6. When custom SMTP is enabled through the Supabase Dashboard, the default Auth email-send limit becomes 30 messages per hour; adjust it under **Authentication → Rate Limits** if your provider/account permits a different limit. (When configuring SMTP through the Management API, the built-in 2/hour limit remains until `rate_limit_email_sent` is also updated.)
7. Keep SMTP credentials in Supabase's SMTP settings only. Never commit them to Git, add them to browser JavaScript or paste them into chat.

Configure the DNS records exactly as the selected provider supplies them. Enable SPF and DKIM; publish a DMARC policy for the sending domain. Disable click tracking, URL rewriting or link wrapping for Auth emails: rewriting confirmation or magic links can break Supabase's signed URLs.

## Apply the branded email templates

In **Authentication → Email Templates**, paste the matching repository HTML file into each template's body and set the subject:

| Supabase template | Subject | Repository file |
|---|---|---|
| Confirm signup | Confirm your SDC QR Studio email | `supabase/templates/qr-studio-confirmation.html` |
| Invite user | You're invited to SDC QR Studio | `supabase/templates/qr-studio-invite.html` |
| Magic link | Your SDC QR Studio sign-in link | `supabase/templates/qr-studio-magic-link.html` |
| Reset password | Reset your SDC QR Studio password | `supabase/templates/qr-studio-recovery.html` |

The templates use Supabase's `{{ .ConfirmationURL }}` and `{{ .SiteURL }}` variables. The invite template also reads `{{ .Data.business_name }}` and `{{ .Data.invitation_role }}`, which the invitation function places in new invitee metadata. Existing accounts receive the Magic Link template; after sign-in, the app accepts their pending business invitation and opens the invited workspace.

Official reference: https://supabase.com/docs/guides/auth/auth-email-templates

## Test the complete invitation flow

After custom SMTP is enabled and templates saved:

### New staff email
1. Sign in as the business owner.
2. Open **Team & roles** and invite an email address that has never registered with QR Studio.
3. Confirm the row appears as invited and the interface reports delivery.
4. Open the email, accept/confirm, and sign in.
5. Verify the invited business opens, the assigned membership exists, the invitation status is `accepted`, and the role matches the invitation.

### Existing QR Studio account
1. From the owner workspace, invite an email already registered with QR Studio.
2. Confirm the sign-in link arrives.
3. Open the link and sign in.
4. Verify the new business membership is added while the account's existing workspace remains intact. The invite redirect should open the business identified by the invitation.

### Delivery failure and retry
1. Temporarily use a deliberately invalid/unverified test address or disable the provider.
2. Confirm the UI reports that delivery failed and that the invitation remains pending.
3. Restore valid SMTP settings and select **Resend email** for that pending row.
4. Confirm the same invitation is reused rather than creating duplicate pending rows.

Use test addresses you control. Do not send test invitations to customers or unrelated third parties.

## Additional Auth security

The latest Supabase Advisor still reports **Leaked Password Protection Disabled**. Supabase's current Password Security documentation states that leaked-password protection is available on the Pro plan and above. The SDC QR Studio project currently has a $0/month project quote; if it is on the Free plan, this feature will require upgrading. Do not change the project plan without reviewing/approving the recurring cost. The current Dashboard location is **Authentication → Sign In / Providers → Email**. If the feature is available on the current plan, enable it there, then re-run the Auth/security advisor. On Free, keep the application's 8-character minimum and use the strongest available password-complexity requirements. Official reference: https://supabase.com/docs/guides/auth/password-security

## URL allow-list housekeeping

The Site URL and Redirect URLs have been configured and manually checked. After PR #68 is merged and the preview is no longer needed, remove the temporary Netlify preview redirect:

`https://deploy-preview-68--software-damage-control.netlify.app/products/qr-studio/business/`

Keep the production and www registration redirects.

## Launch boundary

Do not announce staff invitation email as production-ready until external delivery, link confirmation, membership creation and role assignment have all been tested with the custom SMTP sender. The monthly/yearly UI prices remain proposed values; payments and billing are not connected in Phase 3.
