# SDC Portfolio Redesign — Phase 1 Maintenance Audit

**Program:** SDC Portfolio Redesign Roadmap v1.1  
**Audit status:** INITIAL REPOSITORY REVIEW COMPLETE; LIVE SITE / VISUAL / RUNTIME VALIDATION PENDING  
**Review date:** 8 December 2026  
**Branch:** `docs/redesign-phase-1-maintenance-audit`  
**Target baseline:** `main`  
**Production changes:** None

## 1. Purpose and phase boundary

This is a new redesign-maintenance audit. It is distinct from the historical platform Phase 1 documented in `docs/PHASE_1_EXECUTION_PLAN.md`, which is already recorded as repository implementation complete. Do not rename, overwrite or reinterpret the historic platform phases.

The present task is to inspect the current SDC website repository, document its architecture and risks, and prepare a fact-based maintenance baseline before visual redesign and implementation.

This branch is documentation-only. No application code, assets, dependencies, hosting configuration, secrets, deployment settings or production routes have been changed.

## 2. Repository connection and baseline

| Item | Verified result |
|---|---|
| Repository | `hamza131zara/agency` |
| Visibility | Public |
| Default branch | `main` |
| Repository permission | Admin / maintain / push / pull available to connected GitHub identity |
| Primary language reported by GitHub | HTML |
| Repository size | 1,054 KB at review |
| Latest commit returned by connector | `63bbeb08fcc871792b5e2794a6a5149ae5720b18` |
| Latest commit date | 8 November 2026 |
| Latest commit message | Clarify Netlify inquiry form acceptance on homepage |
| Repository updated/pushed | 8 November 2026 |
| Production state | Not changed by this audit |

The latest commit is not proof of the currently deployed production revision. The deployment mapping and deployed commit must be independently verified.

## 3. Architecture confirmed from repository documentation and files

The repository README describes the public website as a multi-page platform, not a single-page landing page.

- Public page layer: semantic HTML.
- Styling: CSS.
- Browser interactions: JavaScript.
- Inquiry endpoint: PHP for PHP-enabled hosting.
- Optional SDC AI Assistant: Netlify Function.
- Static Netlify build: `npm run build:netlify`, output directory `dist`.
- Local preview: `npm run preview`, served at `http://127.0.0.1:8000/`.
- Language: English only.
- Current framework migration is not justified by the documented feature requirements; retain the lightweight architecture unless the audit demonstrates a specific need.

### 3.1 Repository scripts documented in package.json

- `preview`
- `test:preview`
- `test:e2e`
- `test:a11y`
- `test:responsive`
- `automation:build`
- `automation:migrate`
- `automation:api`
- `automation:worker`
- `test:automation`
- `automation:demo`
- `automation:operator-hash`
- `build:netlify`
- `test:netlify-build`
- `test:chatbot`
- `test:chatbot:browser`

The presence of scripts does not prove they have been executed during this redesign audit. CI evidence must be checked against the relevant commit before making a current pass/fail claim.

## 4. Route and page architecture

The README records 30 validated HTML routes:
- 14 root-level HTML pages.
- Six service detail pages.
- Five portfolio project-note pages.
- Five product detail pages.

The README records 26 indexable sitemap URLs. Legal draft pages and the 404 page are excluded from indexing; they remain subject to owner/legal approval. Confirm exact current route names and generated sitemap contents in the route inventory work package before modifying navigation.

The page hierarchy is already structured across:
- Agency: Home, About, Approach, Team.
- Services: Services index and six service-detail pages.
- Portfolio: Work index and five project-detail notes.
- Products: Products index and five product-detail pages.
- Automation: Automation catalogue and related runtime/workflow modules.
- Lead intake: Contact, Service Finder, Project Brief Builder.
- Legal/support: Privacy, Terms, Disclaimer and 404.

The website should remain a connected multi-page platform. Do not collapse it into one long homepage.

## 5. Existing feature inventory — initial, repository-backed

| Feature / module | Existing documented implementation | Audit follow-up |
|---|---|---|
| Shared header/footer | Shared navigation across site pages | Verify consistency and keyboard/mobile behavior on every route |
| Six service divisions | Six dedicated service pages and service discovery | Inspect service content parity and icon semantics |
| 3D service atlas | CSS-based 3D constellation; nodes are normal HTML links | Visual review at phone/tablet/desktop sizes |
| Work catalogue | Five public project records, search/category/status filtering | Test filters, reset, empty states and preview affordances |
| Project detail pages | Five project-note pages with evidence boundaries | Review consistency; distinguish notes from complete case studies |
| Portfolio evidence | `PORTFOLIO_PROJECTS.json`, content register and visual governance | Reconcile data and publication approvals |
| Products | Catalogue and five product detail routes | Verify status, category, links and release governance |
| Automation | Automation catalogue and separate runtime documentation | Keep sandbox/production boundaries explicit |
| Service Finder | Existing service discovery experience | Inspect decision flow, result usefulness and mobile usability |
| Project Brief Builder | Browser-local draft with copy/export/print and contact handoff | Test all steps and preserve local-first privacy behavior |
| Contact | PHP inquiry endpoint and Netlify static form build handling | Verify each hosting-specific flow separately |
| AI Assistant | Sitewide widget and Netlify Function; latest merged provider change uses Groq | Verify public behavior only with safe, non-secret test; do not inspect secrets |
| SEO | Metadata, canonical/sitemap/robots templates | Verify generated and deployed artifacts |
| Security headers | `_headers`, `.htaccess`, Netlify configuration | Inspect effective headers in each target environment |
| QA | Python/Node/PHP/Playwright/axe checks and GitHub Actions | Retrieve current workflow status and exact tested commit |

