# SDC Redesign — Project Gallery & Preview Specification

**Status:** Proposed; implementation requires approved design and evidence assets  
**Architecture target:** Existing lightweight multi-page HTML/CSS/JavaScript platform

## 1. Experience goals

The visitor should understand what a project is, its true status, what is available to inspect and why it is relevant to their problem. A project preview must not imply that a static showcase is a fully functional hosted product.

## 2. Project card content model

Required fields:
- stable project ID and slug
- title and short summary
- project category/type
- status: live, in development, planned or excluded
- visual asset ID and authenticity label
- target audience/problem
- verified capabilities
- verified technologies
- public demo URL (optional)
- source URL (optional)
- case-study/detail route
- last-verified date

## 3. Desktop card interaction

- Show an informative screenshot or an explicit illustrative placeholder.
- Hover/focus may gently scale the image and reveal a clearly labelled preview action.
- Use semantic iconography; the preview action should use an inspection/preview symbol, not a generic arrow.
- Keep title, status and essential description visible even without hover.
- Keyboard focus receives the same functionality as pointer hover.
- Do not cause card layout shifts or hide text behind overlays.

## 4. Mobile card interaction

- Never depend on hover.
- Make preview and detail actions visible and touch-friendly.
- Keep status and project title visible without tapping.
- Use one-column or carefully tested two-column layouts according to screen width.
- Avoid tiny card text or controls.
- Provide adequate space between actions.

## 5. Quick preview modal

Suggested structure:
1. Project title, category and status.
2. Primary approved desktop screenshot.
3. Optional mobile screenshot / responsive toggle.
4. Short summary and problem.
5. Verified feature highlights.
6. Actual technology tags.
7. Demo/source links, if available.
8. View detailed project story/case study.
9. Close action.

Accessibility:
- Native dialog or equivalent accessible modal pattern.
- Accessible title and description.
- Focus moves into modal on open.
- Focus remains within modal while open.
- Escape closes when appropriate.
- Focus returns to the trigger.
- Background interaction/scroll is managed.
- Reduced-motion transition.
- Mobile uses full-screen or bottom-sheet behavior as established in design.
- A no-JavaScript/static detail link remains available as fallback.

## 6. Responsive preview presentation

- Desktop: large preview image with details beside or below.
- Tablet: adaptive two-column or stacked structure.
- Mobile: image-first vertical modal/detail sheet, no side-by-side microtext.
- Always reserve image aspect ratio to avoid layout shift.
- Use responsive image sources and lazy-load below-the-fold media.
- Provide descriptive alt text for meaningful screenshots; decorative frames use empty alt.

## 7. Evidence and status safeguards

- Do not label illustrative art as screenshots.
- Do not link to a full live demo when only a static showcase exists.
- Do not claim paid-client delivery or SDC contribution without proof/approval.
- Do not show unverified technologies.
- Do not include client data, personal data, credentials or private URLs.
- Do not publish Auto-Trading-Agent as commercially available; it remains excluded by the current project register.
- Do not create fake dashboard metrics, client logos or testimonials.

## 8. Future implementation work packages

- PP.1: final schema and data source
- PP.2: accessible gallery/card component
- PP.3: quick-preview modal
- PP.4: responsive preview media system
- PP.5: case-study links and related projects
- PP.6: filter/search regression coverage
- PP.7: evidence validator integration
- PP.8: screenshot, keyboard, touch, reduced-motion and responsive acceptance
