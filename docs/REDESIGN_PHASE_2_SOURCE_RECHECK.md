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

## 9. Additional seven-project README review — 9 December 2026

This section extends the first five-project recheck after the owner confirmed all 12 repositories are SDC-owned. The four further public repositories and the two private repositories were inspected at README level; RepoHealth was also reviewed. README statements below are repository-documented evidence, not independent proof of deployment or live behavior.

| Project | Repository README evidence | Documented technologies / boundaries | Evidence gaps |
|---|---|---|---|
| RepoHealth | README describes a repository-health and engineering-evidence analyzer, release 2.1.1, with deterministic scoring across documentation, licence, CI/CD, tests, release cadence, metadata, technology detection and a separate security/supply-chain assessment. README names GitHub Pages as deployment target. | React 18, TypeScript, Vite 6, Tailwind CSS, Lucide React, YAML parser, GitHub REST API, Vitest, React Testing Library, Playwright, ESLint and GitHub Actions. | README claims 298 automated tests and browser flows; not rerun in this content review. Verify current GitHub Pages deployment, API quotas, current feature surface and exact screenshots before publication. |
| Trade Intelligence Platform | README currently contains only a one-line description: an open-source multi-chain trading intelligence platform for token risk analysis, trade planning and evidence-based decision support across EVM networks and Solana. | No stack, architecture, features, deployment or licence details were documented in the inspected README. Do not infer that it shares Auto-Trading-Agent's architecture or purpose beyond the summary. | Readme/documentation is too sparse for a substantive public case study. Review source manifests, docs, workflows, tests, safety boundaries and intended deployment/release track. |
| Decentralized Research Funding (DRF) | README describes decentralized funding governance for human health, animal health and agricultural disease research, including researcher KYC, snapshot-based governance, escrow funding, milestone releases with IPFS Proof of Research, disputes and refunds. | Solidity 0.8.20, Hardhat 2.19, OpenZeppelin 5, Ethers.js 6; React 18, Vite 5, Tailwind CSS 3, React Router 6, Recharts; Node.js, Express, Multer and IPFS HTTP Client. README says GitHub Actions runs 163 unit/integration tests. | README claims and test count not independently rerun. Review contract deployment state, supported network, KYC/data protection, IPFS persistence, audit/security status, token/legal risks and demo mode before publication. |
| Prompt Pilot | README describes a provider-neutral prompt-engineering and video-production planning workspace. It turns briefs/scripts/reference links into structured production briefs, scene breakdowns, platform recommendations and export-ready prompts. | Next.js 16.2.10, React 19.2.7, TypeScript 5.8.2, Tailwind CSS 4.3.2, shadcn/ui/Radix UI, Zod, Supabase PostgreSQL/Auth, Vitest and ESLint. README declares MIT. | Product boundary: it plans and compiles prompts; it does not render video/image files. Direct provider API dispatch is documented as future work; some previews use structured preview mode. Verify source manifests, provider catalogue freshness, data handling and public deployment. |
| API QuickTest | README describes an API client with request builder, response inspector, request history/collections, response assertions, generated cURL/JavaScript/Python snippets, direct browser mode and a Node.js proxy mode. | React 19, TypeScript, Vite 8, Tailwind CSS v4, Node.js 22, Express 5, Vitest, React Testing Library, Playwright and oxlint. README identifies GitHub Pages frontend and Render proxy deployment. README declares MIT and references seven screenshot files. | README claims security controls/test coverage but they have not been independently audited in this review. Verify current Pages and Render deployments, proxy configuration, SSRF behavior, rate limits, secret handling and screenshots before public claims. |
| Auto-Trading-Agent | README describes a Solana-only autonomous DEX research/execution system and a phased, evidence-gated roadmap. It documents a proposed paid commercial model and customer-isolated self-hosted delivery. | Solana, on-chain RPC/data providers and a policy-gated signing architecture are described in project docs; inspect the exact phase-specific manifests and docs before publishing stack claims. | Private repository. Keep technical/security details and strategies restricted. No live trading authorization or profitability claim. Use only approved sales-safe summaries and versioned documentation. |
| InterviewOS | README describes a private employer hiring/interview product with hosted portal, branded/embedded flow, API/webhooks and white-label direction. Phase 4 voice proof of concept uses GPT-Live over WebRTC when configured. | Next.js App Router, React, TypeScript, Supabase Postgres/Auth with RLS, provider adapters, durable background processing, private object storage and GitHub Actions are documented. | README says voice is a proof of concept; assessment, recruiter scorecards, billing-grade metering, recording/proctoring are incomplete. Privacy notice is not final; invitation email and automated candidate deletion are not implemented. No real-candidate commercial launch claim. |