This is a starting inventory based on source documentation, package scripts, repository paths and recent merged PR descriptions. It is not a substitute for full runtime and route-by-route manual verification.

## 6. Project showcase inventory and evidence constraints

The repository evidence register and normalized portfolio inventory document six owner-associated projects, five of which are public in the Work catalogue. Auto-Trading-Agent is retained internally but excluded from public promotion.

| Project | Recorded status | Showcase boundary |
|---|---|---|
| STRIDETO | Live per owner statement; recheck | No unverified agency contribution, client claim, stack or quantified outcome |
| RegexLab | Live public tool | No unsupported usage/performance metrics |
| JotJSON | Live public tool | Local-first browser behavior; do not imply server upload |
| SiteIntel Pulse | In development | GitHub Pages is a static showcase, not the full scanner |
| Free AI Mixer | In development | No hosted public demo confirmed; provider configuration required |
| Auto-Trading-Agent | Excluded from public catalogue | Not ready to buy/install; live trading not authorized |

The current visual governance record states that no authentic screenshot, logo, testimonial or outcome asset is approved for these projects at its 5 November 2026 review. This must be rechecked with the owner before any actual project captures are added.

### Required project preview model for redesign

Each future project record should support:
- Verified project title, identifier, category and lifecycle status.
- Project type and owner/relationship.
- Clear challenge and purpose.
- Verified scope and actual agency contribution, if approved.
- Verified technology stack.
- Approved desktop and mobile screenshots.
- Approved short video/walkthrough where available.
- Public live demo link, if genuinely functional.
- Source repository link where approved.
- Quick-preview content and full case-study route.
- Source, permission scope, redaction review, approver and review date for every visual.
- Last-verified date and limitations.

The preview system must clearly label concepts/illustrations. Do not fabricate product UIs, user metrics, testimonials, client outcomes or agency attribution.

## 7. Design decisions to preserve

These decisions were approved during the design discussion and are requirements for the later design-system phase:

- Visual direction: hybrid immersive digital studio.
- Hero: large 3D composition.
- Theme: alternating dark and light sections.
- Brand: evolve the existing SDC identity, not an unapproved rebrand.
- Audience: business customers and technical founders/teams.
- Motion: balanced, smooth, slow and purposeful.
- Typography: Arial Bold for headings/subheadings; complementary readable sans-serif proposed for body/buttons. Inter is proposed, not yet final.
- Typography spacing value “195”: unresolved; confirm whether this means letter spacing, line height or another property.
- Icons: section/action-specific semantic icons; generic arrows only when they genuinely indicate direction/navigation.
- Responsive: mobile-first across phone, tablet and desktop.
- Portfolio: visual gallery and detailed evidence-led case studies.
- Interactions: animated navigation, meaningful hover/focus states, section reveals, touch-friendly previews and accessible modal behavior.
- Motion/accessibility: reduced-motion mode, keyboard access and no hover-only essential content.
- 3D/performance: progressive enhancement and useful static fallback; do not migrate framework solely to enable effects.

The existing `docs/VISUAL_DESIGN_3D_STANDARD.md` has valuable constraints around accessible 3D, performance, static fallbacks and technology choices. The approved new direction must be reconciled with the existing token set; do not silently replace the existing palette or fonts before design approval.

## 8. Initial findings and risks

### F1 — Existing documentation is extensive
The repository already contains phase execution plans, acceptance records, a master roadmap, design standards, project evidence and release governance. New redesign documents must be clearly named and must not overwrite historical platform Phase 1–6 documentation.

### F2 — Existing portfolio system is already implemented
Phase 4 is recorded as complete at repository/automated-QA level. This redesign is an enhancement/review of the existing catalogue and case-study system, not a first-time portfolio build. Preserve filter behavior, route structure and evidence validators unless a justified change is approved.

### F3 — Authentic visual evidence is a blocking dependency for realistic previews
The portfolio evidence records say authentic project screenshots/brand assets were not approved at the last documented review. Obtain owner-approved captures and permissions before presenting any screen as a real product.

### F4 — Static vs runtime environments differ
The site supports a static Netlify build, PHP inquiry handling for PHP-enabled hosting and a Netlify Function for the AI Assistant. Test these boundaries separately. A local static preview is not a valid mail-delivery or production AI test.

