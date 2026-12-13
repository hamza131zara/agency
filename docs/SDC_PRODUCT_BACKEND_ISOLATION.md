# SDC — Product backend isolation

## Architecture rule

Each separately operated SDC product gets its own Supabase project, database, credentials, migrations, Auth configuration and Storage namespace. Do not share a product database by creating product-specific schemas in one common Supabase project.

This gives each product independent RLS policy, deployment, Auth users, Storage assets, backup/restore, usage and lifecycle boundaries.

## Current project

| SDC product | Supabase project | Project reference | Region |
|---|---|---|---|
| QR Studio | SDC QR Studio | `cqczgdrcgxwvfxlbrhze` | `ap-south-1` (Mumbai) |

QR Studio's dedicated endpoint is `https://cqczgdrcgxwvfxlbrhze.supabase.co`. Its credentials and schema are product-scoped. Naffeez and other connected projects remain independent and must not be referenced from QR Studio code or environment variables.

## Future SDC products

Create a separate Supabase project for each future product when its backend is approved and needed:

- Project 2 — own project reference, URL, keys, migrations and Auth.
- Project 3 — own project reference, URL, keys, migrations and Auth.
- Further products follow the same rule.

Do not create these future projects as part of QR Studio setup. Their project names, locations and settings should be decided individually when each product starts implementation.

## Repository conventions

- Put project migrations in `supabase/migrations/`.
- Keep project CLI/auth/API configuration in `supabase/config.toml`.
- Store only non-secret project references and local/public frontend settings in Git.
- Keep service-role keys, SMTP credentials, JWT signing secrets and payment-provider keys in the corresponding project's server-side secret store.
- Prefix host environment overrides by product, for example `QR_STUDIO_SUPABASE_URL` and `QR_STUDIO_SUPABASE_PUBLISHABLE_KEY`.
- Never reuse another SDC product's project URL, service-role key, Auth users or storage bucket.

The QR Studio CLI configuration defines the dedicated `production` remote and includes its intended Auth site/redirect settings. The remote settings are configuration-as-code; they have not been pushed to the hosted Auth service yet. Complete or push them only after reviewing the Auth configuration in the Supabase Dashboard.
