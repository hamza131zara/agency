# SDC Redesign R6 — Homepage Integration & Content Controls

**Status:** Implementation prepared on review branch; exact-head CI and owner review pending  
**Branch:** `feat/homepage-r6-carousel-services-content`  
**Base:** `main` at `66fae28fce46a3d991b8546123a1a425d9d50b67`  
**Opened:** 9 December 2026

## Objective

Integrate the selected R5 Editorial Systems direction into the actual homepage while retaining the existing multi-page site, contact journey, SDC AI Assistant and current release/evidence boundaries. Improve the hero's responsiveness and visual value through a controllable media carousel, add a rotating sitewide announcement strip, expand service explanations, and add Quick Answers to About.

## Implemented on the review branch

- [x] Replace the old homepage hero with an editorial split layout, prominent proposition, service cues and a media carousel that stacks on narrow viewports.
- [x] Keep approved logo shield, SDC palette and R5 typography direction (Arial display, Inter body/UI, DM Mono labels).
- [x] Provide next/previous controls, dots, autoplay pause/resume, hover/focus pause, a reduced-motion fallback and visible slide counter.
- [x] Support approved public HTTPS image URLs, direct MP4/WebM/OGG video files and recognized YouTube, Vimeo and Google Drive preview embeds; unknown embed hosts fall back to the abstract SDC art rather than being framed.
- [x] Add a rotating announcement strip above the navbar; it includes a pause control and pauses on hover/focus, hidden tabs and reduced-motion preference.
- [x] Expand the six service divisions while preserving the existing service routes, including mobile apps; content writing/management; AI model/chatbot/annotation; SEO/AEO/GEO and paid advertising; store management, virtual-assistant and product research/catalogue services. Retain Blockchain/Web3.
- [x] Update the corresponding Services overview and relevant detail pages.
- [x] Add About's “05 / QUICK ANSWERS — Before we get started” section.
- [x] Move the selected-work cards to an owner-editable JSON data source with the current five approved records and evidence boundaries.
- [x] Preserve the homepage's PHP inquiry form and the shared `assets/js/main.js` chatbot loader. No chatbot API, knowledge base, or form endpoint is removed.
- [x] Extend site validation to parse the homepage JSON, check unique IDs, supported media kinds, HTTPS media URLs and local portfolio detail routes.
- [x] Add Playwright regression tests for hero controls, media embeds, service copy, About FAQ, announcement controls, chatbot presence and mobile overflow.

## Content-control decision

The website remains a static multi-page site. For this release, the owner-managed source is `assets/data/home-content.json`. Repository administrators update it through the authenticated GitHub editor and review/deploy workflow. The workflow and supported schema are documented in `docs/HOMEPAGE_CONTENT_ADMIN_WORKFLOW.md`.

This is a controlled repository content workflow, **not an in-site visual CMS**. The existing lead operator console is connected to a sandbox-only runtime and is not reused as a production portfolio editor. A true in-site CMS requires a separately approved production backend, database, authenticated roles, audit history, storage, backups and a security/privacy release review. No insecure or unauthenticated admin editor was added.

## Release and evidence gates

- [ ] Exact-head CI: `validate`, `browser-and-accessibility`, `automation-sandbox`.
- [ ] Review PR Deploy Preview at 320, 390, 768, 1024, 1440 and 1920px.
- [ ] Confirm approved hero photos/videos and public URL accessibility; current default content intentionally uses abstract placeholder artwork until real approved media is supplied.
- [ ] Review each of the five portfolio records and any future addition for owner-approved status, supporting evidence, exact publication rights and an existing detail route.
- [ ] Manual keyboard, screen-reader, touch and mid-range mobile review.
- [ ] Owner reviews and accepts homepage hierarchy, final hero copy/media, service language and About FAQ.
- [ ] Decide whether a dedicated in-site CMS should be a separate subsequent phase.

No changes to production hosting, domain/DNS, secrets, live campaign settings or backend credentials are part of this review branch. A passing CI run or merged pull request is not production deployment or final owner acceptance.