### F5 — Project lifecycle and contribution boundaries matter
Some projects are live public tools; some are in development; Auto-Trading-Agent is excluded. Agency delivery attribution is not independently verified. Preserve these distinctions in previews and copy.

### F6 — Existing accessibility/performance safeguards must not regress
The repository documents responsive coverage at 320/390/768/1440px, Playwright, axe and reduced-motion behavior. These checks should be treated as baseline regression protections, not merely optional final QA.

### F7 — Current production deployment mapping is unverified in this review
GitHub repository metadata and the presence of Netlify configuration do not prove which exact commit is serving the live domain. Verify deployment provider, site ID (without exposing secrets), branch mapping, deploy status, deployed SHA, redirects, domain and DNS/SSL status through authorized owner-visible configuration and public checks.

### F8 — Historical repository roadmap has separate phase numbers
The old Phase 1–6 are platform foundation/visual identity/services/portfolio/products/automation work. New redesign maintenance phases need a distinct prefix such as **R1** or **Redesign Phase 1**.

## 9. Phase 1 audit work packages

### R1.1 — Repository structure and code ownership
- [x] Confirm repository identity, visibility and default branch.
- [x] Confirm connected GitHub permission level.
- [ ] Record complete main-branch tree and group paths by purpose.
- [ ] Inspect shared CSS architecture and tokens.
- [ ] Inspect global JavaScript entry points and page-specific scripts.
- [ ] Inspect PHP endpoint, Netlify Function and build scripts.
- [ ] Map automated test files to user-facing feature coverage.
- [ ] Record duplicate/unused files only after reference analysis.

### R1.2 — Route/navigation and content inventory
- [x] Read the README route/platform summary.
- [ ] Extract exact route list from current repository.
- [ ] Map primary, secondary and footer navigation destinations.
- [ ] Verify internal links and page canonical/metadata.
- [ ] Identify broken/duplicate/anchor-only destinations.
- [ ] Map each page to an owner, purpose, CTA and evidence requirements.

### R1.3 — Feature and interaction inventory
- [x] Capture documented existing feature modules.
- [ ] Inspect current implementations and test coverage.
- [ ] Document input/output, loading/empty/error/success states.
- [ ] Identify mouse/keyboard/touch behavior.
- [ ] Note what must remain unchanged through redesign.
- [ ] Identify candidate interactions for visual enhancement.

### R1.4 — Portfolio/project evidence readiness
- [x] Read the portfolio content and visual governance registers.
- [x] Record six project candidates and public visibility boundaries.
- [ ] Recheck source repositories and current release state.
- [ ] Ask owner for real product screenshots/demo access and use permission.
- [ ] Record mobile/desktop screenshot availability for each project.
- [ ] Identify which projects can support a true case study vs project note.

### R1.5 — Environment, CI and deployment audit
- [x] Read package scripts and Netlify build configuration.
- [ ] Inspect GitHub Actions workflow definitions and latest successful run.
- [ ] Inspect exact main-head check status.
- [ ] Verify preview server and build locally where runtime is available.
- [ ] Verify production deployment mapping/deployed SHA with owner-visible evidence.
- [ ] Review public security headers, robots, sitemap, redirects, canonical behavior and SSL.
- [ ] Separate local, Netlify preview, static production and PHP hosting checks.

### R1.6 — Accessibility, performance and security review
- [ ] Capture current desktop/mobile visual baseline for every route group.
- [ ] Inspect CLS/LCP/INP and page weight using repeatable conditions.
- [ ] Check reduced-motion and focus behavior.
- [ ] Review modal/menu focus handling and touch targets.
- [ ] Review external scripts, API origins, CSP and security headers.
- [ ] Record evidence and severity without making unverified claims.

## 10. Initial acceptance status

| Work package | Status | Evidence |
|---|---|---|
| R1.1 Repository structure | In progress | Repo metadata and README/package files reviewed |
| R1.2 Routes/navigation | In progress | README summary reviewed; exact extraction pending |
| R1.3 Features/interactions | In progress | Feature register started; source-level inspection pending |
| R1.4 Project evidence | Partial | Existing content and visual governance registers reviewed |
| R1.5 CI/deployment | Partial | Build configuration reviewed; current workflow/deployed commit pending |
| R1.6 Accessibility/performance/security | Pending | Existing standards/test claims recorded; fresh audit pending |

**Phase 1 is not yet complete.** It may only be accepted after every R1 work package has evidence, findings have severity and owners, and the owner approves the maintenance report.

## 11. Explicit no-change record

During this initial review:
- No source code was edited.
- No assets were added, deleted or replaced.
- No dependencies were installed or changed.
- No configuration or secrets were accessed.
- No branches other than this documentation branch were modified.
- No production/staging deployment was triggered.
- No domain, DNS, Netlify settings or hosting configuration was changed.

## 12. Next actions

