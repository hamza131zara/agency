# SDC QR Studio — Interactive QR & Design Studio Preview

This is the current development preview for SDC QR Studio, built as a static application inside the SDC agency repository.

## QR Generator

- QR content types: URL, text, phone, email, Wi-Fi and social profile URL.
- Six QR body geometries supported by the QR rendering library: square, dots, rounded, extra-rounded, classy and classy-rounded.
- Twelve ready-made style presets combining body geometry, colors, gradients, backgrounds and marker styles.
- Center logo/image upload and a gallery of emoji and social-style stickers.
- Finder eye / marker outer and inner geometry controls.
- Optional independent outer and inner marker colors.
- Single-color, linear-gradient and radial-gradient pattern modes.
- Gradient start/end colors, direction, and eight palette presets.
- Optional frame with independent top, bottom, left and right sides, label text, color, text color and font controls.
- Error correction, quiet-zone spacing and 512 / 1024 / 2048 px output choices.
- High-resolution PNG, vector SVG and print layout.
- Browser-side QR decoding to validate generated output and decode uploaded QR images.

## Design Studio

- Editable business cards, vouchers, catalogues and menu cards.
- Four visual themes plus editable header, accent and background colors.
- Editable business name, tagline, contact information, location, headline, description and item lists.
- Business logo upload.
- Embedded QR preview generated from the design destination.
- Save, open and delete up to 50 local drafts using browser local storage.
- Export the designed card as PNG or SVG, download the QR separately, or print / save as PDF.

## Data handling and dependencies

- QR payloads and uploaded logo images are processed in the browser; the QR payload is not sent to an external QR rendering API.
- The preview currently loads pinned `qr-code-styling@1.9.2` and `jsqr@1.4.0` scripts from jsDelivr. See [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).
- Production hardening should self-host or otherwise operationally pin these dependency files, complete a privacy/security review and test supported browsers/devices.
- Designs are saved only in the current browser. Cross-device cloud sync needs the Phase 3 business accounts and backend.
- Artistic styles are assembled from supported QR module geometries, marker shapes and color combinations. Arbitrary AI-generated image-to-QR art is not included in this preview and would need a separate design and scan-reliability workflow.

## Not yet implemented

- Account registration, tenant-isolated cloud design storage, subscription payments or the $10/month / $100/year plans.
- Production dynamic QR routing and business workspaces.
- Live restaurant guest sessions, order submission, waiter notifications, kitchen operations, table states, invoices or payment handling.
- Installable production Android / iOS / Windows apps.

## Proposed pricing (not active)

- Seven-day trial.
- USD $10 monthly.
- USD $100 annually.

## Phase 3 — Business workspace preview

The owner/staff workspace preview lives under `products/qr-studio/business/`.

- Business registration and sign-in UI, with a visible live-configuration gate.
- PWA manifest, install icon and service worker for the owner application shell.
- Owner/manager dashboard previews for business profile, staff roles, product/service categories, catalogue items, branding and subscription preferences.
- Local demo mode is labelled and persists only in the current browser.
- Database schema blueprint: `docs/QR_STUDIO_PHASE_3_SCHEMA.sql`.
- Dedicated Supabase setup: `docs/QR_STUDIO_PHASE_3_SETUP.md`.
- Private staff invitation Edge Function: `supabase/functions/invite-business-member/index.ts`.

**Live accounts are not enabled yet.** A separate SDC QR Studio Supabase project, Auth redirect settings, Data API table exposure, database migration and Edge Function secrets must be configured. Existing product databases must not be reused. Pricing shown in the preview is proposed pricing; payment collection, subscription lifecycle and automated trial expiry are not implemented.
