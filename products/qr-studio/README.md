# SDC QR Studio — Phase 1 Preview

This folder contains a self-contained static preview for the first QR Studio milestone.

## Preview
Open `index.html` through the existing static preview server or deployed static hosting.

## Included
- URL, text, phone, email, Wi-Fi and social URL QR payload presets.
- Color, background, export size and error-correction controls.
- QR image preview and PNG/SVG download actions.
- Editable business-card preview.
- Restaurant menu customer-view concept with table selector and demo cart action.
- Responsive layout for desktop and mobile.

## Important implementation boundaries
- This is a UI/product preview, not a production QR generator or ordering backend.
- QR generation currently uses a remote QR image endpoint; production should bundle a QR library locally and generate true SVG path output.
- The menu/cart interaction is local demo state only. There is no guest session, database, staff notification, kitchen flow, authentication or billing.
- Customer ordering must remain browser-based and registration-free.
- Phase 2 adds persisted designs and proper export; Phase 3 adds tenant-aware business workspaces; Phase 4 adds transactional restaurant operations.

## Product pricing target
- 7-day trial
- USD $10 monthly
- USD $100 annually