1. Complete the repository tree and source-level route/component mapping.
2. Inspect navigation, common styles, shared JavaScript and key feature implementations.
3. Review the CI workflow files and exact current status for `main`.
4. Perform route-by-route local/browser visual and responsive inspection where the available browser/runtime allows.
5. Verify the public production deployment and its commit separately.
6. Complete the project visual asset/permission intake with the owner.
7. Publish the final R1 maintenance report and obtain owner acceptance before design-system implementation.

## 13. Evidence and change log

- Repository: https://github.com/hamza131zara/agency
- Default branch at review: `main`
- Review commit: `63bbeb08fcc871792b5e2794a6a5149ae5720b18`
- Supporting docs: `README.md`, `docs/PLATFORM_MASTER_PLAN.md`, `docs/PHASE_1_EXECUTION_PLAN.md`, `docs/PHASE_4_EXECUTION_PLAN.md`, `docs/PHASE_4_QA_ACCEPTANCE.md`, `docs/PORTFOLIO_CONTENT_EVIDENCE.md`, `docs/PORTFOLIO_EVIDENCE_VISUAL_GOVERNANCE.md`, `docs/PORTFOLIO_PROJECTS.json`, `docs/VISUAL_DESIGN_3D_STANDARD.md`, `package.json`, `netlify.toml`.

This record must be amended with exact tree paths, test run IDs, visual evidence references, runtime findings and final owner decisions as R1.1–R1.6 are completed.


## 14. Source-level audit findings — verified against main

### 14.1 Exact current public HTML route inventory

The current main-branch directory listing confirms the 30-route breakdown below.

| Group | Routes |
|---|---|
| Root pages (14) | `index.html`, `services.html`, `work.html`, `products.html`, `automation.html`, `about.html`, `approach.html`, `team.html`, `contact.html`, `brief-builder.html`, `privacy.html`, `terms.html`, `disclaimer.html`, `404.html` |
| Service detail (6) | `services/software-engineering.html`, `services/ai-automation.html`, `services/blockchain-web3.html`, `services/creative-design.html`, `services/digital-growth.html`, `services/ecommerce-operations.html` |
| Work/project notes (5) | `work/strideto.html`, `work/regexlab.html`, `work/jotjson.html`, `work/siteintel-pulse.html`, `work/free-ai-mixer.html` |
| Product detail (5) | `products/strideto.html`, `products/regexlab.html`, `products/jotjson.html`, `products/siteintel-pulse.html`, `products/free-ai-mixer.html` |

Total: 30 HTML routes. README reports 26 indexable sitemap URLs. The four non-indexable pages are Privacy, Terms, Disclaimer and 404; verify generated sitemap and deployed canonical behavior again in R1.5/R1.6.

### 14.2 Key source files and their roles

| Path | Source-level observation |
|---|---|
| `assets/css/styles.css` | Shared stylesheet; 131,431 bytes in GitHub tree metadata. Includes global layout, typography, service atlas, project/product/automation components, responsive breakpoints and reduced-motion rules. |
| `assets/js/main.js` | Shared browser behavior; 36,534 bytes in tree metadata. Initializes mobile navigation, inquiry form/local-copy behavior, Service Finder, Work and Product filters, Automation explorer and Project Brief Builder. |
| `assets/js/sdc-chatbot.js` | Separate sitewide customer assistant browser widget. |
| `netlify/functions/sdc-chat.mjs` | Server-side SDC Assistant handler; reads provider configuration from environment and applies request validation/rate limiting. Secrets were not inspected. |
| `netlify/functions/knowledge.mjs` | Curated company knowledge source for the assistant. |
| `contact.php` | PHP-hosted inquiry endpoint; source includes same-origin POST check, CSRF validation, honeypot, field validation, bounded request size, session-based rate limiting and safe unconfigured-mail response. |
| `scripts/build-netlify.mjs` | Static Netlify artifact builder. |
| `scripts/preview-server.mjs` | Local Node preview server. |
| `scripts/validate_site.py` | HTML/page metadata/local-link/required-file validation. |
| `scripts/validate_portfolio_evidence.py` | Portfolio claim/visual evidence and approval guard. |
| `scripts/validate_portfolio_acceptance.py` | Work catalogue and project-page structure guard. |
| `scripts/validate_discoverability.py` | SEO/discoverability validation. |
| `scripts/validate_launch_readiness.py` | Report-only launch blockers and strict preflight controls. |
| `tests/e2e/site.spec.cjs` | 30-route route/content smoke tests and customer journey checks. |
| `tests/e2e/responsive.spec.cjs` | Responsive overflow and screenshot suite; its declared route list currently contains 25 routes. |
| `tests/e2e/accessibility.spec.cjs` | Axe WCAG scan; its declared route list currently contains 25 routes. |
| `.github/workflows/quality.yml` | CI workflow with validate, browser/accessibility and automation sandbox jobs. |

### 14.3 Current visual-system baseline

Source inspection confirms the current implementation is not yet the newly approved redesign system.

