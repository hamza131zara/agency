# SDC Portfolio Redesign — Master Roadmap v1.1

**Status:** Approved design direction; redesign program planning baseline  
**Owner:** SDC agency owner  
**Repository:** `hamza131zara/agency`  
**Program prefix:** R (Redesign); do not confuse with historical platform Phases 0–6  
**Date:** 8 December 2026  
**Production safety:** No production edits/deployment without explicit owner approval

## 1. Approved design brief

- Visual direction: Hybrid Immersive Digital Studio.
- Hero: Large, purposeful 3D composition.
- Theme: Hybrid dark/light, alternating based on content hierarchy.
- Brand: Evolve existing SDC identity.
- Audience: Business owners, startup founders, technical founders and engineering teams.
- Motion: Balanced, smooth and deliberate; no scroll hijacking or excessive movement.
- Typography: Arial Bold for headings/subheadings. Inter is the proposed body/button pairing pending final approval. The user-provided “font spacing 195” remains unresolved and must not be guessed.
- Iconography: meaningful section/action-specific symbols; arrows only when directional meaning is intended.
- Responsive: mobile-first phone/tablet/desktop.
- Portfolio: visual project gallery plus evidence-led detailed case studies.
- Interactions: animated navigation, service cards, preview panels, accessible popups, project quick-view and touch-friendly equivalents.
- 3D must be progressive enhancement with static content fallback, reduced-motion handling and mobile performance checks.

## 2. Product experience objectives

The site must help a first-time visitor:
1. Understand what SDC does within the first screen.
2. Identify a relevant service or solution.
3. See authentic examples of SDC-associated work and understand project status.
4. Inspect a project without being forced into an external page immediately.
5. Read a deeper case study when evidence supports one.
6. Understand how the engagement works.
7. Ask a question or prepare a project brief with minimal friction.
8. Trust that claims, credentials, client names and demonstrations are genuine.

The redesign should serve both non-technical decision-makers and technical buyers. Use plain-language summaries first and technical detail progressively.

## 3. Experience-wide design principles

- Clarity before decoration.
- Evidence before claims.
- Real product visuals before abstract stock imagery.
- Purposeful motion only.
- Consistent component behavior across the multi-page platform.
- Accessible HTML controls and content; do not put essential content only inside canvas/3D.
- Mobile interactions cannot depend on hover.
- Respect `prefers-reduced-motion`.
- Keep forms, project data and AI integrations bounded by existing privacy/security decisions.
- No framework rewrite without a documented benefit and owner approval.
- Preserve all existing public routes and working features unless an explicit approved migration plan says otherwise.

## 4. Proposed enhanced experiences

### 4.1 Homepage

- High-impact 3D hero with clear value proposition and two primary paths: explore work and discuss a project.
- Service ecosystem preview with semantic, discipline-specific icons.
- Selected project gallery with real approved visuals.
- Quick project preview panel/modal with summary, status, verified stack, demo/source actions.
- Business-problem → SDC-solution section.
- Delivery process and quality approach.
- Technology/capability presentation.
- Product/automation highlights with explicit release statuses.
- Trust signals supported by permission/evidence.
- Clear project inquiry CTA and accessible footer.

Avoid fake numerical counters, fabricated testimonial carousels and decorative dashboards that imply analytics.

### 4.2 Navigation and global shell

- Shared responsive navigation and clear active states.
- Semantic icons with consistent visual weight.
- Animated underline/indicator and subtle hover/focus states.
- Accessible mobile menu with touch targets and correct focus behavior.
- Consistent breadcrumbs for deep detail pages.
- Avoid menu labels that point only to generic homepage anchors when dedicated routes exist.

### 4.3 Service experiences

- Six service cards with recognizable semantic icons and clear labels.
- Card hover/focus/tap treatment, not hover-only disclosure.
- Each service page explains customer problems, likely deliverables, scope boundaries, relevant technology and related verified work.
- Service Finder improves service discovery without inventing recommendations or collecting unnecessary data.
- Cross-link to related projects and products only when there is a real relationship.

### 4.4 Portfolio and project previews

Preserve the current five-card catalogue, filters, result counts, empty state and project pages unless findings justify a change.

Project card fields:
- Name, category/type and true lifecycle status.
- One approved preview image or a visibly labelled illustrative alternative.
- Short problem/solution summary supported by evidence.
- Preview action with accessible name.
- Case-study/detail action.
- Live demo/source links only when verified.

Quick preview modal:
- Project identity and status.
- Approved desktop/mobile images.
- Short overview, audience/problem and verified highlights.
- Actual technology tags.
- Live demo and source links where available.
- View case study.
- Close button, Escape behavior, focus trap/restore, background-scroll policy and mobile full-screen/sheet treatment.

