# SDC Redesign Phase 2 — Content & Evidence Readiness Plan

**Status:** Planned; dependent on R1 audit and owner evidence intake  
**Purpose:** Prepare factual, publication-approved content and genuine project visuals before high-fidelity portfolio design.

## 1. Project evidence matrix

| Project | Current documented status | Required verification | Preview content required |
|---|---|---|---|
| STRIDETO | Live per owner statement | Recheck URL, owner/relationship, stack and current live flows | Desktop/mobile captures, short walkthrough, approved scope/role |
| RegexLab | Live public tool | Recheck URL, current features and license notice | Actual interface captures, regex workflow demo |
| JotJSON | Live public tool | Recheck URL, local-first behavior and license notice | Editor/format/compare workflow captures |
| SiteIntel Pulse | In development; static showcase only | Verify current development state and hosting boundary | Clearly labelled development screenshots; never present static showcase as scanner |
| Free AI Mixer | In development; no hosted demo confirmed | Confirm provider setup and safe demo availability | Clearly labelled workflow prototype or actual UI with provider state disclosure |
| Auto-Trading-Agent | Excluded from public catalogue | Keep separate owner-controlled release review | No public marketing preview in this redesign unless separately approved |

## 2. Required asset record per visual

- Project ID and asset ID.
- Exact original source or repository path.
- Creator and rights holder.
- Owner granting permission.
- Permission scope: website, social, advertising, crop, annotation, ongoing use.
- Capture environment and date.
- Authenticity classification: authentic product capture, illustrative concept or marketing artwork.
- Sensitive-data scan and redaction decision.
- SHA-256 or stable checksum.
- Approved alt text and caption.
- Approver and approval date.
- Recheck date and withdrawal conditions.

No public project visual may be promoted to authentic status without a complete record.

## 3. Required copy per project

- What the project is.
- Intended audience.
- Problem/purpose.
- Verified features/scope.
- Actual technology.
- Current status.
- Hosting/demo limitations.
- Agency relationship/contribution, if approved.
- Source/demo links.
- What the project does not yet provide.
- Case-study outcome only with a dated evidence source.

## 4. Case-study classification

- **Full case study:** context, challenge, scope, implementation, role and evidence are approved.
- **Project story:** enough factual project information for a useful overview, but not a client delivery or outcome case study.
- **Product/tool showcase:** public product interface and actual feature behavior, with honest availability.
- **Development preview:** clearly marked in-development product and known constraints.
- **Illustrative concept:** an idea/mockup, visibly labelled and never represented as a live product.

## 5. Owner inputs required

- Approved desktop/mobile screenshots for each project.
- Permission for any project logo, product name or third-party branding.
- Which project can be demonstrated live and under what test account/data.
- Approved description of SDC's actual contribution to each project.
- Whether any project is client work, an owned tool, open-source tool or internal experiment.
- Any genuine testimonials, with exact publication permission.
- Measured outcomes and source records, if any.
- Preferred demo videos and allowed editing/cropping.
- Projects to omit from public portfolio.

## 6. Acceptance criteria

- [ ] All public project statuses are rechecked.
- [ ] All claims have a source and reviewer.
- [ ] Agency contribution is approved or omitted.
- [ ] Every public asset has a complete permission and redaction record.
- [ ] Authentic screenshots are separated from illustrative artwork.
- [ ] Every preview has a mobile presentation or a justified no-mobile state.
- [ ] No confidential customer data, credentials or private URLs are exposed.
- [ ] No fabricated outcomes, client identities or testimonials appear.


## 7. Repository-source recheck — 8 December 2026

The initial source-only recheck is recorded in `docs/REDESIGN_PHASE_2_SOURCE_RECHECK.md`. It captures each of the five project repository URLs, latest observed commit/date, README blob SHA, repository access level, documented features/status boundaries, screenshot inventory and licence observations.

### Updated source evidence matrix

| Project | Latest README evidence | Available visual material observed | Current limitation |
|---|---|---|---|
| STRIDETO | README describes a Pakistan career-intelligence platform; React/Vite/Tailwind/React Router, Node/Express and MongoDB/Mongoose; README names `strideto.com` | 25 PNG files listed under `docs/screenshots/responsive/`, including desktop, tablet and mobile captures | Live app not rechecked. MIT source licence reserves project trademarks/logos/branding to project owners unless separately authorized. SDC contribution and screenshot publication permission remain unverified. |
| RegexLab | README describes Classic Lab, Animated Replay and Regex Arcade; a GitHub Pages app is named | Seven PNG captures listed under `docs/screenshots/` | Live app not rechecked. MIT source licence checked, but image/mascot/third-party asset rights and SDC publication permission remain unverified. |
| JotJSON | README describes local-first, zero-backend/zero-telemetry JSON Playground plus Learn & Play; GitHub Pages app is named | Six PNG captures listed under `docs/screenshots/` | Live app not rechecked. MIT source licence checked, but image/mascot/third-party asset rights and SDC publication permission remain unverified. |
| SiteIntel Pulse | README documents owner and expert report experiences and a native Node.js/SQLite application | Inspected `public/` listing contains only `.gitkeep`; complete documentation asset inventory pending | README uses “Public Live” headline wording but explicitly identifies GitHub Pages as a static showcase; full scanner needs Node.js hosting. Keep SDC catalogue status In development until owner and live host resolve this. |
| Free AI Mixer | README documents scene lifecycle, max two concurrent jobs, Replicate-first/Gemini fallback and required API base/path configuration | Full docs asset inventory not yet performed; repository root contains `docs/` and `src/`, no root `public/` directory observed | No hosted public generation endpoint verified; do not imply a working public generator without configured and tested API services. |

### Licence and branding note

The source `LICENSE` files for STRIDETO, RegexLab and JotJSON were inspected and contain MIT terms. The STRIDETO licence additionally states that project trademarks, logos and branding remain with project owners unless otherwise stated. Software licence text is not a substitute for asset-specific screenshot, logo, font, mascot or third-party-content permission. SiteIntel Pulse and Free AI Mixer licence files remain to be checked.

### R2 source-review acceptance

- [x] Public repository metadata/default branches and latest observed commits recorded for five candidate projects.
- [x] Five current README files reviewed.
- [x] STRIDETO, RegexLab and JotJSON source LICENSE files inspected.
- [x] Screenshot folder entries enumerated for STRIDETO, RegexLab and JotJSON.
- [x] SiteIntel Pages/static showcase vs Node scanner boundary recorded.
- [x] Free AI Mixer provider/API configuration dependency recorded.
- [ ] Live URLs and actual product workflows tested.
- [ ] SiteIntel owner resolves public/live wording against current deployment status.
- [ ] Free AI Mixer API configured and demo tested in an approved safe environment.
- [x] SiteIntel and Free AI Mixer root `LICENSE`, `LICENSE.md` and `NOTICE.md` paths checked; all returned 404.
- [ ] Review any licence/notice references elsewhere in SiteIntel and Free AI Mixer, including third-party dependencies and visual assets.
- [ ] SDC relationship/contribution approved for each public project.
- [ ] Exact screenshots/videos/logos approved for SDC publication and sensitive-data reviewed.

Do not mark R2 complete based only on repository-source review. The acceptance checks above remain open where live behavior or owner permission is required.