- CSS root palette: paper `#FCFAF6`, ink `#171B22`, gold `#FBBC04`, brown `#B3261E`, blue `#4285F4`, plus neutral and status colors.
- Current CSS font variables: Manrope/Arial fallback for sans-serif and DM Mono for monospace. Homepage also loads Manrope and DM Mono from Google Fonts.
- The approved redesign changes heading typography to Arial Bold and proposes a separate readable body/button font; that is a future design decision and must be implemented only after R3/R6 approval.
- Existing motion includes smooth page scrolling, transitions, reveal styling/IntersectionObserver behavior and explicit `prefers-reduced-motion` CSS.
- Existing service ecosystem visual is a CSS 3D service atlas with six real service links, not a WebGL scene.
- Homepage service-card symbols currently include text glyphs such as `⌘`, `✳`, `◈`, `◒`, `◎` and a directional arrow. Hero/action links also use arrow glyphs. The new semantic icon system is not yet implemented.
- The Work catalogue currently presents five project cards using CSS illustrative artwork and explicitly tells visitors that the visuals are illustrative compositions, not production screenshots.
- The current Work page offers project notes and external demo/source links. No project quick-preview dialog/modal was found in the inspected shared JS/CSS entry points.
- A reusable case-study/evidence system already exists from historical Phase 4; the redesign should enhance its visitor presentation and retain its evidence validators rather than build a duplicate content model.

### 14.4 Feature and behavior findings

- Main browser JavaScript listens for click, keydown, submit, change, input and reset events.
- Inspected shared JS includes navigation, contact/local inquiry copy, service finder recommendation, portfolio search/category/status filters, product search/category/status filters, automation filters, and brief builder actions (copy, download, JSON export, print and handoff).
- Shared JS uses IntersectionObserver and sessionStorage; the inspected file does not use localStorage.
- The contact route has two hosting contexts: PHP endpoint for PHP-enabled hosting and Netlify static-form handling in the generated static build. `contact.php` is not a generic dead file; it is a PHP-hosting path and is not executable as PHP on static Netlify hosting.
- The project brief builder is documented as browser-local. Do not convert drafts into remote storage or add new data collection without a separately approved privacy/security design.
- The Groq assistant configuration is server-side. Do not expose, fetch or record secret values during the audit.

### 14.5 Test coverage inconsistency — action required

The README says responsive checks and axe scans cover the full 30-page route set. Direct source inspection found:
- `tests/e2e/site.spec.cjs` enumerates 30 routes, including all five `products/*.html` detail pages.
- `tests/e2e/responsive.spec.cjs` enumerates 25 routes and does not include the five product detail routes.
- `tests/e2e/accessibility.spec.cjs` also enumerates 25 routes and does not include the five product detail routes.

This is a documentation/test-coverage discrepancy. It is not evidence that product pages currently fail. Add the five product-detail routes to responsive and accessibility coverage during the QA implementation phase, or correct the documented coverage only if a separate verified test already covers them. Do not silently claim full 30-page responsive/axe coverage until reconciled.

### 14.6 Current CI evidence

