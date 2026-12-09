# SDC Homepage Content Administration

**Content source:** `assets/data/home-content.json`  
**Schema:** `2`  
**Status:** Repository-managed campaign and portfolio content

## 1. Where homepage content lives

The static homepage reads one JSON file: `assets/data/home-content.json`.

The file controls the six homepage campaign slides and selected-work portfolio records. Campaigns define the visible eyebrow, heading, subheading, description, button labels/destinations and campaign media URLs. Portfolio records define the project title, category, owner-approved release state, factual summary, evidence note and local detail route.

If the JSON file cannot load, the homepage retains its in-markup first campaign and the SDC mesh animation; the shared chatbot and contact inquiry flow are independent.

## 2. Owner editing workflow

For the current static-site architecture, an authorized repository administrator manages this content through GitHub:

1. Open `assets/data/home-content.json`.
2. Edit a campaign or portfolio record. Set `enabled: false` to temporarily hide a campaign.
3. Keep each campaign ID unique and preserve `schemaVersion: 2`.
4. Validate JSON and create a content pull request.
5. Review the Netlify Deploy Preview at desktop, tablet and mobile sizes.
6. Merge only after content, CTA destinations, media permissions and preview behavior are checked.

The JSON file is public site content. Never place credentials, API keys, private customer information, unreleased data or access tokens in it.

## 3. Campaign fields

Each campaign supports:
- `id`: unique lowercase campaign identifier;
- `enabled`: set to false to exclude the campaign from the visitor carousel;
- `eyebrow`: service/category label above the heading;
- `heading`: main hero heading;
- `subheading`: short supporting line;
- `description`: campaign body copy;
- `primaryCta` and `secondaryCta`: button labels and same-site destinations;
- `media.imageUrl`: public fallback image/poster;
- `media.videoUrl`: optional public video file;
- `media.alt`: accessible description for the fallback image.

CTA destinations must be same-site routes, for example `services/software-engineering.html`, `services/ai-automation.html` or `contact.html`.

## 4. Campaign media and image-first video behavior

Only direct HTTPS image and video file URLs are supported for background campaign media. A public web page that displays a video is not itself a video file.

Supported video formats are MP4, WebM and OGG where supported by the visitor's browser. A video campaign must include a public fallback image in `imageUrl` or `posterUrl`.

The homepage loads and displays the image first. It then loads the muted, inline video. Only after the video can play and playback starts does it fade in over the image. If video loading or autoplay fails, the image remains visible. Visitors are not shown video play/pause controls. For reduced-motion visitors, the fallback image remains visible instead of autoplaying the video.

Public direct image/video asset URLs from approved providers or a CDN can be used, provided the exact file URL is accessible without login in a signed-out browser. Check licensing, attribution and SDC publication permission before use. Do not embed private Drive share pages, social post pages, YouTube/Vimeo share pages or URLs that require cookies/account authentication as hero background media.

## 5. Native SDC mesh animation

The hero includes a locally rendered canvas network/sphere animation inspired by the supplied mesh reference. The visual connects SDC service disciplines using SDC labels. It does not display third-party review logos, star ratings, endorsements or testimonials. It does not depend on a third-party animation plugin. The animation pauses when the page is hidden and respects the visitor's reduced-motion preference.

## 6. Portfolio entries

Each portfolio item should contain:
- `id`: unique slug;
- `name`: visitor-facing project name;
- `category`: short category label;
- `status`: owner-approved public status wording;
- `statusTone`: `owner`, `development` or `pending`;
- `summary`: concise factual project description;
- `evidence`: honest verification boundary or supporting note;
- `href`: an existing local `work/{slug}.html` or `products/{slug}.html` route.

Do not publish invented outcomes, metrics, testimonials, client names, awards, availability claims or screenshots. Distinguish owner-reported state from independently verified release state.

## 7. What “admin-managed” means today

This is a version-controlled, repository-admin-managed content workflow. It is **not an in-site visual CMS**.

The existing `/operator` console and lead API are for operational lead management and are connected to a sandbox-only runtime. They are not repurposed as a public content editor.

A true in-site CMS requires a separately approved production backend, authentication and role-based permissions, persistent content/media storage, audit history, media validation, backup/restore and a security/privacy review. Until that is separately built and accepted, repository administrators manage campaign and portfolio content through the GitHub review workflow.

## 8. Review checklist

- [ ] JSON parses; schema is version 2; campaign and portfolio IDs are unique.
- [ ] Each enabled campaign has accurate heading, subheading, description and CTA destinations.
- [ ] Image/video URLs use HTTPS and open in a signed-out browser.
- [ ] Each video has a fallback image/poster.
- [ ] Image is visible before video playback begins; failed video leaves fallback visible.
- [ ] Media has publication permission and required attribution.
- [ ] Portfolio status and evidence note are owner-approved.
- [ ] Preview is checked at 320, 390, 768, 1024, 1440 and 1920px.
- [ ] Chat support, inquiry form, navbar and keyboard operation continue to work.
