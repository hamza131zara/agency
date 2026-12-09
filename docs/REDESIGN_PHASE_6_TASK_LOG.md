# SDC Redesign R6 — Homepage Integration & Content Controls

**Status:** R6 homepage updates implemented; continued service and case-study work tracked in R7 on the same review branch  
**Branch:** `feat/homepage-r6-carousel-services-content`  
**Base:** `main` at `66fae28fce46a3d991b8546123a1a425d9d50b67`  
**Opened:** 9 December 2026

## Objective

Integrate the selected R5 Editorial Systems direction into the public homepage while retaining the multi-page site, contact inquiry journey, SDC AI Assistant, existing project status boundaries and existing route map.

## Implemented

- [x] Replace the split-layout prototype-style hero with a full-width, full-viewport-height campaign hero.
- [x] Center the main campaign title, subheading, description and CTA buttons in a Naffeez-style full-bleed composition.
- [x] Add six owner-editable service campaigns for Software/Mobile, AI/LLM, Creative/Content, Digital Growth, E-commerce Operations and Blockchain/Web3.
- [x] Remove hero previous/next arrows, pause/play controls and the redundant campaign counter. Small pagination dots remain as the only manual campaign selector.
- [x] Keep the top announcement ticker independent from the hero campaign carousel. The ticker rotates service lines automatically and has no play/pause UI.
- [x] Remove the literal backslash-n text accidentally inserted between the homepage stylesheet/script tags.
- [x] Implement image-first campaign media. A supplied image/poster appears first; a muted inline video fades in only once it can play. The image remains visible if video loading/playback fails. Reduced-motion visitors do not receive autoplay.
- [x] Add a local canvas connected-node sphere inspired by the supplied mesh-animation reference, using SDC service labels only.
- [x] Respect reduced-motion settings and pause the mesh/timer while the tab is hidden.
- [x] Preserve the existing interactive CSS 3D six-discipline service map below the campaign hero, including its links, keyboard/touch navigation and reduced-motion behavior.
- [x] Preserve the sitewide SDC chatbot, contact form, multi-page navigation and the six service detail routes.
- [x] Keep homepage campaign and portfolio content in `assets/data/home-content.json`, now schema version 2.
- [x] Update the content guide, JSON validator, Content-Security-Policy media permission and Playwright regression tests.
- [x] Keep the repository-managed editing boundary explicit; no fake or unauthenticated in-site admin dashboard has been added.

## Content management

Authorized repository administrators can edit campaign text, both CTA labels/destinations, fallback image URLs, optional video URLs and portfolio records in `assets/data/home-content.json`. The owner review flow uses a pull request and Netlify Deploy Preview.

This remains a repository-managed content source, not a production visual CMS. The existing operator/lead console is sandbox-only and is not reused for portfolio editing. A true in-site CMS is a separate feature requiring production authentication, roles, database/media storage, audit history, backups and security/privacy review.

## R7 continuation

Service taxonomy, the responsive Services mega-menu, 16 focused service pages, managed case-study banners, responsive screenshot slots and project-specific technology marquees are tracked in `docs/REDESIGN_PHASE_7_TASK_LOG.md`.

## Remaining acceptance gates

- [ ] Exact-head CI: `validate`, `browser-and-accessibility`, `automation-sandbox`.
- [ ] Review latest Netlify Deploy Preview at mobile, tablet and desktop sizes.
- [ ] Owner supplies approved real campaign images/posters and optional direct video URLs; until then the native SDC mesh visual remains the background.
- [ ] Verify each live media URL and publication rights in a signed-out browser.
- [ ] Manual keyboard, screen-reader, touch and mid-range mobile review.
- [ ] Owner accepts final copy, visual hierarchy, animation intensity and campaign order.
- [ ] Decide later whether a separate in-site CMS is required.

No production domain, DNS, secrets, API keys, deployment target, real campaign content or live hosting configuration has been changed. PR #65 remains unmerged until owner review.