### 9.1 Repository README evidence references

- RepoHealth README blob: `82a1d15ab06c5c54409aacfe59497bd89fc65ce8`; repository: https://github.com/Hafiz-Hamza-Liaqat/repo-health
- Trade Intelligence Platform README blob: `d071e11dbefb0bed0713c538d12f3daf106439a8`; repository: https://github.com/Hafiz-Hamza-Liaqat/trade-intelligence-platform
- Decentralized Research Funding README blob: `eb7c3c81098f02a82960e8c25977c2eb0c34f937`; repository: https://github.com/Hafiz-Hamza-Liaqat/Decentralized-Research-Funding
- Prompt Pilot README blob: `a3b3fad10f9a0d11e035391ca6bd7edb789ac59f`; repository: https://github.com/Hafiz-Hamza-Liaqat/Prompt-Pilot
- API QuickTest README blob: `186bdb96c7f932e3761f448577958e5e3a0ea72b`; repository: https://github.com/Hafiz-Hamza-Liaqat/api-quicktest

Exact README blob hashes for RepoHealth, Auto-Trading-Agent and InterviewOS can be added after a final source-pointer capture. The README-level review is sufficient to frame the content model, but not to claim current production operation.

## 10. Owner clarification: agency portfolio vs independently deployed products — 9 December 2026

The owner confirms every product is deployed separately on its own domain and hosting arrangement; some are already live. The SDC agency website will present showcase/case-study pages for these products, including approved screenshots, factual project information, features and technology stack. When a product's separate public URL is live and verified, its case study will receive a **Visit live product** link.

This is the intended content and domain boundary:
- Agency domain: portfolio, case studies, project summaries and contact/inquiry.
- Each product domain/hosting: actual software, product authentication, APIs, databases, user data and product operations.
- No assumption that every product is already live; no Visit link until the exact external URL and user journey are verified.

This clarification resolves the content-architecture question. It does not resolve the individual product deployment evidence, URLs, screenshots, rights, release status or test results.

## 11. Package-manifest stack cross-check — 9 December 2026

The following package manifests were inspected after the README review. This records dependency declarations from the checked manifest snapshots. A declared dependency does not, by itself, prove that a feature is used in production, that a service is deployed or that its security behavior has been audited.