For main commit `63bbeb08fcc871792b5e2794a6a5149ae5720b18`, GitHub returned workflow run [#473 / #42479963155](https://github.com/hamza131zara/agency/actions/runs/42479963155), event `push`, completed with conclusion `success` on 8 November 2026.

All three jobs passed:
- `validate`
- `automation-sandbox`
- `browser-and-accessibility`

The run executed HTML/link validation, portfolio evidence and structure validators, product release governance, launch readiness/discoverability checks, JS/PHP syntax, chatbot endpoint tests, preview-server tests, Netlify build tests, contact endpoint smoke tests, Playwright browser/responsive/WCAG checks and PostgreSQL automation integration.

This is the latest retrieved main-head run for the commit reviewed. It is dated 8 November 2026, so it is historical baseline evidence, not a fresh December 2026 rerun. No local tests or fresh browser captures were run in this session.

### 14.7 Findings register

| ID | Priority | Finding | Recommended disposition |
|---|---|---|---|
| R1-F01 | P1 | Authentic project screenshot approval is absent in the last visual evidence register; current Work art is illustrative. | Owner asset intake; use only approved authentic images or clear illustrative labels. |
| R1-F02 | P1 | Project quick-preview modal/interactive project detail preview is not present in inspected shared JS/CSS. | Design and specify in R5/R7-R8; implement with accessible dialog behavior. |
| R1-F03 | P2 | Current service icons/CTA indicators use mixed text glyphs and generic arrows. | Build consistent semantic icon set in R3/R7; keep arrows only for direction. |
| R1-F04 | P2 | README's full 30-route responsive/axe coverage statement conflicts with 25-route lists in responsive and accessibility specs. | Add five product-detail routes to both suites and update acceptance evidence. |
| R1-F05 | P2 | Current typography is Manrope + DM Mono, not the newly approved Arial Bold heading direction. | Record as planned design-system transition; do not change before design approval. |
| R1-F06 | P2 | Current theme tokens are a warm light/paper palette with gold/brown/blue accents; hybrid immersive dark/light is a new design target. | Design token migration and contrast review in R3. |
| R1-F07 | P2 | Five public project notes exist, but the evidence register distinguishes project notes from full client case studies. | Use truthful page labels and only expand into full case studies where evidence supports them. |
| R1-F08 | P2 | Current project quick views and responsive touch affordances need explicit design because hover must not be required on mobile. | Include desktop hover, keyboard focus and visible mobile actions in the project-preview spec. |
| R1-F09 | P1 | Actual production deployment provider/site mapping/deployed commit was not established through repository metadata or available public page inspection. | Verify via owner-visible Netlify/hosting configuration and public production response in R1.5/R1.6. |

## 15. Updated R1 acceptance status

| Work package | Current status | Evidence |
|---|---|---|
| R1.1 Repository structure/source map | Substantially complete | Root, assets, services, work, products, tests, scripts, Netlify and workflow paths inspected; full automation-runtime internals not audited |
| R1.2 Route/navigation inventory | Partial | 30 routes extracted; primary header reviewed; complete route/link crawl still pending |
| R1.3 Feature/interaction inventory | Substantially complete | Shared JS entry points and key pages inspected; full interactive browser validation pending |
| R1.4 Project evidence readiness | Partial | Registers and project records reviewed; live project recheck and owner asset permissions pending |
| R1.5 CI/deployment audit | Partial | Workflow and latest main-head run #473 reviewed; production mapping/deployed SHA pending |
| R1.6 Accessibility/performance/security | Pending | Historical tests and source safeguards reviewed; fresh visual, metric and manual review pending |

**R1 is still in progress and is not accepted.** The next required work is a complete current route/link crawl, fresh browser/visual checks, deployment mapping verification and owner project-asset evidence intake.


## 16. Pull request and automatic preview status

A draft documentation PR was opened for owner review:
- PR #58: https://github.com/hamza131zara/agency/pull/58
- Head branch: `docs/redesign-phase-1-maintenance-audit`
- Head SHA: `60bfdb68004974d0cf37df1eb3537d61769114a5`
- Base: `main` at `63bbeb08fcc871792b5e2794a6a5149ae5720b18`
- Changed files: 11; additions: 1,482; deletions: 0.
- At the time this section was first written, PR #58 was draft/open/unmerged; it was later marked ready and squash-merged. See section 17.

Opening the PR automatically triggered connected checks:
- GitHub Actions `validate`: passed.
- `automation-sandbox`: in progress at last check.
- `browser-and-accessibility`: in progress at last check.
- Netlify deploy preview checks (redirect rules, header rules, pages changed): in progress at last check.

The Netlify event is a **PR Deploy Preview**, not a production deployment. It was triggered automatically by the repository integration; no production deployment, domain change or manual staging promotion was requested or performed. The preview status must be checked before review. A preview result does not alter the production branch unless separately merged/deployed.

No source-code, asset or application behavior change is included in this PR.


### Latest PR validation state — 8 December 2026

The PR head moved to `3a8ee3f37051b2d5408fe0d39d5b04a9858e573d` after the final documentation updates. GitHub Actions run [#48081651850](https://github.com/hamza131zara/agency/actions/runs/48081651850) is associated with that exact head.

At the latest status check:
- `validate`: completed successfully.
- `automation-sandbox`: in progress.
- `browser-and-accessibility`: in progress.
- Netlify header and changed-page Deploy Preview checks: in progress.

No test failures had been reported in the two still-running jobs at that checkpoint. Do not record the overall run as passed until all jobs and required preview checks finish.


## 17. Post-approval R1 progress — 8 December 2026

### Documentation PR acceptance and merge

- Owner approved documentation review.
- PR #58 was marked ready and squash-merged to `main`.
- Merge commit: `61d6bab337c3e1398d82695fb1ce0917eca27404`.
- PR-head workflow run [#48081795186](https://github.com/hamza131zara/agency/actions/runs/48081795186) passed all three required jobs: `validate`, `browser-and-accessibility` and `automation-sandbox`.
- Netlify PR Deploy Preview: header rules passed; redirect and pages-changed checks completed neutral because the change was documentation-only.

### Route and navigation source review

All 30 current HTML routes were fetched from GitHub and their shared primary navigation was compared:
- Root routes and legal/404 routes use the expected root-relative navigation structure.
- Nested service pages use the same navigation destinations with `../` path prefixes and mark Services active.
- Work details mark Work active.
- Product details mark Products active.
- Approach and Team are grouped under the About navigation state.
- All inspected same-page hash links resolve to IDs within their respective page.
- The 30-route GitHub Actions `validate` job passed `scripts/validate_site.py`, which checks page metadata, local links and local fragments.

The source review did not execute every menu interaction in a live browser. Existing Playwright tests cover mobile menu opening, Escape close, focus restoration and navigation.

### SEO and release-governance source review

- Repository `sitemap.xml` contains 26 apex-host URLs, matching the 26 indexable route count documented in README.
- `robots.txt` points to `https://softwaredamagecontrol.com/sitemap.xml`.
- Privacy, Terms, Disclaimer and 404 remain excluded from the sitemap under their noindex policy.
- `_headers` and `.htaccess` contain the same base CSP and security-header policy for their respective hosting paths.
- `netlify.toml` identifies the static build command and `dist` publish directory; `.htaccess` documents the PHP-enabled alternative.
- `docs/LAUNCH_APPROVALS.json` still records `blocked-pending-owner-inputs`, with provider/plan confirmation, document root, PHP version, SSL, redirect, backup, approved commit, deployment approval, mail delivery, legal review and manual release approvals outstanding.

The public-domain and production deployment check is not closed. Direct access to the domain and DNS lookup were unavailable to this environment; a cached third-party snapshot is not accepted as current proof. The Netlify PR preview proves a preview integration exists, not that the canonical apex domain currently serves this exact commit or that production release is approved.

### QA route-coverage remediation

Finding R1-F04 is being remediated in a separate test-only branch:
`fix/redesign-r1-product-route-qa-coverage`.

The five product detail pages are being added to:
- `tests/e2e/responsive.spec.cjs`
- `tests/e2e/accessibility.spec.cjs`

This brings both route arrays into line with the documented 30-route platform. The fix has not yet been merged; its exact-head CI result must be recorded before closing R1-F04.

### Merge push CI checkpoint

The documentation merge triggered main-branch run [#48082752593](https://github.com/hamza131zara/agency/actions/runs/48082752593) for merge SHA `61d6bab337c3e1398d82695fb1ce0917eca27404`. At the latest inspection, `validate` and `automation-sandbox` had passed while `browser-and-accessibility` was still running. Do not record the entire push run as passed until the browser job completes.

### Updated R1 acceptance status

| Work package | Status | Evidence / remaining work |
|---|---|---|
| R1.1 Repository/source map | Substantially complete | Key site, contact, chatbot, test, build and governance paths reviewed; automation-runtime internals remain outside this pass |
| R1.2 Routes/navigation | Source review complete | All 30 routes and nav structures inspected; CI site validator passed |
| R1.3 Feature/interaction map | Source review substantially complete | Key shared JS features identified; fresh browser validation still required |
| R1.4 Portfolio evidence | Partial | Evidence rules reviewed; current project status and owner-approved real assets still pending |
| R1.5 CI/deployment | Partial | Main workflow and PR workflow reviewed; exact production commit/DNS/hosting mapping remains unverified |
| R1.6 Accessibility/performance/security | Partial | Automated tests exist; fresh screenshots, performance measurements, manual keyboard/screen-reader and effective deployed headers remain outstanding |

**R1 remains open.** Current progress is suitable to move into the evidence-intake preparation work, but not to declare the maintenance audit accepted or the website production-ready.


## 18. CI visual evidence inspection — 8 December 2026

The successful PR #58 browser job uploaded artifact `phase-one-browser-review` (artifact ID `16177556862`, 15.7 MB) in workflow run [#48081795186](https://github.com/hamza131zara/agency/actions/runs/48081795186). It contains 52 PNG captures plus the Playwright HTML report:
- 25 route full-page desktop captures at 1440px.
- 25 route full-page mobile captures at 390px.
- Home captures at 320px and 768px.

Representative Home, Work, Products and Contact captures were inspected at desktop and mobile widths. The current page layouts are coherent in those reviewed samples; this is a baseline inspection of the existing design, not acceptance of the proposed redesign.

### Additional visual/QA findings

| ID | Priority | Observation | Follow-up |
|---|---|---|---|
| R1-F10 | P2 | The fixed “Ask SDC” assistant bubble overlaps content in representative screenshots: it sits over the service-atlas area on mobile, over the Work filter section at mobile width, and over right-side controls/form content near the bottom of desktop captures. | Review fixed-widget safe areas, scroll position and viewport-aware placement; preserve keyboard access and never obscure form/filter controls. |
| R1-F11 | P2 | The axe test sets a single desktop viewport (1440×1000) before scanning each route. Mobile accessibility behavior is not separately axe-scanned. | Add a mobile viewport pass after triaging any baseline violations; preserve reasonable CI time. |
| R1-F12 | P2 | The axe test currently fails only on critical/serious-impact violations; moderate/minor findings are not enforced as failures by this test. | Capture and review lower-impact findings, then define a documented severity policy instead of silently ignoring them. |

The screenshot artifact does not cover every route at 320px/768px; those widths are used in the overflow check for the route list, while full-page screenshot captures at those widths are currently homepage-only. The accessibility scan is currently desktop-only.

No fresh local browser capture was created. The screenshots came from GitHub-hosted Playwright CI. No application code or visual asset was changed during this evidence review.

### Product route coverage correction

PR #59 is open to add the five product detail routes to both responsive and axe route lists. The arrays now each contain 30 routes on its current branch. Await PR-head CI before merging and marking R1-F04 resolved.

### R1.6 status refinement

- Automated desktop browser/accessibility CI has passed for the previous 25-route test set.
- Representative existing-page screenshots were inspected.
- The five missing product routes are covered by the open PR #59 remediation but have not yet passed CI.
- Mobile axe scans, lower-severity violation review, complete route-by-route screenshot review, performance metrics, manual keyboard/screen-reader validation and fixed assistant-widget overlap validation remain open.


### Final main-branch CI result for documentation merge

Main push run [#48082752593](https://github.com/hamza131zara/agency/actions/runs/48082752593) has now completed successfully on merge commit `61d6bab337c3e1398d82695fb1ce0917eca27404`. All three jobs passed:
- `validate`
- `browser-and-accessibility`
- `automation-sandbox`

This confirms the documentation merge did not break the existing main-branch validation/browser/automation suites. The run still used the pre-remediation responsive/axe route arrays; PR #59 carries the five-product-route coverage correction.


### Production deployment verification limitation

PR #58 was merged to `main` as a documentation-only commit. No production deployment was explicitly requested or manually promoted by this workflow. The Netlify app created PR Deploy Preview checks while the PR was open; GitHub's latest check-run record for the main merge commit showed the three GitHub Actions jobs, but did not provide a definitive Netlify production deployment record.

Because the live domain and Netlify dashboard could not be accessed directly from this session, the merge may still have been subject to an external automatic deploy-on-main-push rule. **Do not claim that production was untouched or that no automatic deployment ran until the owner checks Netlify's production deploy history.** The actual deployed production SHA/provider mapping remains unverified. The merged changes affect README/docs only; no site HTML, CSS, JavaScript, PHP, assets or Netlify build configuration changed.


## 19. Expanded product-route screenshot review and R1-F04 resolution — 8 December 2026

### R1-F04 — resolved

PR #59 merged the five product detail routes into both responsive and automated axe route arrays:
- PR #59: https://github.com/hamza131zara/agency/pull/59
- Merge commit: `d07e0c44b0ebb114e0603b2d841fb4a004003457`
- Exact-head workflow [#48085112858](https://github.com/hamza131zara/agency/actions/runs/48085112858): `validate`, `browser-and-accessibility` and `automation-sandbox` all passed.
- Both `tests/e2e/responsive.spec.cjs` and `tests/e2e/accessibility.spec.cjs` now enumerate 30 routes.

### Expanded browser evidence

The passing PR #59 browser job uploaded `phase-one-browser-review` artifact ID `16178103087` (18.5 MB) in run #48085112858. It contains 62 route screenshots and the Playwright HTML report:
- 30 route captures at 1440px desktop.
- 30 route captures at 390px mobile.
- Homepage captures at 320px and 768px.

All five product detail pages were inspected at desktop and mobile sizes:
- `products/strideto.html`
- `products/regexlab.html`
- `products/jotjson.html`
- `products/siteintel-pulse.html`
- `products/free-ai-mixer.html`

The pages displayed their project status and key commercial/demo boundaries consistently in the captures. The mobile captures rendered at 390px without visible page-level horizontal overflow; automated responsive checks also covered the route list at 320/390/768/1440px.

### Additional confirmed overlap

The fixed “Ask SDC” launcher is visible over page content in several 390px product-detail captures, including the intro/summary area of STRIDETO and SiteIntel Pulse. This confirms and extends R1-F10 beyond the earlier home/work/contact samples.

R1-F10 remains open: adjust the fixed widget's safe area or positioning so it does not cover page text, status content, filter controls or form fields. The change needs desktop and mobile checks, keyboard focus preservation and an accessible open/close path. No chatbot CSS or JavaScript was changed during this audit.

### Post-merge main CI

After PR #59 merged, main push run [#48085892819](https://github.com/hamza131zara/agency/actions/runs/48085892819) completed:
- `validate`: passed.
- `automation-sandbox`: passed.
- `browser-and-accessibility`: still running at last status check.

Do not state the post-merge main workflow is fully passed until the final browser job conclusion is available. The exact PR-head workflow #48085112858 already passed all three jobs.

### Revised R1 open items

R1-F04 is resolved. R1 remains open for:
- R1-F10: fixed assistant widget overlaps content in sampled desktop/mobile screenshots.
- R1-F11: axe scan uses desktop only; add/perform mobile accessibility scan.
- R1-F12: review moderate/minor axe findings and establish an explicit severity policy.
- Performance measurements and manual keyboard/screen-reader review.
- Current production host/deployed SHA, DNS/TLS/redirect and automatic deployment mapping.
- Owner-approved project contribution and asset publication records.


## 20. Final post-merge CI result — 8 December 2026

Main push run [#48085892819](https://github.com/hamza131zara/agency/actions/runs/48085892819) for merge commit `d07e0c44b0ebb114e0603b2d841fb4a004003457` has now completed successfully. All three jobs passed:
- `validate`
- `automation-sandbox`
- `browser-and-accessibility`

This confirms the 30-route responsive/axe test update passes both its exact PR-head workflow #48085112858 and the post-merge main workflow #48085892819.

R1 remains open for the non-test items listed in section 19: assistant-widget overlap, mobile axe coverage, lower-impact axe triage, manual keyboard/screen-reader review, performance measurements and production deployment mapping/approval.
