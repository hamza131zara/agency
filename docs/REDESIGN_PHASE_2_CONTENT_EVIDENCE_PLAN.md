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

## Owner-confirmed 12-project inventory and release-track decision — 9 December 2026

### Project ownership and intended release matrix

| Project | Repository | Owner relationship | Intended release track | Current status caveat |
|---|---|---|---|---|
| STRIDETO | [Repo](https://github.com/Hafiz-Hamza-Liaqat/Strideto) | SDC-owned | Public free; AdSense approval intended | Live workflows and hosting to recheck |
| RegexLab | [Repo](https://github.com/Hafiz-Hamza-Liaqat/RegexLab) | SDC-owned | Not yet selected | Verify current deployment and intended monetization |
| JotJSON | [Repo](https://github.com/Hafiz-Hamza-Liaqat/JotJSON) | SDC-owned | Not yet selected | Verify current deployment and intended monetization |
| SiteIntel Pulse | [Repo](https://github.com/Hafiz-Hamza-Liaqat/siteIntel-pulse) | SDC-owned | Public free; AdSense approval intended | Full scanner needs Node.js hosting; static showcase is not the scanner |
| Free AI Mixer | [Repo](https://github.com/hamza131zara/Free-AI-Mixer) | SDC-owned | Public free; AdSense approval intended | Safe public API configuration and cost controls unverified |
| RepoHealth | [Repo](https://github.com/Hafiz-Hamza-Liaqat/repo-health) | SDC-owned | Public free; AdSense approval intended | README declares GitHub Pages deployment; verify current production workflow |
| Prompt Pilot | [Repo](https://github.com/Hafiz-Hamza-Liaqat/Prompt-Pilot) | SDC-owned | Public free; AdSense approval intended | Verify live deployment, AI-provider setup, quotas and cost controls |
| Trade Intelligence Platform | [Repo](https://github.com/Hafiz-Hamza-Liaqat/trade-intelligence-platform) | SDC-owned | Not yet selected | Verify documented product scope and release model |
| Decentralized Research Funding | [Repo](https://github.com/Hafiz-Hamza-Liaqat/Decentralized-Research-Funding) | SDC-owned | Not yet selected | Verify documented product scope and release model |
| API QuickTest | [Repo](https://github.com/Hafiz-Hamza-Liaqat/api-quicktest) | SDC-owned | Not yet selected | Verify documented product scope and release model |
| InterviewOS | [Repo](https://github.com/hamza131zara/interviewos) | SDC-owned; private | Private employer service | Interview voice is a proof of concept; assessment/reporting, billing and operational safeguards remain incomplete |
| Auto-Trading-Agent | [Repo](https://github.com/hamza131zara/Auto-Trading-Agent) | SDC-owned; private | Paid licence-based sales | Release, licence, legal/payment and safety gates remain; no return guarantees |

### Confirmed business intent

Five products are selected for the free-public/AdSense-intended track: Prompt Pilot, RepoHealth, SiteIntel Pulse, Free AI Mixer and STRIDETO. AdSense approval is a future objective and must be tracked as Pending until explicitly granted. Advertising revenue is not to be forecast as guaranteed.

InterviewOS is a private employer-focused AI interview service: companies connect career websites or vacancy/job-post workflows; candidates then undertake a job-specific AI-led interview. The final architecture, pricing and release readiness still require product validation. Candidate notice/consent, job-relevant rubrics, evidence-linked reporting, human oversight, tenant isolation, privacy/retention, accessibility and provider-cost controls are required.

Auto-Trading-Agent is private and is intended to be sold with a licence. Create a versioned sales documentation package covering product overview, verified scope, strategy research notes, setup/deployment, customer responsibilities, security/risk disclosure, licence/support/update terms and change history. Strategy documents must explain hypotheses and limitations and must not promise profitability.

### Public status language

Use explicit labels: **Public Free**, **Private / Licensed**, **In Development**, **Research / Internal**, and **Release status unverified**. Ownership is a distinct field. Do not call a project live, deployed, approved for AdSense, revenue-generating or ready for sale without current evidence.

## 10. Portfolio case studies and separate product destinations — owner direction, 9 December 2026

The agency website is to be the showcase/case-study hub for SDC-owned projects. Each product operates independently on its own domain and hosting arrangement. A project case study may be published on the agency domain before the product is live; the external Visit action is added only after the product URL and public workflow are verified.

Use the full specification in `docs/REDESIGN_PORTFOLIO_CASE_STUDY_SPEC.md`. The specification defines:
- A consistent case-study schema with product purpose, problem, intended audience, actual capabilities, stack by layer, current status, constraints, images, evidence and external links.
- Real approved screenshots, diagrams and walkthroughs, including captions, alt text, rights-holder and redaction records.
- Technology claims supported by manifests, configuration, code or repository documentation and internally labelled as verified, documented or planned.
- Separate agency Work / Projects case studies and optional Products directory cards, with one canonical long-form case study per project.
- No public source links to private repositories and no external Visit link until exact-domain HTTPS checks and workflow smoke tests pass.
- A private deployment register for each independent product domain, hosting/runtime, providers, secrets, quota, spend ceilings, privacy, backup, monitoring, version and release approval.

The intended free-public/AdSense products remain Prompt Pilot, RepoHealth, SiteIntel Pulse, Free AI Mixer and STRIDETO. AdSense approval is not confirmed. Advertising decisions belong to the independent product sites, subject to each site's eligibility and approval.

The agency site's purpose is not to embed or host those applications. Its role is to explain the work and route interested visitors to each verified product destination or the appropriate sales/inquiry path.

## 11. Owner-reported product deployment and audience update — 9 December 2026

| Product | Current owner-reported state | URL | Agency portfolio decision |
|---|---|---|---|
| STRIDETO | Active and publicly live | https://strideto.com/ | Case study may identify the product as owner-reported public-live. Add the external Visit link after the URL and main public journey pass a recorded smoke test. |
| RepoHealth | Active; current use is internal to SDC | https://hafiz-hamza-liaqat.github.io/repo-health/ | Show as an internally active project if appropriate, but do not present it as publicly launched or add a public Visit CTA yet. |

RepoHealth's GitHub Pages URL may remain reachable by anyone even when the owner currently uses it internally. GitHub documents that Pages sites are public by default and private Pages visibility requires an eligible GitHub Enterprise Cloud organization configuration. Confirm the site visibility in repository Settings → Pages and ensure no internal/sensitive information is published. The internal-use label is not an access-control mechanism.

The web verifier could not fetch either destination during this update; do not classify that failure as downtime. The URLs and statuses above are owner-reported. Record the next browser/owner-session check with date, HTTP/HTTPS result, loaded page, tested workflow and deployed version.

## 12. First case-study content drafts — 9 December 2026

### STRIDETO

Draft: `docs/REDESIGN_CASE_STUDY_STRIDETO.md`

- Owner relationship: SDC-owned.
- Owner-reported status: active and public-live at `https://strideto.com/`.
- Source-backed content: opportunity discovery, student Career Intelligence, employer workflows, admin/CMS, React/Vite/Tailwind client, Node/Express API, MongoDB/Mongoose and JWT auth.
- Visual status: inspected screenshots in the source repository show previous EduRozgaar branding and/or loading/cropping issues. They are rejected as current public case-study images. Capture the current STRIDETO interface afresh.
- External product CTA: pending independently recorded HTTPS and key-workflow smoke test.

### RepoHealth

Draft: `docs/REDESIGN_CASE_STUDY_REPOHEALTH.md`

- Owner relationship: SDC-owned.
- Owner-reported status: active, currently internal SDC use only.
- Source-backed content: evidence-based public GitHub repository assessment, six scoring categories, three weighting perspectives, separate security/supply-chain diagnostics and JSON/Markdown/print exports.
- Visual status: three README-linked product screenshots were inspected and recorded as internal review references; check currentness and redaction before publication.
- External product CTA: not approved while the intended audience remains internal-only.
- Access boundary: GitHub Pages sites are public by default; internal use is not equivalent to technically restricted access. Review Pages visibility and published repository content.

These two drafts establish the initial page content and editorial status. They do not constitute a public release approval or create the agency website routes.

## 13. Independent deployment register and current URL evidence — 9 December 2026

Added `docs/REDESIGN_PRODUCT_DEPLOYMENT_REGISTER.md` as the internal source for each product's separate domain, hosting/runtime, audience, current version, source/CI history, privacy/usage controls and case-study link gate.

### STRIDETO
- Owner reports active and publicly live at `https://strideto.com/`.
- Repository's latest observed main commit is 17 September 2026 and CI run #147 succeeded on that date (verify and docker jobs). This is source-pipeline evidence, not a 9 December live-site test.
- Current Strideto branding exists in `client/public/branding/` including SVG logo variants and a 1200×630 OG/feature image with the tagline "Every Step Toward Success." This can serve as a branded cover candidate after approval, but it is not a product UI screenshot.
- Existing responsive screenshot captures still show old EduRozgaar pages; fresh current product captures remain required.

### RepoHealth
- Owner reports active internal SDC use at `https://hafiz-hamza-liaqat.github.io/repo-health/`.
- Main workflow run #6 (21 October 2026) passed the full quality job and a separate Deploy to GitHub Pages job.
- The repository is public; workflow publishes static `dist` to GitHub Pages; the README says scans are zero-auth and browser-side for public GitHub repositories.
- GitHub's documentation says Pages is public by default even when a repository is private/internal unless private site access is configured; private Pages access requires eligible GitHub Enterprise Cloud organization configuration. This means internal-only intent is not evidence of access restriction. Owner must decide whether anonymous public reachability is acceptable. No settings were changed.

The web verifier could not fetch either supplied URL in this update. That is a tool accessibility limitation, not evidence that either site is down. Record a browser/owner-session smoke test for each site before enabling the relevant agency CTA.