Detailed case study:
- Overview and context.
- Problem/opportunity.
- Goals and scope.
- Approach and implementation.
- Verified architecture/stack.
- Exact agency role/contribution, or explicit neutral wording where unknown.
- Approved visuals and walkthrough.
- Verified current status and constraints.
- Outcomes only when measured and approved.
- Next action.

Do not claim paid client delivery, business results or agency authorship without evidence. A project note remains a project note when evidence is incomplete.

### 4.5 Product showcase

- Distinguish Products from Work.
- Use truthful availability, installability and release status.
- Product catalogue filters and search remain functional.
- Dedicated product detail pages explain audience, actual features, requirements, availability, licence, support and updates only when verified.
- Do not add checkout, subscriptions, downloads or licence activation without separate approval.

### 4.6 Trust and credibility

- Verified project evidence.
- Owner-approved contribution statements.
- Team profiles only with consent and substantiated credentials.
- Genuine testimonials with publication permission.
- Clear delivery process, QA, handover and maintenance support.
- Security/privacy claims must reflect actual scope and independent evidence where applicable.
- No fabricated client logo wall, rating, counter or trust badge.

### 4.7 Inquiry and project discovery

- Preserve Contact and Project Brief Builder behaviors.
- Improve conditional, multi-step discovery only where it reduces friction.
- Service-specific selection and contextual prompts.
- Clear timeline/budget preference fields; avoid presenting estimates as commitments.
- Optional reference attachments only after secure storage/retention rules are defined.
- Explicit validation, loading, success and error states.
- Clear distinction between browser-local draft and submitted inquiry.
- No claim of email notification or human response until delivery is configured and tested.

## 5. Roadmap phases

| Redesign phase | Name | Key outputs |
|---|---|---|
| R0 | Preservation and baseline | Repository, deployment and content baseline |
| R1 | Maintenance audit | Route, code, feature, QA, accessibility, performance and security findings |
| R2 | Technical readiness & content/evidence | Approved issue list, content ownership, screenshots and asset-permission register |
| R3 | Brand & design system | Typography, color, icons, motion, components and responsive tokens |
| R4 | Information architecture & conversion journeys | Sitemap, navigation, page templates and user journeys |
| R5 | Visual concepts & prototype | Three visual explorations and selected interactive prototype |
| R6 | Design acceptance | Owner-approved desktop/tablet/mobile design and interaction specifications |
| R7 | Shared shell & homepage implementation | Global components, nav, hero and homepage sections |
| R8 | Services, portfolio and project-preview implementation | Service experiences, project gallery, quick preview and case-study system |
| R9 | Products, automation and secondary pages | Product catalogue/detail, automation, About/Approach/Team |
| R10 | Contact and discovery experience | Contact, Service Finder, Brief Builder enhancements |
| R11 | QA, accessibility and performance | Regression, visual, responsive, security and SEO checks |
| R12 | Staging and release approval | Staging validation, owner acceptance, rollback-ready release |
| R13 | Post-launch maintenance | Monitoring, updates, content governance and periodic reviews |

This redesign program supplements rather than overwrites the historical platform roadmap and acceptance records.

## 6. Work sequencing and gates

### Gate A — Baseline
R0 and R1 findings accepted; route inventory, working features, deployment mapping and backup/rollback path recorded.

### Gate B — Evidence/content
All proposed project images, logos, testimonials, team claims and outcome statements have source, rights, scope, redaction and owner approval. Missing evidence is shown as a gap, never fabricated.

### Gate C — Design
Design system, information architecture, all major page templates, desktop/tablet/mobile visual concepts and interaction specs approved by owner.

### Gate D — Implementation
Work proceeds in reviewable feature branches/PRs. No direct unreviewed changes to production. Existing routes and functional behaviors are regression-tested.

### Gate E — Release
Exact-head CI passes; manual visual/accessibility review is recorded; forms and integrations are tested in their actual hosting environment; owner explicitly authorizes production deployment.

## 7. Required quality standards

### Responsive
- Minimum test viewport: 320px.
- Baseline viewports: 320, 390, 768 and 1440px; add representative wide desktop/tablet tests as useful.
- No horizontal page overflow.
- Tap targets, text sizing and modal behavior appropriate to touch devices.
- No hover-only content.

### Accessibility
- Semantic HTML and accessible names.
- Keyboard access and visible focus.
- Modal focus trap, Escape close and focus restoration.
- Reduced-motion alternatives.
- Contrast checked for text and interactive states.
- Screen-reader and manual accessibility review; automation alone is insufficient.

