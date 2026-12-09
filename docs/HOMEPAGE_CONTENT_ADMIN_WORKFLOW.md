# SDC Website Content Administration

**Content files**
- `assets/data/home-content.json` — homepage campaign slides and selected-work portfolio cards.
- `assets/data/page-experience.json` — service sub-pages, service page banners, case-study banners, responsive project previews and technology lists.

**Current method:** repository-admin-managed content through authenticated GitHub edits and pull-request review. This is not yet an in-site visual CMS or direct file-upload dashboard.

## 1. Homepage campaign content

The homepage campaign carousel is configured by the `campaigns` array in `assets/data/home-content.json` (schema version 2).

Each campaign has:
- `id` and `enabled`;
- `eyebrow`, `heading`, `subheading`, and `description`;
- `primaryCta` and `secondaryCta` with button labels and same-site destinations;
- `media.imageUrl` — public fallback image or poster;
- `media.videoUrl` — optional direct video file URL;
- `media.alt` — accessible description for the fallback image.

The campaign stage is full-width and viewport-height. Only small pagination dots are shown. The separate announcement ticker above the navbar rotates service statements and has no manual playback controls.

## 2. Image-first video behavior

A campaign with a video should provide an image URL as well. The image is loaded and displayed first. A muted, inline video is loaded over the image and fades in only after the browser reports it can play and playback successfully starts. If the video fails or autoplay is unavailable, the image remains visible. Visitors do not see video play/pause buttons. Reduced-motion settings disable autoplay.

Use direct HTTPS asset URLs for background media. Direct MP4, WebM and OGG files are supported where the visitor's browser can decode the format. A public web page that displays a video is not itself a video-file URL. YouTube, Vimeo, Google Drive preview pages and social post URLs are not background-video file URLs.

Verify every URL in a signed-out browser and check its licensing, attribution, publication rights, dimensions, encoding, file size and playback behavior before publishing it.

## 3. Service page registry

The service directory and service banners are managed through `servicePages` in `assets/data/page-experience.json`.

Each service record can define:
- `slug` — must match an existing `services/{slug}.html` page;
- `title`, `category`, `eyebrow`, `heading`, `lead`, and `description`;
- `deliverables` — the capability list shown in the detail page;
- `questions` — question/answer pairs for the page FAQ;
- `related` — other service slugs from the same registry;
- `heroImageUrl`, `heroVideoUrl`, and `heroAlt`;
- `visibleInDirectory` — set to false for legacy or compatibility pages that should not create a second card in the filterable service directory.

The service filter categories are derived from the registry's visible records. Adding a new category creates a corresponding filter automatically.

Current visible category families include:
- Software & Web;
- Software & Apps;
- AI & Data;
- Design & Content;
- Growth & Ads;
- E-commerce & VA.

The existing six high-level service pages remain available for compatibility and existing inbound links. They are not duplicated in the new filterable sub-service directory.

## 4. Case-study page registry

The `projects` array in `assets/data/page-experience.json` controls the managed hero for the existing five Work detail pages.

Project records can define:
- `slug`, `title`, `eyebrow`, `heading`, `lead`, `projectType`, `status`, and `statusNote`;
- `heroImageUrl`, `heroVideoUrl`, and `heroAlt`;
- `responsivePreviews.desktop`, `responsivePreviews.tablet`, and `responsivePreviews.mobile`;
- `previewAlt` descriptions;
- `technologies` — the evidence-backed technology names displayed in the two opposing marquee rows.

Responsive preview images are only rendered when the corresponding direct HTTPS URLs are supplied. Do not use illustrative screenshots as though they were real product captures. Use only approved current screenshots from the actual product, and label the device view accurately.

Technology marquees are rendered only when the project record has verified technology entries. STRIDETO currently has no technology marquee because its technology stack is still awaiting verification. Do not add a stack merely to fill the visual space.

## 5. Safe editing workflow

1. Open the relevant JSON file on the feature/content branch.
2. Edit copy, category, slug, CTA destinations or media URLs without changing the schema keys.
3. Keep service and project slugs unique and ensure each points to an existing page route.
4. Use HTTPS for all external images and video files. Do not add secrets, access tokens, customer details or private content.
5. Create a pull request and inspect the Netlify Deploy Preview at desktop, tablet and mobile widths.
6. Confirm all content, media rights, CTA destinations, project status and visual screenshots before merging.

The site validator checks the registry's required fields, unique slugs, local routes, supported media URL scheme, responsive-preview fields and service sitemap entries. Browser tests check the campaign hero, counters, menu, service filters, case-study technology display, chatbot and responsive overflow.

## 6. What is not included yet

This workflow is not an in-site CMS. It does not provide a website login where an owner can upload video/image files, edit pages visually, reorder campaigns or publish without a GitHub review.

The existing `/operator` console is for a separate sandbox-only lead workflow and is not reused for public content management.

A real in-site CMS/uploader would require a separately approved production backend with:
- authenticated owner/admin roles and authorization;
- persistent database and media storage;
- file-type, size and content validation;
- audit history, preview/revision workflow and rollback;
- backups and access revocation;
- privacy, security and production deployment review.

Until that is separately implemented, repository administrators manage the content files through GitHub. Do not enter credentials or private data into either public JSON file.

## 7. Publication checklist

- [ ] JSON parses and the schema version remains correct.
- [ ] Campaign headings, copy, buttons and destinations are approved.
- [ ] Images load from a signed-out browser and have useful alt text.
- [ ] Every video campaign has a fallback image; playback is muted and tested.
- [ ] All service categories, routes and related links are valid.
- [ ] Case-study banners and preview captures show the real current product.
- [ ] Technology entries are verified against the current project source.
- [ ] Project relationship, release state and evidence are owner-approved.
- [ ] Preview is checked at 320, 390, 768, 1024, 1440 and 1920px.
- [ ] Chat support, contact inquiry form, navigation and keyboard operation remain intact.
