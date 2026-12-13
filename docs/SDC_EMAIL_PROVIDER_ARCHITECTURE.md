# SDC — Shared email provider architecture

**Decision:** Resend is the selected primary outbound email provider for the SDC product ecosystem.

**Important boundary:** Resend is shared delivery infrastructure. It does not become a shared product backend, user database, authentication system, storage layer, or customer-data store.

## 1. Product isolation remains mandatory

Every separately operated SDC tool keeps its own application and backend boundary:

- Its own application/repository or isolated application module and deployment.
- Its own Supabase project (when Supabase is used), database, Auth users, Storage, migrations, RLS policies and backups.
- Its own environment variables and server-side secrets.
- Its own product-level authorization, data retention and lifecycle rules.
- No direct reads or writes into another SDC product's database.

The SDC marketing website may link to the tools, but it is not a shared application backend. A user account in QR Studio does not automatically become an account in the Email Generator or Password Vault. Cross-product single sign-on, if ever desired, must be designed as a separate, explicit identity project rather than emerging accidentally from a shared email account.

## 2. What is shared and what is not

| Capability | Shared across SDC? | Product boundary |
|---|---|---|
| Resend provider organization/account | Yes | Owned/administered centrally by SDC |
| Email sending provider | Yes | A separately named, least-privilege key per product |
| Sender domain / DNS | Can be shared initially | Use distinct From identities; add separate verified subdomains as reputation or compliance needs grow |
| Supabase project and database | No | One project per separately operated product |
| Supabase Auth users and sessions | No | Each product owns its users and sessions |
| Email templates and event handling | No | Keep templates, triggers and logs in the product that owns the workflow |
| Product data and files | No | Never shared through Resend |
| Password-vault encryption keys or vault contents | Never | Vault-only key management and storage |

A shared Resend account is comparable to using one payment processor or cloud provider for several separate applications: it provides a common external capability, not shared application data.

## 3. Product-by-product policy

### QR Studio

- Continue using the dedicated **SDC QR Studio** Supabase project `cqczgdrcgxwvfxlbrhze`.
- Use Resend for Supabase Auth confirmation, password recovery, magic links and team invitations through the project's custom SMTP settings.
- Use a QR-Studio-specific Resend sending key and sender identity.
- Keep business invitations, members, templates, delivery state and product data inside QR Studio.
- Do not make QR Studio depend on another SDC product.

### Email Generator (future product)

- Build and operate it as a separate tool with its own backend, database, Auth and secrets.
- Generating email copy or HTML does not require Resend. Add sending only if/when the product includes an explicit email-delivery feature.
- If sending is added, issue a dedicated Resend key and sender identity for this product. Do not reuse QR Studio's key or database.

### Password Vault (future product)

- Build it as a separate security-sensitive product with its own backend, Auth, database, storage and encryption/key-management design.
- Resend may send minimal account-security notices, such as a new sign-in alert or a recovery-flow notification, using a dedicated key.
- **Never email master passwords, vault entries, stored credentials, recovery keys, encryption keys or decrypted vault data.** Email must not be used as a substitute for the vault's cryptographic recovery design.
- Do not share the vault's encryption keys, secrets or database with QR Studio or the Email Generator.

Further SDC tools follow the same product-isolation rule. A tool does not inherit another product's users, access, storage or database merely because it appears on the same SDC website.

## 4. Resend account and key strategy

Use one centrally administered Resend account for SDC to start; this avoids multiple provider accounts while keeping product access isolated.

Create a separately named, sending-only API key for each product, restricted to that product's verified sending domain where Resend's key controls allow it. Suggested names:

- `sdc-qr-studio-prod`
- `sdc-email-generator-prod` (only when sending is implemented)
- `sdc-password-vault-prod` (only for minimal security notices, if needed)

Resend documents that multiple API keys can isolate application activity, provide per-key logs, and limit accidental or malicious damage. Key values are shown only at creation; store each key directly in the owning product's server-side secret store. Never commit keys, expose them in browser JavaScript, or paste them into chat.

For Supabase Auth over SMTP, Resend's documented settings are:

| Setting | Value |
|---|---|
| Host | `smtp.resend.com` |
| Port | `465` (implicit TLS) or `587` (STARTTLS) |
| Username | `resend` |
| Password | The product-specific Resend API key |
| From | An address on that product's verified sending domain |

Use the provider's current dashboard instructions for the exact API-key permission and domain restriction. Keep each Supabase project's SMTP credentials in that project's Auth SMTP configuration; do not copy the QR Studio credential to future products.

For non-Auth transactional emails, call Resend only from the owning product's trusted server or Edge Function. The browser must call that product's backend; it must never call Resend with a secret key.

## 5. Domain and DNS strategy

Start with a dedicated sending subdomain under the SDC domain, subject to an owner review of the existing DNS and mail provider. A possible candidate is `notify.softwaredamagecontrol.com`; it is a proposal, not a DNS change already made.

- Verify the domain in Resend and add only the DNS records Resend supplies.
- Preserve the existing root-domain mailbox provider and its MX records.
- Do not replace root MX records or enable inbound receiving as part of outbound SMTP setup.
- Avoid creating duplicate SPF records. Merge/include mechanisms only as instructed by the current DNS provider and Resend's verification screen.
- Enable DKIM and publish an appropriate DMARC policy for the sending domain.
- Keep authentication/security emails free of link rewriting or tracking features that could break signed confirmation, magic-link or recovery URLs.
- When product reputation or volume justifies stronger separation, verify a dedicated subdomain for that product (for example, a QR Studio-specific sending subdomain) and restrict its key to that domain.

Do not configure Resend inbound MX/webhooks for customer support until the current SDC mailbox provider and MX records have been reviewed. Sending and receiving are separate configurations.

## 6. QR Studio rollout checklist

1. Owner creates or signs in to the central SDC Resend account.
2. Owner adds the agreed SDC sending subdomain and verifies it using the DNS records shown by Resend.
3. Owner creates a QR Studio-specific sending API key with the narrowest available permission and domain restriction.
4. In **SDC QR Studio → Supabase → Authentication → SMTP Settings**, enable custom SMTP and enter the Resend SMTP settings above. Set the From address and sender name to QR Studio.
5. Keep the key in the Supabase Dashboard only. Do not add it to repository files or frontend environment variables.
6. Apply the branded templates listed in `QR_STUDIO_EMAIL_SETUP.md`.
7. Test confirmation, new-user invitation, existing-user magic link, password recovery, retry/failure behavior and delivery to external Gmail/Outlook addresses.
8. Inspect Resend logs for the QR Studio key and confirm no message was sent with a different product identity.

Until steps 1–7 are complete and real external delivery passes, QR Studio must continue to show external invitation delivery as not yet verified. Do not claim production email delivery is complete.

## 7. Ownership and change control

- SDC owner/admin controls the Resend account, domain verification and key creation/revocation.
- Product maintainers receive only the key and sender identity for the product they maintain.
- Rotate/revoke a product key independently without changing another product's key.
- Review provider usage and logs by product key.
- A new product must document its email purpose, sender identity, key owner, secret location, templates and tests before it sends mail.

## Official references

- Resend SMTP: https://resend.com/docs/send-with-smtp
- Resend verified domains: https://resend.com/docs/dashboard/domains/introduction
- Resend API-key management: https://resend.com/docs/dashboard/api-keys/introduction
- Supabase custom SMTP: https://supabase.com/docs/guides/auth/auth-smtp