| Project | Manifest evidence | Technology signals supported by inspected package files | Qualification |
|---|---|---|---|
| STRIDETO | `client/package.json` blob `16fdf59170795b73fe8c6dd1acbcd5c858818a57`; `server/package.json` blob `8c391fcd1a4c96938473d056e5bd477fc92e9c7e`; root manifest blob `f7e121584447cae771be81ceb4a4a6262406ba43` | Client: React 18, React Router 6, Vite 5, Tailwind 3, TipTap, Axios, i18next. Server: Node.js/Express 4, Mongoose 8, Redis client, JWT, Multer, AWS S3 SDK, Cloudinary, Nodemailer, Sharp, Stripe. | The root package is an orchestration script package; the client/server manifests are the meaningful stack evidence. Confirm active runtime integrations before publishing optional services such as Redis, S3, Cloudinary or Stripe as live capabilities. |
| RegexLab | root `package.json` blob `cedb2862ed2298c90d2faace1c6e1dd67c8a8112` | React 19, Vite 8, TypeScript 6, Tailwind 4, Lucide React, Vitest 5 and Playwright. | Manifest snapshot supports the frontend/tooling stack. No server-side backend should be implied from this manifest. |
| JotJSON | root `package.json` blob `28d2f85f1afb6a4d7f6984cd98948e3ca06ed421` | React 19, Vite 8, TypeScript 6, Tailwind 4, CodeMirror React/JSON packages, jsonc-parser, Vitest 5 and Playwright. | Manifest supports a browser-first JSON toolkit stack; retain the README's local-first/no-backend description only after reviewing runtime source/config. |
| SiteIntel Pulse | root `package.json` blob `effe653f3585d7fb90e40c056f5d4d7ce92c3191` | Next.js 15, React 19, TypeScript 5.7, Tailwind 3, Zod, React Hook Form, Playwright and Vitest 4. The manifest requires Node >=22.5. | README describes SQLite; the package manifest does not declare a separate SQLite client package. Inspect server source/runtime and host deployment before describing exact database operation. |
| Free AI Mixer | root `package.json` blob `e85a45c5455bebdd3539fb9338283b30cdb1406d` | React 19, Vite 6, TypeScript 5.7, Express 4, Supabase JS, Remotion, Zod, Zustand, jose and Playwright. | This confirms package declarations, not the availability of a configured model provider, image generation endpoint, production quota or public hosting. |
| RepoHealth | root `package.json` blob `0d35a74ea61bc623d5e380993f2805ab78e811f7` | React 18.3, Vite 6, TypeScript 5.7, Tailwind 3, YAML parser, Vitest 3, Playwright and ESLint. | README/package versions support the analyzer frontend stack; GitHub API behavior, actual hosted scan and current quota still require live verification. |
| Trade Intelligence Platform | Root `package.json` lookup returned 404. | No stack verified from the root package manifest. | README remains a one-line product description; inspect repository tree/docs/source before writing stack or capability details. |
| Decentralized Research Funding | root `package.json` blob `c07fe3505419c8218fc9078cfb30c91c0264a060`; frontend manifest blob `88a344227c61b0fff11feba005d1774132c21d63`; contracts manifest blob `79bfcc407d3a1b2767415010264f24d7b9d71b6d` | Frontend: React 18, Vite 5, React Router 6, Recharts, Ethers 6, IPFS HTTP client. Contracts: Hardhat 2.19, OpenZeppelin 5, dotenv. | The root package is a workspace/task runner. `packages/backend/package.json` was not found at that path; README's Node/Express backend description needs deeper source/service verification. |
| Prompt Pilot | root `package.json` blob `291522f50caa06340ad7c8576297f8fb85e9a051` | Next.js 16.2, React 19.2, TypeScript 5.8, Supabase JS/SSR, Zod, Tailwind 4, Vitest 3. | Manifest aligns with README; provider dispatch/media rendering remain bounded by README limitations, not inferred from installed SDKs. |
| API QuickTest | root `package.json` blob `ea2a382008ac3180e1c63c895d80bf5749a361a1` | React 19.2, Vite 8, TypeScript 6, Tailwind 4, Express 5, CORS, ipaddr.js, Vitest 5 and Playwright. | Manifest aligns with README architecture; SSRF protections and current hosted proxy must be tested independently before making assurance claims. |
| Auto-Trading-Agent | root `package.json` blob `c69c13f349dfc8f2f03b59067adcfa2c36642e5b` | Root manifest declares TypeScript 7 as a development dependency and Node >=24. | This root manifest does not represent a complete public stack inventory. Keep the detailed architecture private; review approved package/service paths before preparing the sales-safe stack summary. |
| InterviewOS | root `package.json` blob `3fc8c14e8f071559860f2516e3cd0e9b5eb450d5` | Next.js 16.4, React 19.3, TypeScript 5.9, Supabase JS/SSR, ESLint. Requires Node >=22.16. | Current package manifest is the stronger versioned evidence where README descriptions are less version-specific. POC and incomplete-feature boundaries in README remain in force. |

### 11.1 Stack publication rule

Use the manifest evidence above as a source pointer, not as a marketing claim by itself. Before a case study is published, check relevant source imports/configuration and classify each item as a core stack technology, optional integration, development/test tool or planned provider. Do not list optional package dependencies as proof of production usage.