### Motion
- Smooth, deliberate duration; final timing tokens to be defined in R3 after motion prototypes.
- Avoid scroll hijacking, perpetual motion and motion that delays access to information.
- Pause/disable behavior for any continuous animation.
- Use CSS/WAAPI first; add libraries only where justified.

### Performance
- Establish current baseline before setting budgets.
- Defer non-critical 3D and media.
- Static hero and image fallbacks.
- Responsive images and modern formats where appropriate.
- Avoid CLS by reserving media geometry.
- Test on mid-range mobile devices.
- Record measured LCP/INP/CLS, page weight and bundle/asset size; do not invent scores.

### Security and privacy
- Preserve CSP and security headers; document any required origin additions.
- No secrets in browser code or repository.
- Review third-party scripts/embeds.
- Do not add analytics or new tracking without approval.
- Keep local-first brief builder semantics unless a privacy-reviewed change is approved.
- Any upload workflow requires a security/retention design first.

## 8. Documentation standards for every phase and implementation step

Every phase must maintain:
1. Execution plan (scope, dependencies, packages and exclusions).
2. Task log (step ID, branch, files/routes touched, decisions and status).
3. Design/technical specification (where applicable).
4. Test plan and acceptance criteria.
5. Evidence record (screenshots, CI, links, test commit SHA).
6. Risk/decision/owner register.
7. Closeout report (what changed, what passed, what remains, rollback/release state).

Every implementation increment/PR must document:
- Objective and exact scope.
- Why the change is required.
- Existing behavior to preserve.
- Changed routes/files/components.
- Data/content/evidence sources.
- Accessibility and responsive behavior.
- Performance/security considerations.
- Commands/tests run and exact results.
- Screenshots before/after when UI changes.
- Known limitations and owner decisions.
- Deployment state; never imply production release from a merge alone.

## 9. Program deliverables

- `docs/REDESIGN_MASTER_ROADMAP.md`
- `docs/REDESIGN_PHASE_1_MAINTENANCE_AUDIT.md`
- `docs/REDESIGN_PHASE_1_TASK_LOG.md`
- `docs/REDESIGN_PHASE_2_CONTENT_EVIDENCE_PLAN.md`
- `docs/REDESIGN_DESIGN_SYSTEM_SPEC.md`
- `docs/REDESIGN_INFORMATION_ARCHITECTURE.md`
- `docs/REDESIGN_PROJECT_PREVIEW_SPEC.md`
- `docs/REDESIGN_INTERACTION_MOTION_SPEC.md`
- `docs/REDESIGN_RESPONSIVE_QA_SPEC.md`
- `docs/REDESIGN_RELEASE_CHECKLIST.md`
- Per-phase execution/acceptance/closeout records.

Existing canonical documents such as `PLATFORM_MASTER_PLAN.md`, `INFORMATION_ARCHITECTURE.md`, `VISUAL_DESIGN_3D_STANDARD.md`, and Phase 1–6 execution records remain intact and are referenced, not overwritten.

## 10. No-change / production safety

Until a specific implementation phase is approved:
- Do not edit application code or assets.
- Do not add/remove dependencies.
- Do not modify production config, domain, DNS, secrets, forms or mail settings.
- Do not deploy.
- Do not merge without owner review.
- Keep audit and design work on dedicated review branches.
- Use a preview environment for owner review after implementation is authorized.
- Maintain an explicit rollback path before release.


## 11. Initial repository connection and R1 progress — 8 December 2026

### Repository baseline

- Connected repository: `hamza131zara/agency`.
- Default branch: `main`.
- Current audit baseline: `63bbeb08fcc871792b5e2794a6a5149ae5720b18` (8 November 2026).
- Isolated review branch: `docs/redesign-phase-1-maintenance-audit`.
- Audit permissions reported by GitHub: admin, maintain, push and pull.
- No application source, assets, dependencies, hosting configuration or production deployment were modified.

### R1 source-review progress

Read-only inspection has covered repository metadata, route tree, README, platform master plan, historic Phase 1–6 records, shared stylesheet, browser JavaScript entry points, homepage/work/product/contact pages, PHP inquiry endpoint, Netlify AI function, build/preview scripts, workflow definition, responsive and axe test route arrays, and portfolio evidence/visual-governance records.

