# SDC Redesign R2 — Project Source Recheck

**Review date:** 8 December 2026  
**Program:** SDC Portfolio Redesign  
**Phase:** R2 — Content & Evidence Readiness  
**Status:** Repository-source review completed for five project candidates; live product and publication approval remain open.  
**Source rule:** This document records public repository evidence only. It does not establish SDC delivery, current production availability, screenshot permission or commercial readiness.

## 1. Purpose and limits

The SDC Work and Products catalogues currently reference five project repositories. This review refreshes their public README, repository metadata, latest commit and asset-directory evidence so the redesign does not rely only on the older 5 November 2026 portfolio register.

A GitHub README is evidence of what a project repository documents. It is not independent proof that a hosted service is currently reachable, fully operational, owned by SDC, delivered by SDC, or approved for commercial promotion. Live URLs were not browser-tested as part of this source-only pass.

No screenshot, product logo, third-party brand asset, testimonial or outcome metric has been approved for agency-site publication by this review. Publicly viewable images are not automatically licensed or authorized for SDC reuse.

## 2. Source snapshot register

| Project | Repository | Latest commit observed | README blob at review | Repository access observed |
|---|---|---|---|---|
| STRIDETO | [Hafiz-Hamza-Liaqat/Strideto](https://github.com/Hafiz-Hamza-Liaqat/Strideto) | `f2fbfd68e40b362c8b6acd8aead65e4ede4ebdb5` — 17 Sep 2026 | `753057627e2dc31bcd1006856105ed158ab34b96` | Public; connected identity had pull/push, not admin/maintain |
| RegexLab | [Hafiz-Hamza-Liaqat/RegexLab](https://github.com/Hafiz-Hamza-Liaqat/RegexLab) | `52d9893ba9f52077d273df80b9d33fea34e10c7b` — 19 Oct 2026 | `70f45f0a314b8f0225dec9ffae59f729ccf7b6a3` | Public; pull access, no push reported |
| JotJSON | [Hafiz-Hamza-Liaqat/JotJSON](https://github.com/Hafiz-Hamza-Liaqat/JotJSON) | `56dbf63069b1232ed6a6aeebb0fa736a1341b71c` — 18 Oct 2026 | `07a2c2e558baa13e500aee6855010c33536a5685` | Public; pull access, no push reported |
| SiteIntel Pulse | [Hafiz-Hamza-Liaqat/siteIntel-pulse](https://github.com/Hafiz-Hamza-Liaqat/siteIntel-pulse) | `6e9036988f1769e92d91ca36d6c2507f2cf8a909` — 2 Nov 2026 | `52b4f1b9ef3807b730ff3f9c3e491cbff26fbb54` | Public; pull access, no push reported |
| Free AI Mixer | [hamza131zara/Free-AI-Mixer](https://github.com/hamza131zara/Free-AI-Mixer) | `cafeb3eca2d95c19e88809c01a23db1369d6ab70` — 4 Jul 2026 | `cb1fdf23f91e3c3ffc3d54c3ca6efa36d510cebb` | Public; admin/maintain/pull/push reported |

The dates above are commit author dates returned by the GitHub repository API, not deployment dates or last successful production test dates.

## 3. Project-by-project evidence

### 3.1 STRIDETO

**Public source:** [Repository](https://github.com/Hafiz-Hamza-Liaqat/Strideto) · [Website named in README](https://strideto.com)

The repository README describes STRIDETO as a Pakistan career-intelligence platform for jobs, scholarships, admissions, career readiness and employer hiring tools. It documents this stack:

- Front end: React, Vite, Tailwind CSS and React Router.
- Back end: Node.js and Express.
- Data: MongoDB with Mongoose.
- Authentication: JWT access and refresh tokens.
- Optional infrastructure: Redis, SMTP and object storage.

The README refers to a production-oriented platform and links to setup, deployment, environment, security and backup documentation. It also lists an MIT licence. The current live site, all described workflows and availability were not tested in this review.

**Visual source inventory:** `docs/screenshots/responsive/` contains 25 repository-listed PNGs. Examples include:
- `home-desktop-1440.png`
- `home-mobile-375.png`
- `home-tablet-768.png`
- `job-detail-desktop-1440.png`
- `job-detail-mobile-375.png`
- `resume-builder-mobile-375.png`
- multiple public, student, employer, admin and skill-verification flow captures.

**Licensing boundary:** The repository's `LICENSE` contains MIT terms for the software and explicitly says Strideto trademarks, logos and branding remain the property of the project owners unless otherwise stated. Do not treat the MIT software licence as blanket permission to publish Strideto branding, screenshots, personal data or account-specific imagery on the SDC website.

**Current SDC portfolio treatment:** Keep the existing owner-identified Live label qualified pending live recheck. Do not claim SDC built or delivered the platform, and do not publish the 25 screenshots until the relevant owner confirms exact asset permission and sensitive-data clearance.

### 3.2 RegexLab

**Public source:** [Repository](https://github.com/Hafiz-Hamza-Liaqat/RegexLab) · [Live app named in README](https://hafiz-hamza-liaqat.github.io/RegexLab/)

The README describes RegexLab as a browser application with three primary experiences:
- Classic Lab for professional regex pattern testing and match inspection.
- Animated Replay for step-by-step visualization of genuine match results.
- Regex Arcade for interactive learning missions.

It also documents find/replace, accessibility and reduced-motion behavior. The README includes an MIT badge and points to a live GitHub Pages app.

**Visual source inventory:** `docs/screenshots/` lists seven PNG captures:
1. `01-classic-lab-matches.png`
2. `02-animated-replay-stage.png`
3. `03-find-and-replace.png`
4. `04-regex-arcade-mission.png`
5. `05-learning-handbook.png`
6. `06-mascot-and-achievements.png`
7. `07-motion-effects-enabled.png`

The repository `LICENSE` file contains MIT text. This supports the source-code licence recorded in that file; it does not by itself establish publication permission for every embedded logo, font, mascot, screenshot, illustration or third-party asset. Check any asset-specific notices and permissions before copying a visual into SDC.

**Current SDC portfolio treatment:** The existing Live public-tool description is consistent with the repository README at documentation level. Recheck the live app and the exact screenshot assets before publication. Do not claim SDC delivery or measured user outcomes without separate evidence.

### 3.3 JotJSON

**Public source:** [Repository](https://github.com/Hafiz-Hamza-Liaqat/JotJSON) · [Live app named in README](https://hafiz-hamza-liaqat.github.io/JotJSON/)

The README identifies JotJSON v2.0 and describes two experiences:
- A local-first developer playground for JSON formatting, strict validation, comparison and search.
- Learn & Play, an interactive learning experience with lessons, syntax puzzles and achievements.

The README explicitly describes zero-backend, zero-telemetry browser-side processing and says JSON documents remain in client memory. It declares an MIT licence and lists a live GitHub Pages app.

**Visual source inventory:** `docs/screenshots/` lists six PNG captures:
1. `01-format-validate.png`
2. `02-compare-json.png`
3. `03-search-json.png`
4. `04-learn-play.png`
5. `05-syntax-detective.png`
6. `06-sticker-book.png`

The repository `LICENSE` contains MIT text. As with RegexLab, the source-code licence is not an asset-by-asset agency website permission record. Review notices, asset creators, trademarks and screenshot contents separately.

**Current SDC portfolio treatment:** The existing Live public-tool status is supported by README-level evidence of a public app, subject to current live recheck. Preserve the local-first privacy boundary; do not claim documents upload to a server. Do not claim SDC delivery or quantitative outcomes without separate evidence.

### 3.4 SiteIntel Pulse

**Public source:** [Repository](https://github.com/Hafiz-Hamza-Liaqat/siteIntel-pulse) · [GitHub Pages showcase named in README](https://hafiz-hamza-liaqat.github.io/siteintel-pulse/)

The README describes a website-intelligence and growth-audit platform with owner-facing and technical-specialist reporting. It documents a native Node.js application, Next.js and TypeScript, with SQLite and test/deployment documentation.

**Critical presentation boundary:** The README contains a heading describing a “Public Live” platform and extensive scanner capabilities, but it explicitly states that the GitHub Pages destination is only a static design showcase/documentation preview and that the full interactive scanner runs on native Node.js. The repository's `public/` directory listing contained only `.gitkeep`; this is not a complete inventory of every possible image inside other documentation directories.

This headline-vs-hosting wording needs owner reconciliation before the agency site uses phrases such as “live scanner”, “public platform” or “available to use”.

**Visual source inventory:** No screenshot assets were found in the inspected `public/` directory. A full scan of every docs asset directory and owner-provided preview materials is still pending.

**Current SDC portfolio treatment:** Keep the project marked In development, as in the existing SDC portfolio register. A GitHub Pages static showcase must not be linked or labelled as the fully interactive scanner. Do not claim the scanner is hosted or commercially available without a verified Node.js deployment and owner approval.

### 3.5 Free AI Mixer

**Public source:** [Repository](https://github.com/hamza131zara/Free-AI-Mixer)

The README describes an AI scene-generation orchestration system with:
- A scene lifecycle of `idle → queued → generating → success | error`.
- A maximum of two concurrent generation jobs.
- Replicate-first provider selection and Gemini fallback.
- Progress that remains at 0% until a generation succeeds, then reaches 100%.
- External API configuration via `VITE_SCENE_API_BASE_URL` and `VITE_SCENE_GENERATION_PATH`.

The repository includes a React entry point `src/App.tsx`, `src/styles.css`, orchestration folders and extensive documentation. The README itself does not establish a hosted public demo or a working generation endpoint for anonymous visitors.

**Visual source inventory:** The root directory contains `docs/` and `src/` but no root `public/` directory in the inspected listing. A full docs asset and UI screenshot inventory remains pending. No screenshot permission is recorded.

**Current SDC portfolio treatment:** Keep the project marked In development. State that a configured generation API is required; do not imply generation works without provider/API configuration. Do not call the project a public hosted generator or a ready-to-install commercial product based on source presence alone.

## 4. Cross-project conclusions

| Question | Current evidence-based conclusion |
|---|---|
| Are the five source repositories public? | Yes, all five repository lookups returned public repositories. |
| Does repository presence prove SDC delivered the work? | No. Agency contribution and delivery relationship remain unverified for every project. |
| Which repos declare an MIT source licence? | STRIDETO, RegexLab and JotJSON each have a LICENSE file containing MIT terms. This does not grant blanket image, brand or trademark rights. |
| Which projects have screenshot directories confirmed? | STRIDETO (25 responsive captures listed), RegexLab (7 PNGs), JotJSON (6 PNGs). |
| Does SiteIntel have a confirmed public scanner URL? | No. Its README distinguishes GitHub Pages static showcase from a native Node.js scanner; inspected `public/` contains only `.gitkeep`. |
| Does Free AI Mixer have a confirmed hosted public demo? | No. Its README requires configured API endpoints; hosted public generation was not verified. |
| Are project statuses and live URLs independently rechecked? | No. This was a GitHub-source inspection, not live application testing. |
| Are authentic project visuals approved for SDC publication? | No approval was supplied or recorded in this source review. |

## 5. Required owner evidence before project visuals/copy are finalized

For each project, collect:
- The SDC relationship: owned product, open-source project, collaborator project, client delivery or another relationship.
- The precise SDC contribution that can be publicly stated, backed by PR/commit or delivery records.
- A current owner-confirmed lifecycle status and live URL/demo result.
- The specific screenshot/video files approved for SDC website, social and any paid-promotion channels.
- The rights holder, permission grant, permitted crops/annotations and required attribution.
- A sensitive-data review for every selected screenshot (user names, emails, tokens, private URLs, customer data, admin panels and unreleased features).
- Approved caption and alt text for each selected image.
- Any testimonial or metric with its source, period, methodology and written publication permission.

## 6. R2 task status

| Step | Status | Evidence / next action |
|---|---|---|
| R2.1 Refresh source repository metadata | Complete | Public repository metadata and current default branch recorded for all five |
| R2.2 Refresh latest README and commit records | Complete | README blob and latest observed commit/date captured for all five |
| R2.3 Verify declared source licences | Partial | LICENSE contents checked for STRIDETO, RegexLab and JotJSON; Free AI Mixer and SiteIntel licence scope remains to review |
| R2.4 Inventory available screenshot locations | Partial | STRIDETO, RegexLab and JotJSON directories enumerated; SiteIntel public folder inspected; Free AI docs-assets inventory pending |
| R2.5 Reconcile project status vs live deployment | Pending | Requires owner confirmation and live testing in a safe environment |
| R2.6 Approve SDC attribution and asset permissions | Pending | Requires asset-specific owner/rights-holder approval |
| R2.7 Finalize portfolio content model and project preview source | Pending | Depends on R2.5/R2.6; no unapproved image is to be published |

## 7. Source freshness and limitations

This source snapshot was performed on 8 December 2026 using GitHub repository metadata, README files, directory listings and LICENSE files on each repository's `main` branch. The recorded latest commit dates range from 4 July to 2 November 2026. The sources were not cloned or locally built during this pass; no tests, public website workflows, live application uptime, deployment or security behavior were independently reproduced.

Update this document when a repository changes, an owner supplies a new approved screenshot/demo, or a live status is rechecked. Preserve old commit hashes and review dates as historical evidence rather than silently replacing the audit record.


## 8. Owner decision register — awaiting confirmation

The following is the current publication/attribution baseline. Every field remains unconfirmed unless evidence is recorded.

| Project | SDC relationship | Specific SDC contribution | Current live status | Approved public assets | Demo tested by SDC |
|---|---|---|---|---|---|
| STRIDETO | Not confirmed | Not confirmed | Not rechecked | None recorded | No |
| RegexLab | Not confirmed | Not confirmed | Not rechecked in this review; README names a public app | None recorded | No |
| JotJSON | Not confirmed | Not confirmed | Not rechecked in this review; README names a public app | None recorded | No |
| SiteIntel Pulse | Not confirmed | Not confirmed | In development per existing SDC evidence register; current Node host not verified | None recorded | No |
| Free AI Mixer | Not confirmed | Not confirmed | In development per existing SDC evidence register; public API/demo not verified | None recorded | No |

For each row, the owner must confirm the relationship category (agency delivery, SDC-owned product, open-source/community project, collaboration, client work, or reference-only project), what SDC actually contributed, and which exact assets can be used on the SDC website or other channels.

An approved asset record must include source path and SHA-256, rights holder, approving person, permission scope, allowed edits/channels, sensitive-data/redaction review, alt text/caption and approval date. Until that record exists, the current SDC website should continue using its explicitly labelled illustrative visual or omit the image.

Do not change public status labels, agency attribution, project case-study wording or visuals based on this table alone. It is a pending owner-decision register, not an approval.

## 8. Owner-confirmed SDC ownership and business model — 9 December 2026

The owner confirms all projects listed in the master roadmap's §14.1 as SDC-owned. This changes the project relationship field from "unconfirmed" to "owner-confirmed SDC-owned". It does not, by itself, verify uptime, deployment, customer use, product readiness, licence rights in third-party material or exact implementation status.

### Owner-selected free-public / AdSense-intended tools
Prompt Pilot, RepoHealth, SiteIntel Pulse, Free AI Mixer and STRIDETO are intended to be free for public use, with Google AdSense approval/monetization pursued. AdSense is **not confirmed approved**. Public availability must be gated separately by deployment, privacy/policy, quality, abuse, usage-quota and provider-cost checks.

### Private product tracks
- Auto-Trading-Agent: private, licence-based sales. Sales material should include verified product documentation, requirements, installation/deployment guidance, licence/support/update terms and approved strategy material. No strategy may promise returns; maintain all safety and release restrictions.
- InterviewOS: private product for employers to connect websites/career pages or specific job posts and run AI-led candidate interviews. The README documents an active proof-of-concept direction, not a complete commercial product; assessment, recruiter scorecards, billing metering, recording and proctoring are incomplete. Privacy, consent, candidate notice, tenant isolation, job-related rubrics and human decision review are mandatory launch concerns.

### Release track not yet selected
Trade Intelligence Platform, Decentralized Research Funding and API QuickTest are SDC-owned, but their release tier and monetization have not been chosen in this owner decision. Do not infer that they are part of the free/AdSense group.

### Other owned project records
RegexLab and JotJSON are also confirmed SDC-owned. Their release track is not explicitly selected here; show their ownership accurately without assuming the AdSense or private-sales model.

### R2 actions
Expand the evidence inventory from five to twelve projects; keep ownership and release model as separate attributes; perform repository-source and deployment checks; and preserve exact statuses and open decisions.