The current case-study technology record is therefore:
- **Manifest-supported:** package is declared in the inspected manifest.
- **Source-usage confirmed:** imported/configured in implementation for the stated role.
- **Operationally verified:** live deployment and intended workflow demonstrate the integration.
- **Planned:** only present in an approved roadmap or future-phase record.

No current hosting domain or live deployment status is inferred from `package.json`.

## 12. Visual-asset reference inventory and attribution notes — 9 December 2026

This is an inventory of image references visible in reviewed README/source documentation, not approval to republish them. The screenshots and SVGs still require inspection for accuracy, third-party elements, personal/customer data, cropping rights and publication approval.

| Project | Repository-visible visual references | Initial finding |
|---|---|---|
| STRIDETO | 25 PNG screenshots under `docs/screenshots/responsive/` | Responsive desktop/mobile/tablet and role/workflow screenshots are listed. Review each image for personal information and current UI accuracy. The nested client and server package manifests list an individual author; confirm public credit/attribution wording with the owner before publishing an SDC case study. |
| RegexLab | 7 PNG assets under `docs/screenshots/` | README describes tool workflow and several visual assets; inspect each capture and confirm current UI before use. |
| JotJSON | 6 PNG assets under `docs/screenshots/` | README lists feature/workflow screenshots; inspect current UI and sample JSON for sensitive or misleading fixture content. |
| SiteIntel Pulse | Inspected root `public/` folder contained only `.gitkeep` in the earlier source review | No homepage screenshot inventory confirmed from that folder. Capture from the verified hosted application only after the full scanner is deployed and owner-approved. |
| Free AI Mixer | No complete screenshot inventory recorded yet | Review `docs/` and product assets; any public capture must use synthetic prompts/assets and a configured, cost-controlled demo. |
| RepoHealth | README references 3 screenshots: homepage, report overview, report findings | Visual references exist in `docs/screenshots/`; confirm the repository paths and inspect the images before reuse. |
| Trade Intelligence Platform | No visual reference identified in the short README | Source tree/docs review required. |
| Decentralized Research Funding | README includes an ASCII architecture diagram; no screenshot inventory established | Consider converting an accurate, reviewed architecture into a diagram after contract/deployment scope is verified. |
| Prompt Pilot | No screenshot inventory identified in the reviewed README | Review the source `docs/` and capture the current workspace only after a non-production demo is prepared. |
| API QuickTest | README references 7 screenshots under `docs/screenshots/` (dashboard, recipes, code snippets, assertions, environments, light theme and mobile view) | Inspect captures for credentials/endpoint names and validate the current interface before publication. |
| Auto-Trading-Agent | Private README links a brand-logo SVG and a reusable 3D hero SVG under `assets/brand/` | Treat as restricted private-product brand assets; do not publish without explicit sales-site/agency-site asset approval. |
| InterviewOS | No screenshot inventory identified in the reviewed README | Capture only synthetic employer/job/candidate data; no real candidate information. |

### 12.1 Attribution and content governance

The STRIDETO client and server package manifests list an individual author in their `author` field. This does not cancel the owner's SDC-ownership confirmation, but the final public credit and contribution statement must be reconciled rather than silently replacing that attribution. Other contributor notices and third-party asset licences also require review.

Do not pull images into the agency website directly from GitHub raw URLs as a permanent content strategy. Select approved source assets, store optimized agency portfolio copies in the agency repository or authorized media store, and retain source path, source commit, credit, permission, redaction and alt-text metadata.

## 13. Owner-reported active destinations and current release audience — 9 December 2026

The owner supplied these current operational details:

| Product | Owner-reported status | Owner-supplied URL | Release audience | Current verification |
|---|---|---|---|---|
| STRIDETO | Active and live | https://strideto.com/ | Public | External web verifier could not fetch the URL; owner/browser smoke test remains to record. |
| RepoHealth | Active | https://hafiz-hamza-liaqat.github.io/repo-health/ | Internal SDC use only at present; not yet approved as a public launch | External web verifier could not fetch the URL; owner/browser smoke test and Pages visibility check remain to record. |

