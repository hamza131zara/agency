# SDC Homepage Content Administration

**Applies to:** Homepage hero carousel and selected-work portfolio  
**Content source:** `assets/data/home-content.json`  
**Introduced with:** R6 homepage refresh  
**Status:** Repository-managed content workflow; not an in-site CMS

## 1. Where homepage content lives

The homepage reads one public JSON file:

`assets/data/home-content.json`

This file controls:
- campaign headings, subheadings, copy, CTA labels and destinations;
- each campaign's approved image fallback and optional background video URL;
- the homepage selected-work/portfolio cards;
- portfolio status, category, summary, evidence note and project-notes route.

The HTML contains a working editorial fallback. If the JSON file cannot be loaded, the carousel still displays its three built-in abstract slides and the portfolio keeps its fallback entry; the SDC chatbot and inquiry form are independent and continue to load.

## 2. Owner editing workflow

For the current static hosting architecture, an administrator who has write access to the private/authorized GitHub repository edits the JSON file through the GitHub repository editor or a dedicated content PR:

1. Open `assets/data/home-content.json` on the content branch.
2. Edit the appropriate `heroSlides` or `portfolio` array entry.
3. Validate the JSON syntax. Keep the top-level `schemaVersion` at `1`.
4. Commit the change through a pull request to `main`.
5. Review the Netlify Deploy Preview on desktop and mobile.
6. Merge only after the content and media have been checked and the workflow succeeds.

The JSON is public website content, not a secret store. Anyone who can read the site can read this file. Do not put access tokens, API keys, passwords, customer data, private repository URLs or unpublished campaign information in it.

## 3. Hero media options

Each campaign has a `media` object:

- `type: "art"`: use the built-in SDC abstract art preset. Keep `url` empty.
- `type: "image"`: use a direct HTTPS image URL (for example, an approved direct image asset URL from Pixabay or Pexels, or a public image CDN).
- `type: "video"`: use a direct HTTPS video file URL ending in `.mp4`, `.webm` or `.ogg`. Optional `poster` is a direct public HTTPS image URL. Videos are muted, inline and looped; controls remain available. Autoplay is disabled when the visitor prefers reduced motion.
- `type: "embed"`: use an ordinary share URL from YouTube, Vimeo or a public Google Drive file. The script converts supported share URLs to privacy-conscious/player preview URLs.

Supported embeds:
- YouTube watch, short and embed URLs are converted to the YouTube privacy-enhanced player.
- Vimeo video URLs are converted to the Vimeo player.
- Google Drive file URLs in the `/file/d/{file-id}/view` form are converted to the public preview player.

Direct media files from public providers such as Pixabay and Pexels can be used when the supplied URL is the actual public image/video file, not a page that merely displays a player. A social post URL is not necessarily a media URL. Instagram/TikTok post-page embedding is not currently enabled. Do not paste a private Drive link or assume a link is public; test it in a signed-out browser.

All media must be approved for SDC website publication, publicly reachable over HTTPS, and suitable for the visitor audience. Add descriptive `alt` text for meaningful images. Do not upload material with unredacted customer data, account screens, private admin details or personal information. The website CSP only allows the explicitly listed embed hosts.

### Example slide media

```json
{
  "type": "image",
  "url": "https://example-cdn.com/approved/sdc-campaign.webp",
  "alt": "SDC design and engineering team campaign artwork"
}
```

```json
{
  "type": "video",
  "url": "https://cdn.example.com/approved/hero-loop.mp4",
  "poster": "https://cdn.example.com/approved/hero-poster.webp",
  "alt": "A short abstract digital studio animation"
}
```

```json
{
  "type": "embed",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "alt": "SDC studio introduction video"
}
```


## 3A. Full-screen campaign carousel

The homepage hero uses the owner-managed `campaigns` array in `assets/data/home-content.json` (schema version 2). Each enabled campaign controls:
- `eyebrow`, `heading`, `subheading` and `description`;
- primary and secondary CTA labels and local destinations;
- `media.imageUrl` as the visible fallback/poster;
- optional `media.videoUrl` for a muted background video;
- `media.alt` for the campaign image.

The campaign hero is full-bleed and viewport-height. Its only manual campaign navigation is the small pagination dots; it has no previous/next arrows or play/pause controls. A separate compact announcement ticker above the navbar rotates the agency service lines and has no manual controls.

### Image-first video behavior

When an image URL is supplied, it is loaded and shown first. The video URL is loaded over that image. Only after the video fires `canplay` does the video fade in and attempt muted inline playback. If it fails to load or autoplay, the image remains visible. For reliable fallback behavior, a campaign that includes a video must also supply a publicly accessible image URL or poster URL. When neither is supplied, the native SDC mesh animation remains as the visual background.

### Native mesh animation

The campaign background includes a lightweight, canvas-based connected-node sphere inspired by the supplied network-animation reference. It uses SDC service labels—not third-party review logos, ratings or testimonials. It is drawn locally without a third-party animation plugin or external runtime dependency. It respects reduced-motion preferences and pauses while the page is hidden.

Only direct HTTPS image/video file URLs are accepted for background campaign media. YouTube/Vimeo/Google Drive share pages are not direct campaign background files; convert a source to a direct, publicly accessible media URL or provide a static image fallback. Verify every URL in a signed-out browser.

## 4. Portfolio entries

Each portfolio item should contain:
- `id`: unique lowercase slug;
- `name`: visitor-facing project name;
- `category`: short category label;
- `status`: owner-approved public status wording;
- `statusTone`: one of `owner`, `development` or `pending`;
- `summary`: concise factual project description;
- `evidence`: truthful status/verification boundary or note;
- `href`: an existing local `work/{slug}.html` or `products/{slug}.html` route.

The frontend limits the homepage to twelve entries, truncates long text, creates elements with text-only DOM APIs, and accepts only local project-detail routes. Do not use an external portfolio destination as the card's `href`. External product links belong on the detail page only after their current release state and destination have been checked.

Do not publish made-up project outcomes, performance numbers, testimonials, client names, awards, product availability or screenshots. Distinguish owner-reported status from independently verified release status.

## 5. What "admin-managed" means today

This R6 implementation gives the owner a central, version-controlled content source and an authenticated repository edit/review/deploy workflow. It does **not** add an in-site visual CMS or dashboard.

The existing `/operator` console and its lead-intake API are for operational lead management. The underlying automation runtime currently contains a sandbox-only launch guard and is not a production content-management backend. It must not be repurposed or exposed as a public portfolio editor.

A future in-site CMS requires a separately approved production backend, persistent content/media storage, authentication and role-based permissions, audit history, media validation, backup/restore, security and privacy review, and a separately tested deployment. Until then, use the repository-managed JSON workflow described above.

## 6. Review checklist

- [ ] JSON parses and all IDs are unique.
- [ ] New slide has a concise heading, description and useful alt text.
- [ ] HTTPS media opens in a signed-out browser.
- [ ] Video has no sound-on-autoplay; reduced-motion behavior is respected.
- [ ] Embed works without exposing credentials or private data.
- [ ] Image/video has publication permission and attribution requirements are met.
- [ ] Portfolio status and evidence note are owner-approved and current.
- [ ] Detail link is an existing local Work/Product route.
- [ ] Preview checked at mobile (320/390px), tablet (768px) and desktop widths.
- [ ] Chat launcher, inquiry form, nav, and keyboard interactions still work.