Confirmed:
- 30 HTML routes: 14 root, six service detail, five work notes and five product details.
- Existing Work catalogue/case-study/evidence system is already implemented; redesign should enhance it.
- Project previews are currently illustrative; last portfolio evidence record did not approve authentic visual assets.
- Current styles use Manrope/DM Mono and a warm light palette; approved Arial Bold + hybrid theme is a future design-system target.
- Semantic iconography is not yet consistently applied; current homepage uses mixed glyphs/arrows.
- Shared JS already supports navigation, service finder, portfolio/product/automation filters, local inquiry copy and Project Brief Builder.
- Netlify static form handling, PHP inquiry and Netlify AI Function are distinct environment-specific pathways.
- README says 30-page responsive/axe coverage, but the inspected responsive and axe tests enumerate 25 routes and omit five product detail pages.
- The latest retrieved main CI run #473 / #42479963155 passed all three jobs on 8 November 2026. It is historical evidence, not a fresh December run.

### R1 remains open

No full local test run, fresh browser screenshot capture, repeatable performance measurement, manual keyboard/screen-reader review or current production deployment SHA mapping has been performed yet. Production provider/site mapping needs owner-visible evidence. Project asset permissions and current live project states need revalidation.

See:
- `docs/REDESIGN_PHASE_1_MAINTENANCE_AUDIT.md`
- `docs/REDESIGN_PHASE_1_TASK_LOG.md`
- `docs/REDESIGN_ROUTE_FEATURE_INVENTORY.md`

The redesign documentation is being prepared on the isolated docs branch and is intended for review through a draft pull request. Do not mark R1 complete until R1.1–R1.6 evidence is complete and the maintenance findings are accepted.


## 12. R2 progress — public project source evidence recheck (8 December 2026)

R2 source-repository review has started. The current five project repositories, README versions, latest observed commit dates, selected licence files and screenshot-directory listings are recorded in:
- `docs/REDESIGN_PHASE_2_SOURCE_RECHECK.md`
- `docs/REDESIGN_PHASE_2_CONTENT_EVIDENCE_PLAN.md`
- `docs/REDESIGN_PHASE_2_TASK_LOG.md`

Repository-source recheck completed for STRIDETO, RegexLab, JotJSON, SiteIntel Pulse and Free AI Mixer. The review confirms three candidate repositories declare MIT licences in their LICENSE files (STRIDETO, RegexLab and JotJSON) and three repositories contain project screenshot folders/lists (STRIDETO, RegexLab, JotJSON). SiteIntel's GitHub Pages static-showcase boundary and Free AI Mixer's configured API dependency have been documented.

**R2 is not complete.** Live product workflows, owner-approved SDC contribution, screenshot/branding permissions, SiteIntel status wording, Free AI Mixer safe demo configuration, and full licence/third-party asset reviews remain open. The source-only review does not establish current uptime, production availability or permission to reuse visuals.

R1 also remains open for its outstanding production deployment mapping, manual accessibility, performance and owner release evidence. These gates are separate from the R2 source inventory.


## 13. Cross-phase R1 QA coverage correction — 8 December 2026

