# SDC Redesign — Responsive & Quality Assurance Specification

**Status:** Proposed baseline for redesign QA

## 1. Viewport matrix

Required baseline widths:
- 320px small phone
- 360px phone
- 390px common phone
- 430px large phone
- 768px tablet
- 1024px compact desktop/tablet landscape
- 1280px desktop
- 1440px desktop
- 1920px wide desktop

Use device emulation and at least one real mid-range mobile device during final acceptance. Do not claim real-device verification from emulation alone.

## 2. Core responsive acceptance

- No horizontal page overflow or clipped interactive controls.
- No text collisions, overlapping cards or clipped hero content.
- Navigation works with touch and keyboard.
- Forms remain usable with mobile keyboards.
- Dialogs fit within viewport and allow internal scrolling where required.
- Images/video keep aspect ratio and do not cause layout shift.
- Project gallery actions are visible without hover.
- 3D has a static mobile fallback where performance or compatibility requires it.
- No essential text is embedded only in imagery/canvas.
- Footer and legal links remain accessible.

## 3. Accessibility acceptance

- Correct landmarks and heading order.
- Accessible names for controls.
- Visible keyboard focus and logical tab order.
- Skip link and navigation state.
- Modal focus trap/restore and Escape close.
- Contrast review for normal/small text and focus indicators.
- Alt text reflects meaningful screenshot content without inventing context.
- Reduced-motion behavior tested.
- Automated axe checks and manual keyboard/screen-reader review.

## 4. Functional regression routes

Minimum flows:
- Global navigation and active states.
- Six service page links and service CTA preselection.
- Work search/category/status filters, result count, empty state and reset.
- Project preview open/close and detail navigation.
- Product search/filter and availability status.
- Service Finder results.
- Project Brief Builder copy/export/print/contact handoff.
- Contact validation, local preview limitations and hosting-specific submission.
- AI Assistant widget loading and truthful provider error/fallback behavior.
- Footer, legal drafts and 404 behavior.

## 5. Performance and media checks

- Record current baseline before changing thresholds.
- Measure LCP, INP and CLS in representative conditions.
- Capture total transferred bytes, image/video bytes and JS/CSS bundle sizes.
- Use responsive images, modern formats and lazy loading for below-fold media.
- Reserve image/video aspect ratios.
- Defer 3D, analytics (only if approved), and non-critical scripts.
- Test no-WebGL and reduced-motion behavior.
- Avoid loading large hero video on mobile without an explicit performance reason.

## 6. Security and privacy checks

- Confirm CSP and other security headers in actual deployed responses.
- Review all third-party origins and iframe embeds.
- Check external links and safe target attributes.
- Confirm no API keys/secrets appear in bundles or repository.
- No new tracking or customer data storage without owner approval.
- Any project file upload feature requires a separate threat/retention design.

## 7. Release evidence template

- Commit SHA:
- Build command/result:
- CI workflow/run:
- Browser/version:
- Viewports:
- Routes tested:
- Automated accessibility result:
- Manual keyboard result:
- Screen-reader result:
- Performance measurements:
- Security/header observations:
- Visual screenshot links:
- Known issues and severity:
- Owner acceptance:
- Production deployment approval:
