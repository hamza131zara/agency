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
