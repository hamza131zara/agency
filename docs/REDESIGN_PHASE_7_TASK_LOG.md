# SDC Redesign R7 — Services Taxonomy & Case-Study Experience

**Status:** Implementation prepared on review branch; exact-head CI, preview and owner acceptance pending  
**Branch:** `feat/homepage-r6-carousel-services-content`  
**Parent release:** R6 homepage hero and content controls  
**Opened:** 9 December 2026

## Objective

Replace the split/blank hero and experimental mesh background with a reliable full-bleed campaign presentation; follow it immediately with animated factual counters; make the agency service taxonomy discoverable through an accessible mega-menu and filterable directory; and standardize service and project detail pages around configurable campaign banners, evidence-backed content and responsive project previews.

## Implemented

- [x] Remove the animated mesh from the homepage hero and replace it with a full-width, viewport-height branded fallback stage.
- [x] Keep the image-first campaign/video behavior: a public fallback image appears before a muted video; video fades in only after playback starts successfully.
- [x] Keep six editable homepage campaigns, dot-only selection, and no hero previous/next/play/pause buttons.
- [x] Keep the top announcement ticker independent from the hero campaign carousel and without playback controls.
- [x] Add animated counters immediately adjoining the hero: owner portfolio items, six service disciplines, Android/iOS platforms and one coordinated SDC studio. No years, customer counts, revenue or unverified success claims are published.
- [x] Preserve the six-discipline interactive CSS 3D service map below the metrics section.
- [x] Add a responsive SDC Services mega-menu organized around the owner's approved service taxonomy.
- [x] Add a filterable Services sub-category directory driven from a structured registry.
- [x] Add 16 focused service sub-pages with their own content, deliverables, related-service links and FAQ entries.
- [x] Add shared managed service/case-study hero banners with editable title, eyebrow, subheading, description, CTA and optional image/video URLs.
- [x] Add optional desktop/tablet/mobile product-preview image slots to project pages. The blocks remain absent until current approved screenshots are supplied.
- [x] Add two opposing, cross-moving technology marquee rows for project-specific documented stacks only. STRIDETO has no technology marquee until its current stack is verified.
- [x] Preserve project status/evidence notes, the multi-page routes, sitewide SDC chatbot and existing inquiry form.
- [x] Add sitemap entries, content schema validation, route/responsive tests and owner editing documentation.

## Content sources and admin boundary

- `assets/data/home-content.json` manages homepage campaign copy, CTA text/destinations, image/video URLs and selected-work cards.
- `assets/data/page-experience.json` manages service sub-page copy, categories, deliverables, questions, related services, hero media, project banner copy, responsive preview URLs and technology labels.
- The owner/admin editing workflow uses authenticated GitHub edits and a reviewed PR/Netlify preview. This is not an in-site visual CMS or direct binary file uploader.
- The existing operator console remains a separate sandbox-only lead workflow and is not repurposed as a public content editor.

## Owner media still required

- [ ] Approved full-width campaign fallback images and optional direct video URLs for homepage campaigns.
- [ ] Approved current desktop, tablet and mobile screenshots for each published project detail page.
- [ ] Approved service campaign images/videos if the service pages should use individual media rather than the SDC-branded fallback.
- [ ] Confirm project status, attribution and technology details before publishing project-specific screenshots and stack labels.

Only direct public HTTPS media URLs are accepted. Each video requires an image fallback. The user must confirm rights to use supplied media. No placeholder screenshots, demo metrics, invented project outcomes, testimonials or ratings should be added.

## Release and acceptance gates

- [ ] Exact-head `validate`, `browser-and-accessibility` and `automation-sandbox` checks.
- [ ] Review the latest Netlify Deploy Preview at mobile, tablet and desktop widths.
- [ ] Verify mega-menu hover, keyboard, touch and mobile expansion behavior.
- [ ] Verify service filters, every sub-page route, breadcrumbs and CTA destinations.
- [ ] Verify project page banners, real responsive previews and technology carousels.
- [ ] Manual keyboard, screen-reader and real-device review.
- [ ] Owner approval of final copy, campaign media, service group names and project evidence.
- [ ] Decide whether to scope a production in-site CMS/media uploader as a separate phase.

R7 is not merged or production deployed. Production domain/DNS, backend credentials, payment settings and hosting configuration remain unchanged.

## Follow-up corrections (9 December 2026)

- The homepage portfolio counter now reflects the five project records actually rendered in the public Work grid; it no longer advertises an unsupported total of twelve.
- The launch-readiness regression test now expects the 42 indexable routes and sitemap entries produced by the 16 service detail pages and existing public routes.
- These are validation/content consistency fixes only. They do not change production deployment or imply that campaign media has been supplied.


## Homepage rendering regression fix (9 December 2026)

- Corrected the missing closing parenthesis in the campaign scrim's second linear-gradient declaration in `assets/css/home-refresh.css`. The malformed declaration caused browsers to recover from the broken rule incorrectly and left later homepage campaign, branded fallback and metric styles unapplied in the observed preview.
- Added a version query to the homepage stylesheet URL so clients request the repaired CSS rather than reusing a cached copy.
- Extended the existing Playwright homepage suite to assert computed campaign background/display, metric-band background, desktop four-column counters, mobile two-column counters, viewport-height hero sizing and bounded fallback brand-art dimensions.
- Production remains unchanged until the repair PR is reviewed, merged and the main deployment is verified.
- The Playwright suite then exposed a pre-existing 320px service-map collision after the styles were restored. Increased the mobile map stage to 470px and spread its three card rows to 42%, 63% and 84% so the Graphic Design, E-commerce and Web3 cards clear the hub and neighboring cards.


## Homepage cleanup and navigation refinement (10 December 2026)

- Removed the post-counter `Six connected disciplines / One coordinated team` 3D map section from the homepage. The page sequence is now full-screen campaign hero, animated counter band, then the primary Services section.
- Increased top-navigation labels to 14px on desktop and 14px in the expanded mobile menu (12px at compact desktop/tablet widths).
- Added a short animated blue underline for hover, keyboard focus and current-page navigation states.
- Removed decorative directional glyphs from public copy, links, cards and buttons using the site-wide copy cleanup. FAQ blocks are explicitly excluded so their existing disclosure indicators/content remain intact.
- Changed the chatbot send control to a readable `Send` label and removed arrows from its brief action.
- Removed obsolete Playwright tests for the retired homepage map and added regression coverage for section removal, hero-to-counter adjacency, navigation sizing/hover and arrow cleanup with an FAQ-preservation probe.