**Important distinction for RepoHealth:** "used internally" describes the owner's current intended audience, not necessarily technical access control. GitHub's official documentation says GitHub Pages sites are publicly available by default; privately publishing a Pages site requires an eligible GitHub Enterprise Cloud organization setup. The RepoHealth repository was observed as public in this audit, so do not assume the supplied `github.io` URL is access-restricted. Confirm the Pages visibility setting and ensure no sensitive internal data is present. Official guidance: [Changing Pages visibility](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site) and [Creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

The two destinations could not be opened by the current web verifier. No uptime claim is independently confirmed by that failed fetch. The owner-reported state is retained as the planning source; record independent URL, HTTPS, page-load and key-workflow smoke results before publishing agency-site Visit links.

RepoHealth remains in the longer-term intended free-public/AdSense group, but its current release audience is internal-only. Do not confuse future monetization intent with approval for public launch or AdSense approval.

## 14. Case-study asset inspection decisions — 9 December 2026

### STRIDETO
Three inspected responsive captures and two additional visible mobile captures still show the old EduRozgaar identity; the desktop home screenshot shows a loading placeholder. A resume-builder mobile capture also shows a horizontally overflowing tab row. These existing screenshots are rejected as current STRIDETO portfolio visuals. Capture fresh screenshots from the current live Strideto website using the current brand and synthetic data.

### RepoHealth
The README-linked assets `docs/screenshots/homepage.png`, `report-overview.png` and `report-findings.png` were retrieved and visually inspected. They provide clear views of the scanner entry, assessment overview and category findings. Retain them as internal case-study review references only pending confirmation of currentness, owner approval and redaction. The report screenshot contains a specific repository-analysis snapshot and score; do not market the numeric score as a universal or current result.

## 15. Deployment evidence and current brand source discovery — 9 December 2026

### STRIDETO
- Latest observed main source commit: `f2fbfd68e40b362c8b6acd8aead65e4ede4ebdb5`.
- Latest listed main CI run #147: completed successfully on 17 September 2026; `verify` and `docker` jobs passed.
- Branding README `client/public/branding/README.md` blob `e075117753323268cfbf87faf5ce127a85c68756` lists logo light/dark variants, symbol, favicons and 1200×630 Open Graph/feature image.
- Brand source uses tagline "Every Step Toward Success.", primary `#2563EB`, accent `#F97316`.
- `client/public/branding/og-image.png` blob `8e3e30f05abaa6ceaf9d8b0960d2ba1b9ff52184` was visually inspected; it is a current branded cover, not a product-interface screenshot.
- Owner reports current public-live site at `https://strideto.com/`; current browser verification remains unavailable.

### RepoHealth
- Main branch workflow `.github/workflows/main.yml` blob `0e7ee1e8c487ce1b2a06a948e62f0b8b68dbc8bb` contains a main-branch `deploy` job, dependent on quality checks, which builds `dist` and runs `actions/deploy-pages`.
- Latest observed main push workflow run #6, ID `39682829355`, commit `0a7b473eb6d1c140d5826d71c5d19628f6724fee`, completed successfully on 21 October 2026. Both `Typecheck, Lint, Test and Build` and `Deploy to GitHub Pages` jobs passed.
- Repository API reports `private: false`; source and static Pages workflow are public. README says RepoHealth runs a zero-auth browser-side scan over public repositories.
- GitHub official guidance says Pages sites are public by default—even when source repository visibility is private/internal—unless access control is configured; private publishing requires GitHub Enterprise Cloud for an eligible organization-owned project site. References: [Creating a GitHub Pages site](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [Changing Pages visibility](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site).
- Owner reports the tool is currently used internally by SDC. This intent is inconsistent with assuming the public Pages deployment is technically access-restricted. No Pages settings, workflow, repository visibility or content were changed during this review. Owner decision and deployed-content review are required before calling the service internal-only.

### Verification limitation
The web verifier could not fetch either owner-supplied product URL. This is not a downtime finding. Record current load, HTTPS, workflow and product version through a real browser/owner session.