R1 finding R1-F04 has been resolved in a separate test-only PR:
- PR #59: https://github.com/hamza131zara/agency/pull/59
- Merge commit: `d07e0c44b0ebb114e0603b2d841fb4a004003457`
- Exact-head workflow [#48085112858](https://github.com/hamza131zara/agency/actions/runs/48085112858) passed `validate`, `browser-and-accessibility` and `automation-sandbox`.
- Five product-detail routes were added to both `tests/e2e/responsive.spec.cjs` and `tests/e2e/accessibility.spec.cjs`. The responsive and axe route lists now each cover the 30 HTML routes.
- Netlify PR Deploy Preview header rule passed; redirect/pages checks were neutral because the change was test/documentation-only.

The post-merge main workflow [#48085892819](https://github.com/hamza131zara/agency/actions/runs/48085892819) was still running at the latest status check. Record its conclusion once all jobs complete.

R1 is not complete. Remaining issues include R1-F10 assistant-widget overlap, R1-F11 mobile axe coverage, R1-F12 review/enforcement of moderate/minor accessibility findings, manual keyboard/screen-reader review, performance measurement and production deployment mapping. These remain before R1 acceptance.


## 14. Final R1 automated QA checkpoint — 8 December 2026

R1-F04 (the mismatch between the documented 30-route responsive/axe coverage and the 25-route test arrays) has been corrected by PR #59 and verified after merge:
- Merge commit `d07e0c44b0ebb114e0603b2d841fb4a004003457`.
- Exact PR-head CI [#48085112858](https://github.com/hamza131zara/agency/actions/runs/48085112858) passed all three jobs.
- Post-merge main CI [#48085892819](https://github.com/hamza131zara/agency/actions/runs/48085892819) passed all three jobs.

R1 remains open for R1-F10 assistant-widget overlap, R1-F11 mobile axe scan, R1-F12 moderate/minor axe triage, manual keyboard/screen-reader review, performance measurement and current production mapping/release evidence.

R2 source review has also been prepared in PR #60; it remains an evidence/documentation step and does not authorize use of screenshots or imply SDC delivery.

## 14. Owner-confirmed SDC product portfolio and commercial tracks — 9 December 2026

The owner confirms that the following projects are SDC-owned projects. This owner statement establishes the SDC portfolio relationship for planning and agency positioning; it does not by itself prove current deployment status, release readiness, product performance, third-party asset rights or permission to publish particular screenshots.

### 14.1 SDC-owned project portfolio

| Project | Repository | Owner-confirmed relationship | Current evidence boundary |
|---|---|---|---|
| STRIDETO | https://github.com/Hafiz-Hamza-Liaqat/Strideto | SDC-owned | Career and education platform; source README/stack and 25 screenshot entries are recorded in the source recheck. |
| RegexLab | https://github.com/Hafiz-Hamza-Liaqat/RegexLab | SDC-owned | Browser regex and learning tool; 7 repository screenshot entries recorded. |
| JotJSON | https://github.com/Hafiz-Hamza-Liaqat/JotJSON | SDC-owned | Local-first JSON toolkit; 6 repository screenshot entries recorded. |
| SiteIntel Pulse | https://github.com/Hafiz-Hamza-Liaqat/siteIntel-pulse | SDC-owned | Public static showcase is distinct from the full scanner, which requires Node.js hosting. |
| Free AI Mixer | https://github.com/hamza131zara/Free-AI-Mixer | SDC-owned | API-backed AI scene/image mixing product; a safe public generation endpoint was not verified in the source review. |
| RepoHealth | https://github.com/Hafiz-Hamza-Liaqat/repo-health | SDC-owned | Public repository-health and engineering-evidence analyzer. |
| Trade Intelligence Platform | https://github.com/Hafiz-Hamza-Liaqat/trade-intelligence-platform | SDC-owned | Product scope and release evidence must be filled from its repository and owner-approved operating plan before public claims. |
| Decentralized Research Funding | https://github.com/Hafiz-Hamza-Liaqat/Decentralized-Research-Funding | SDC-owned | Product scope and release evidence must be filled from its repository and owner-approved operating plan before public claims. |
| Prompt Pilot | https://github.com/Hafiz-Hamza-Liaqat/Prompt-Pilot | SDC-owned | Prompt productivity tool; verify hosted workflow, usage limits and provider configuration before release. |
| API QuickTest | https://github.com/Hafiz-Hamza-Liaqat/api-quicktest | SDC-owned | API testing utility; verify hosted workflow, security and usage boundaries before release. |
| Auto-Trading-Agent | https://github.com/hamza131zara/Auto-Trading-Agent | SDC-owned; private/commercial | Private, licence-based product. Owner's intended sales model is documented below. |
| InterviewOS | https://github.com/hamza131zara/interviewos | SDC-owned; private product | AI interview service for employers, with website/job-post integrations. Current README records a voice-interview proof of concept and incomplete assessment, scorecards, billing metering, recording and proctoring. |

The repository access review on 9 December 2026 observed the five additional Hafiz-Hamza-Liaqat repositories as public/read-only to the connected GitHub identity, and Auto-Trading-Agent and InterviewOS as private repositories with owner/admin access. Access status is metadata only; SDC ownership is based on the owner's explicit confirmation above.

### 14.2 Public free tools with advertising as the intended revenue model

The owner intends to make these tools publicly accessible for free and seek Google AdSense approval/monetization:

- Prompt Pilot
- RepoHealth
- SiteIntel Pulse
- Free AI Mixer
- STRIDETO

This is a target business model, not confirmation that AdSense has approved any site or that advertising is live. Each public launch requires its own hosting and operational readiness check, real content, privacy/cookie and advertising disclosures as applicable, clear ownership/contact information, policies, quality review, abuse controls, cost controls and provider/API terms review. AdSense approval is not guaranteed and must not be represented as granted until Google confirms it.

The free public experience must have an explicit operating budget/usage policy. For API-backed tools, define quotas, rate limits, abuse prevention, provider spend ceilings, fallback/error states and a user-facing fair-use policy before opening access without charge. Do not expose provider keys in browser code.

### 14.3 Private and licence-based products

**Auto-Trading-Agent**
- Keep repository and product materials private until the commercial release is approved.
- Intended business model: paid licence sales.
- Prepare a controlled sales package containing product overview, verified capabilities, requirements, installation/deployment approach, support/update terms, licence terms, security and risk disclosures, versioned documentation, approved strategy documentation and customer handover materials.
- Strategies are research hypotheses and must not be marketed as guaranteed profitable. Preserve the product's documented safety gates, risk limitations, customer-isolated deployment model and explicit authorization requirements.
- No public download, access token, source disclosure or live-trading authorization without a separate signed-off release decision.

**InterviewOS**
- Keep the product repository private while the employer service is built and validated.
- Intended direction: companies connect their websites/career pages or job posts; candidates complete AI-led interviews for specific vacancies.
- The service must provide employer/tenant onboarding, job-to-interview configuration, candidate consent/disclosure, job-related structured rubrics, evidence-linked reports and authorized human review. AI output must remain decision support rather than an automatic final hiring decision.
- Required before commercial use with real candidates: tenant isolation, authentication/authorization, consent records, privacy notice, retention/deletion controls, accessibility, security review, reliability, provider cost controls and a validated assessment/reporting workflow.
- The current repository README says the voice interview is a proof of concept and that assessment, recruiter scorecards, billing-grade metering, recording and proctoring remain unimplemented. Do not advertise these as available until implemented and accepted.

### 14.4 Other SDC-owned repositories — release classification pending

Trade Intelligence Platform, Decentralized Research Funding and API QuickTest are confirmed SDC-owned by the owner, but their specific public/private release track, monetization, deployment status and product claims are not yet confirmed in this decision record. Do not silently assign them to the AdSense/free tier or private sales tier.

RegexLab, JotJSON and Trade Intelligence Platform, Decentralized Research Funding and API QuickTest require owner confirmation of their intended business/release track before publishing the catalogue taxonomy. The initial public-free list above is exactly the five products selected by the owner; it is not an exhaustive claim about every owned project.

### 14.5 Portfolio website information architecture

Separate the SDC website's:
1. **Work / Projects** — a truthful record of SDC-owned projects and development work, with lifecycle stage and evidence.
2. **Products / Tools** — customer-facing software with separate availability labels: Public Free, Private / Licensed, In Development, or Research / Internal.
3. **Solutions / Services** — custom agency delivery and engagements, not automatically interchangeable with SDC-owned product records.

Do not confuse "SDC-owned" with "publicly available", "production-ready", "customer-deployed", or "commercially licensed". Every card/detail page must display the correct status and approved call to action. A free tool under development must not show a working live-tool CTA; a private product must not expose its repository or download link.

### 14.6 R2 evidence actions added by this owner decision

- Reconcile existing five-product catalogue and portfolio evidence register with the confirmed 12-project SDC-owned inventory.
- Read and summarize the README, stack, functionality, deployment instructions, current phase and release gaps for the seven new repositories, with special attention to the five public repositories and the two private products.
- Create a project-level deployment/release matrix: public/private, intended model, domain/URL, hosting/runtime, API providers, recurring cost, quota, privacy/data, owner approval and current release state.
- Validate live URLs and end-to-end user journeys before assigning a Public/Live status.
- Create separate AdSense readiness checklists per intended free-public website; record application/submission and approval states separately.
- Create Auto-Trading-Agent sales-package document inventory and approval gates.
- Create InterviewOS employer integration and candidate interview readiness checklist with privacy, consent, fairness, human review and billing/cost gates.
- Keep R2 open until source review, release classification, live validation, asset permissions and evidence-backed copy are complete.

## 15. Agency portfolio case studies and independent product domains — owner direction, 9 December 2026

The owner confirms that each tool will be deployed separately on its own domain and hosting arrangement. Some product deployments already exist. The SDC agency website is the **portfolio showcase**, not the shared host for these applications.

The Work / Projects section will present SDC-owned project case studies with:
- Product screenshots and approved visual assets.
- Plain-language problem, audience and solution.
- Evidence-backed feature descriptions and workflows.
- Technology information grouped by frontend, backend, database/authentication, AI/provider, blockchain, storage, infrastructure and testing where relevant.
- Current lifecycle/release status and known limitations.
- An agency-hosted case-study page with a stable URL.
- An optional external **Visit live product** link, added only after the product's separate domain is live, the URL is owner-approved and the intended workflow is smoke-tested.

The agency site must not imply that it hosts a product, shares its runtime/database/authentication or provides a single cross-product account. Do not use an iframe or reverse proxy by default. The product's own domain and hosting remain the operational destination. Advertising/AdSense, where approved, is operated on the corresponding independent public product site rather than inferred from the agency case study.

The content schema, technology-evidence rules, screenshot approval fields, live-link gates and independent deployment register are specified in `docs/REDESIGN_PORTFOLIO_CASE_STUDY_SPEC.md`.

R2 now includes README-level review for all seven repositories added in the owner confirmation. That review level is not equivalent to full code/manifest verification: the Trade Intelligence Platform README is only a short one-line description and does not document a stack or release state; other projects require source cross-checking for exact stack and feature claims.

The public website may publish an evidence-backed case study before a separate product site is live. In that case it must omit the Visit action and show the correct lifecycle state. The link can be added later without changing the case-study URL.

## 16. Owner-reported current deployment status — 9 December 2026

The owner supplied the following deployment/use update. These are owner-reported operational states, not independent uptime or workflow-verification results:

| Product | Owner-reported current state | Owner-supplied destination | Portfolio treatment now |
|---|---|---|---|
| STRIDETO | Active and publicly live | https://strideto.com/ | Prepare a public case study. Add/activate the external Visit link after an independent HTTPS and key-workflow smoke check. |
| RepoHealth | Active; currently used internally by SDC only | https://hafiz-hamza-liaqat.github.io/repo-health/ | Record as internally active, not a public product launch. Do not add a public Visit CTA or present it as publicly released yet. |

RepoHealth's public GitHub Pages URL is an important access-control distinction: GitHub documents that Pages sites are publicly available by default, and private Pages visibility is an Enterprise Cloud capability for eligible organization-owned repositories. The URL being used internally does not prove that access is technically restricted. Confirm the Pages visibility setting and remove any sensitive/internal-only information from the published site/repository. See GitHub's [Pages visibility documentation](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site) and [site creation/access warning](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

The current web verifier could not fetch either supplied destination during this check. That is a verification limitation, not evidence that either site is down. Treat the owner-reported states as the current planning input and complete an owner/browser-session smoke test before publishing external Visit links.

Do not change the intended monetization classification of RepoHealth: its longer-term intended model remains free public use with AdSense approval/monetization pursued, but the current operating audience remains internal-only until the owner explicitly approves a public launch. AdSense approval remains unconfirmed.

## 17. First two product case-study drafts — 9 December 2026

The first case-study content drafts have been created:
- `docs/REDESIGN_CASE_STUDY_STRIDETO.md`
- `docs/REDESIGN_CASE_STUDY_REPOHEALTH.md`

STRIDETO is treated as owner-reported active/public-live and is the first candidate for an external product link after an HTTPS and workflow smoke test. Existing repository screenshots were rejected because the inspected captures use the previous EduRozgaar brand and/or show a loading placeholder. Fresh current-brand screenshots are required.

RepoHealth is treated as owner-reported active/internal-use. No public product CTA is approved. Its README-linked screenshots are retained as internal review references; final publication needs currentness, owner and redaction approval. The supplied GitHub Pages URL must not be described as technically private without checking Pages visibility and published content. See the dedicated RepoHealth case-study draft.

The two case-study documents are content drafts, not implemented agency routes. Implementation remains gated by R2 content acceptance and R6 design acceptance.

## 18. Independent product deployment register — 9 December 2026

The register `docs/REDESIGN_PRODUCT_DEPLOYMENT_REGISTER.md` now tracks the 12 products separately from the agency domain, including owner-reported release state, public/private audience, independent URL, hosting/runtime evidence, latest observed source/CI snapshot, case-study CTA decision and release gates.

Key findings recorded:
- STRIDETO: owner-reported public-live at `https://strideto.com/`; latest observed repository CI success is historical (17 September 2026). Current site smoke test remains open.
- RepoHealth: owner-reported internal use at its GitHub Pages URL. Workflow run #6 deployed the Pages site successfully on 21 October 2026 after the quality job passed. The repository is public, README describes zero-auth browser-side public scans, and Pages is public by default unless private access control is configured on an eligible GitHub Enterprise Cloud organization site. This creates an important discrepancy between internal intended audience and public web exposure. Owner decision required; no Pages settings have been changed.
- Current public destinations and deployment provider mappings remain unverified for the other products.

The register is internal operational evidence. Do not publish hosting/provider/secrets details on agency case-study pages.

## 19. R3 — Brand & Design System opened — 9 December 2026

R3 has started with a proposed design-system specification:
- `docs/REDESIGN_DESIGN_SYSTEM_SPEC.md`
- `docs/REDESIGN_PHASE_3_TASK_LOG.md`

The specification builds on the exact owner-supplied SDC shield artwork, the existing SDC color palette, the current shared stylesheet and established motion/responsive constraints. It defines semantic color, typography, spacing, surface and component proposals for the hybrid immersive digital studio direction.

Typography remains an owner decision: the current shared CSS and older visual standard use Manrope + DM Mono; the redesign roadmap records Arial Bold headings and proposed Inter body/UI. The "font spacing 195" note remains unresolved and must not be guessed. No typography migration or application CSS edits are included in this R3 documentation step.

R3 is open. Owner approval of typography, tokens and component variants plus R5 visual concepts are still required before R6 design acceptance. R2 deployment/access/evidence blockers remain open and must continue to be tracked.

## 20. R4 — Information Architecture & Conversion Journeys opened — 9 December 2026

R4 planning has begun with:
- `docs/REDESIGN_INFORMATION_ARCHITECTURE_SPEC.md`
- `docs/REDESIGN_PHASE_4_TASK_LOG.md`

The proposed information architecture separates:
- Work — canonical case studies for all 12 SDC-owned projects.
- Products — customer-facing availability/release catalogue only.
- Services — agency capabilities and custom engagements.
- Automation — custom workflows, integrations and approved automation offerings.

The specification maps the five existing Work and Product detail routes, proposes seven additional Work case-study routes and defines status-dependent CTAs. It does not create or change routes. Owner approval of route slugs and Product release taxonomy remains required before implementation. R2 live evidence and access-control tasks remain open; R3 typography/design-system acceptance is also pending.

## 21. R5 — Visual Concepts & Prototype opened — 9 December 2026

PR #61 was merged to main as `84e882422808ca677f6800dba1f770849fc025a4`, after all three exact-head CI jobs passed. The merge is documentation-only; production deployment is not implied.

R5 has opened on branch `docs/redesign-r5-visual-concepts` with:
- `docs/REDESIGN_VISUAL_CONCEPT_BRIEF.md`
- `docs/REDESIGN_PHASE_5_TASK_LOG.md`

The brief defines three distinct concepts: Editorial Engineering Studio, Spatial Digital Studio and Product & Portfolio Atlas. The owner must select/revise a visual result before any interactive prototype is built. The prototype will focus on the homepage and preserve the multi-page architecture, exact SDC artwork, accessible states and current product release boundaries.

The actual visual image explorations and selected interactive prototype are not yet complete in this environment. The concept-selection step must run in Product Design Work mode so visual alternatives can be generated and selected before implementation. No app code, CSS, routes, assets or production configuration have been modified by opening R5.


## 22. R6 — Homepage Integration & Content Controls opened — 9 December 2026

R6 implementation is being prepared on the isolated branch `feat/homepage-r6-carousel-services-content`, based on main `66fae28fce46a3d991b8546123a1a425d9d50b67`.

The branch integrates the selected R5 Editorial Systems direction into the real homepage with a more responsive two-column-to-stacked hero, a three-slide media carousel, top-of-page announcement strip, expanded service copy and an About Quick Answers section. It preserves the existing shared SDC AI Assistant loader, PHP inquiry form, multi-page route structure and current project-status evidence.

The hero and portfolio content are sourced from `assets/data/home-content.json`. This gives the owner a single repository-managed content source editable by repository administrators through authenticated GitHub commits/pull requests. The supported image/video/embed URL rules and editorial evidence gates are documented in `docs/HOMEPAGE_CONTENT_ADMIN_WORKFLOW.md`.

**Admin boundary:** this is not a visual in-site CMS. The existing lead operator API is explicitly sandbox-only and is not suitable for public content administration. A true in-site CMS remains a separately scoped feature requiring production authentication, role authorization, database/media storage, audit trail, backups and security/privacy review.

R6 is **not accepted or deployed**. Required exact-head automated checks, preview screenshots, manual keyboard/screen-reader/touch review, real owner-approved hero media and owner sign-off remain open. Do not merge until those gates are reviewed.


## 23. R7 — Services Taxonomy & Case-Study Experience — 9 December 2026

R7 implementation is being prepared on the existing review branch `feat/homepage-r6-carousel-services-content`, extending the R6 homepage integration.

Scope:
- responsive SDC Services mega-menu grouped around SDC's approved delivery capabilities;
- 16 focused service detail routes, each using shared managed banner and content components;
- category-filterable Services directory powered by a page registry;
- configurable service and case-study hero image/video fields;
- case-study responsive preview slots for real desktop/tablet/mobile captures;
- two opposing technology marquee tracks for project-specific, verified stacks;
- animated numeric portfolio/capability metrics immediately adjoining the full-screen homepage hero;
- automated route, schema, responsive and interaction checks.

Content source of truth:
- `assets/data/home-content.json` for homepage campaigns and portfolio cards;
- `assets/data/page-experience.json` for services and project detail presentation.

Publication limits:
- no project screenshot, outcome metric, client count, review, testimonial or unverified technology stack is invented;
- responsive preview blocks remain hidden until real, approved images are provided;
- service and project media accept only public HTTPS URLs;
- repository editing remains the interim content-management method; a production-authenticated in-site media CMS is separate scope.

R7 is not accepted or deployed. Exact-head CI, Netlify Deploy Preview review, manual responsive/keyboard/screen-reader checks and owner approval remain required. Production domain, DNS, backend credentials and hosting configuration remain untouched.
