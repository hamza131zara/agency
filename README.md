# Agency — Multi-page Digital Studio Platform

The agency website is a multi-page portfolio, services, products and automation platform. It is not intended to be a one-page landing site.

The current implementation uses semantic HTML, CSS and browser JavaScript for the public pages, a PHP inquiry endpoint for PHP-enabled hosting such as Hostinger, and a single Netlify Function for the optional SDC AI Assistant. Keep this lightweight architecture unless a documented feature need justifies a change.

## Public language and positioning

- Public website language: **English only**.
- The agency builds all kinds of websites and web platforms across different technologies and stacks.
- The six service divisions are Software & Digital Product Engineering; AI, LLMs & Intelligent Automation; Blockchain & Web3; Graphic Design & Creative Services; Digital Marketing & Growth; and E-commerce & Marketplace Operations.
- Products and customer-facing automation tools must show their real status. Planned or in-development work must never be presented as live.

## Platform page map

| Area | Main page | Detail pages |
|---|---|---|
| Agency | Home, About, Approach, Team | Approved profile and trust content |
| Services | Services | Six service-division pages |
| Portfolio | Work | Individual project/case-study pages |
| Products | Products | Five product detail pages, availability, requirements and release/licence information |
| Automation | Automation | Tool-specific pages and later customer workspaces |
| Contact | Contact, Project Brief Builder | Inquiry workflow |
| Legal | Privacy, Terms, Disclaimer, 404 | Privacy notice and clearly marked noindex legal drafts awaiting operator/jurisdiction review |

The homepage introduces the agency and links to dedicated destinations. It must not contain the entire platform as one continuous page.

## Current repository baseline

Existing pages and features include:
- Home, Services, Work, About, Approach, Team, Contact, Privacy, Terms and Disclaimer.
- Project detail pages under `work/`.
- Service Finder and portfolio search/filter controls.
- Browser-local Project Brief Builder with copy/export/print actions.
- PHP inquiry endpoint with validation and safe unsent fallback behavior.
- SDC AI Assistant widget with a curated six-service knowledge base, same-origin Netlify Function and explicit Contact-form handoff.
- SEO metadata, sitemap/robots templates, 404 page, security headers and GitHub Actions checks.

The current validated platform contains 30 HTML routes: 14 root pages, six service detail pages, five portfolio project-note pages and five product detail pages. The expanded page hierarchy, six service divisions, visual/3D system and product/automation lifecycle are defined in `docs/`. Privacy, Terms and Disclaimer are draft-only, marked noindex and excluded from the sitemap until owner/legal review; the 404 page is also noindex and excluded. The sitemap contains 26 indexable URLs, including five product detail pages, and now uses the owner-supplied apex canonical host `https://softwaredamagecontrol.com`; all 26 routes have self-referencing canonical tags and `robots.txt` points to the same sitemap. DNS, TLS, redirects and the deployed sitemap fetch still require production verification. Not every planned product module is implemented yet.

## Documentation index

- `docs/SDC_AI_ASSISTANT_SPEC.md` — customer-facing SDC AI assistant scope, knowledge boundaries, data flow, secrets and launch checks.

- `docs/PLATFORM_MASTER_PLAN.md` — vision, six services, platform modules and all phases.
- `docs/INFORMATION_ARCHITECTURE.md` — navigation, page inventory, page settings and content models.
- `docs/VISUAL_DESIGN_3D_STANDARD.md` — theme direction, 3D interaction, accessibility and performance.
- `docs/DELIVERY_METHODOLOGY.md` — workflows, Git practices, QA and release methodology.
- `docs/PHASE_1_EXECUTION_PLAN.md` and `docs/PHASE_1_ACCEPTANCE.md` — platform foundation scope and acceptance.
- `docs/PHASE_2_EXECUTION_PLAN.md` and `docs/PHASE_2_VISUAL_EVIDENCE_AUDIT.md` — visual identity, 3D and evidence review.
- `docs/PHASE_3_EXECUTION_PLAN.md` — service depth, positioning and team profile governance.
- `docs/PHASE_4_EXECUTION_PLAN.md` and `docs/PHASE_4_QA_ACCEPTANCE.md` — portfolio/case-study implementation and automated QA acceptance.
- `docs/PHASE_5_EXECUTION_PLAN.md` — product marketplace phases, package sequence and release boundaries.
- `docs/PRODUCT_CATALOGUE_READINESS.json` — six-candidate product ownership, licensing, installation and release-readiness audit.
- `docs/PRODUCT_RELEASE_GOVERNANCE.md` and `docs/PRODUCT_RELEASE_GOVERNANCE.json` — release gates, owner approvals and structured product release decisions.
- `docs/PRODUCT_SUBMISSION_CHECKLIST.md` — evidence checklist for each product submission and release review.
- `docs/PRODUCT_CHANGELOG_TEMPLATE.md` — versioned release/change-history template; do not publish unreleased placeholders.
- `docs/LAUNCH_READINESS_CHECKLIST.md` — dated pre-publication checklist for domain, legal, email, Hostinger, SEO and final smoke tests.
- `docs/LAUNCH_APPROVALS.json` — explicit owner/production approval record; unresolved items block deployment.
- `docs/PRODUCT_AUTOMATION_GOVERNANCE.md` — product and automation status/release controls.
- `docs/PHASE_6_EXECUTION_PLAN.md` — automation catalogue, sandbox, operator console and production-readiness sequence.
- `docs/PRODUCTION_SECURITY_PRIVACY_REVIEW.md` — security threat model, data-flow inventory and production/privacy blockers.
- `docs/AGENCY_MARKETING_SEO_AEO_GEO_STRATEGY.md` — agency positioning hypotheses, 90-day marketing test and search-discoverability strategy.
- `docs/P6_6_OWNER_DECISION_REGISTER.md` — unresolved owner decisions, evidence register and release-gate sequence.
- `docs/PORTFOLIO_CONTENT_EVIDENCE.md` and `docs/PORTFOLIO_EVIDENCE_VISUAL_GOVERNANCE.md` — portfolio evidence, owner claims, asset permissions and publication safeguards.
- `docs/HOSTINGER_DEPLOYMENT.md` — PHP-enabled hosting runbook (owner approval required).
- `docs/NETLIFY_DEPLOYMENT.md` — free static-hosting runbook, GitHub connection, form handling and custom-domain setup.

## SDC portfolio redesign documentation

The SDC portfolio redesign is a separate program using the **R0–R13** phase prefix. Do not confuse these redesign phases with the historical platform Phases 0–6 above; the original platform execution plans and acceptance records remain intact.

- `docs/REDESIGN_MASTER_ROADMAP.md` — complete redesign scope, workstreams, phase gates and standards.
- `docs/REDESIGN_PHASE_1_MAINTENANCE_AUDIT.md` — repository/source audit, findings register, test coverage discrepancy and outstanding verification.
- `docs/REDESIGN_PHASE_1_TASK_LOG.md` — step-by-step execution log and update template.
- `docs/REDESIGN_ROUTE_FEATURE_INVENTORY.md` — route and existing-feature inventory with redesign deltas.
- `docs/REDESIGN_IMPLEMENTATION_PLAYBOOK.md` — required implementation-step, PR, test, evidence and closeout documentation standard.
- `docs/REDESIGN_PHASE_2_CONTENT_EVIDENCE_PLAN.md` — project content, screenshots, demo and permission intake.
- `docs/REDESIGN_PROJECT_PREVIEW_SPEC.md` — interactive project gallery, quick-preview and case-study requirements.
- `docs/REDESIGN_INTERACTION_MOTION_SPEC.md` — semantic icons, navigation, animation, popup and accessibility rules.
- `docs/REDESIGN_RESPONSIVE_QA_SPEC.md` — device matrix, responsive, functional, accessibility, performance and security checks.
- `docs/REDESIGN_RELEASE_CHECKLIST.md` — PR, staging, production release and post-launch maintenance gates.

The redesign is documentation-only until the relevant design and implementation gates are approved. Current R1 status is recorded in its task log; a historical green CI run does not replace a fresh visual/performance audit or owner approval.

## R2 project content and evidence documentation

- `docs/REDESIGN_PHASE_2_CONTENT_EVIDENCE_PLAN.md` — project content, evidence intake and asset-permission checklist, updated with the December source recheck.
- `docs/REDESIGN_PHASE_2_SOURCE_RECHECK.md` — latest public repository metadata, README/commit evidence, declared features, licence observations and available screenshot inventories for the five agency portfolio candidates.
- `docs/REDESIGN_PHASE_2_TASK_LOG.md` — step-by-step R2 source review log and remaining owner/live verification items.

R2 source review does not establish that SDC delivered a project or may republish its screenshots, logos or branding. Keep attribution and visual permissions separate until approved.

## Local preview and checks

For a local visual preview on Windows, macOS or Linux, install Node.js 22 or newer, clone/download this repository, open a terminal in the repository root, then run:

```bash
npm run preview
```

Open http://127.0.0.1:8000/ in your browser. Stop the server with Ctrl+C. The preview server uses Node's built-in modules, binds to localhost only, does not expose directory listings, and never executes PHP files. The contact endpoint therefore does not submit mail in this preview; use a PHP-enabled local or staging environment to test the PHP contact endpoint. For the free Netlify static deployment, use `npm run build:netlify`; the generated `dist/` excludes PHP/private files and configures the static contact form for Netlify Forms.

Run the repository checks with:


```bash
python scripts/validate_site.py
node --check assets/js/main.js
php -l contact.php
php -l config.example.php
python tests/test_contact_endpoint.py
npm install
npm run test:e2e
npm run test:a11y
npm run test:responsive
```

The CI workflow also runs HTML/link/site validation across root, service-detail and case-study routes, JavaScript/PHP syntax checks, contact endpoint smoke tests, Playwright browser tests, responsive checks at 320/390/768/1440px and axe accessibility scans across the full 30-page route set, plus product-release and launch-readiness guard checks. Automated accessibility scans do not replace manual keyboard, screen-reader, contrast and screenshot review.

## Phase boundaries

The master roadmap is in docs/PLATFORM_MASTER_PLAN.md.

- **Phases 1–3:** repository implementation is complete at their documented levels. Owner, legal, evidence-consent and human accessibility gates remain where recorded.
- **Phase 4:** portfolio/case-study implementation and automated QA are complete; manual visual, screen-reader and owner evidence reviews remain pre-launch requirements.
- **Phase 5:** P5.1–P5.5 implementation and automated QA are merged. Owner/manual acceptance, legal identity, domain, inbox, Hostinger/SSL/backup evidence and strict website launch preflight remain open. No product is approved as ready-to-install or commercially available.
- **Phase 6:** P6.1–P6.6 repository implementation and automated checks are merged; production acceptance remains open. P6.6 implementation PR [#36](https://github.com/hamza131zara/agency/pull/36) merged at `5e7ce045156e69c66f8c6c0cb6fcf4d7e22cb30d`; documentation/owner-register closeout PR [#37](https://github.com/hamza131zara/agency/pull/37) merged at `8515648dda57324224ef07b8d09458b2f815b4eb`; final contact-security and release-validator hardening PR [#40](https://github.com/hamza131zara/agency/pull/40) merged at `0ab534c797fd3ac3ed007208ed740304f90decde`. Exact-head CI for PR #36 [#42295966546](https://github.com/hamza131zara/agency/actions/runs/42295966546), PR #37 [#42300331776](https://github.com/hamza131zara/agency/actions/runs/42300331776), and PR #40 [#42306629958](https://github.com/hamza131zara/agency/actions/runs/42306629958) passed all three required jobs. Production automation, real customer data, external notification delivery, website deployment and marketing activation remain blocked by the open owner/legal/operational decisions and explicit release approvals.
- **Phases 7–9:** planned; they require separate scope and dependency review.

A merge or green CI run is evidence of repository implementation and automated verification, not legal acceptance, production readiness, public release or customer demand.
## Hosting and release

The site is not considered deployed merely because CI passes. The owner supplied Software Damage Control (SDC) and `softwaredamagecontrol.com`; DNS/hosting, logo approval, legal operator, monitored inbox, verified sender and final content still require confirmation and production evidence. Follow `docs/HOSTINGER_DEPLOYMENT.md` only after explicit launch approval.

Never commit `config.php`, credentials, API keys, private customer data or production secrets.

## SDC-owned product portfolio and release tracks

The owner has confirmed 12 SDC-owned projects. See `docs/REDESIGN_MASTER_ROADMAP.md` §14 and `docs/REDESIGN_PHASE_2_CONTENT_EVIDENCE_PLAN.md` for the full ownership/release matrix.

- **Public free; AdSense intended (approval not confirmed):** Prompt Pilot, RepoHealth, SiteIntel Pulse, Free AI Mixer and STRIDETO.
- **Private / licensed:** Auto-Trading-Agent (paid licence-based sales).
- **Private employer service:** InterviewOS (AI-assisted job-specific candidate interviews; currently a proof of concept with substantial launch gates).
- **Release track pending:** RegexLab, JotJSON, Trade Intelligence Platform, Decentralized Research Funding and API QuickTest.

The public website must distinguish ownership, availability and release readiness. Do not equate SDC ownership with a live production deployment or AdSense approval.

## SDC portfolio case studies and product destinations

The agency website is the SDC portfolio and case-study hub. SDC-owned tools are deployed separately on their own product domains and hosting arrangements; the agency website does not host or proxy those applications by default. Each case study presents approved screenshots, project purpose, capabilities, technology stack, status and constraints. A **Visit live product** link is added only after the product's external domain and public workflow are verified.

See `docs/REDESIGN_PORTFOLIO_CASE_STUDY_SPEC.md` for the case-study content model, screenshot and rights records, stack evidence rules, external-link gates and independent deployment register. Product operations, login, data, APIs, hosting and advertising remain on their individual product sites.

## Current SDC product status — 9 December 2026

The owner reports STRIDETO is active and publicly live at https://strideto.com/. RepoHealth is active at https://hafiz-hamza-liaqat.github.io/repo-health/ but is currently intended for internal SDC use only. RepoHealth's future free-public/AdSense direction is not a public-launch approval; GitHub Pages visibility must be checked separately because Pages sites are public by default unless eligible private publishing is configured. See the R2 source recheck and portfolio case-study specification for details.

## Initial portfolio case-study drafts

The first two SDC-owned project case-study content drafts are now available:
- `docs/REDESIGN_CASE_STUDY_STRIDETO.md` — public-live product content draft; fresh current-brand screenshots and an independent live workflow smoke test are still required.
- `docs/REDESIGN_CASE_STUDY_REPOHEALTH.md` — internal SDC tool content draft; no public Visit CTA or public launch status until the owner changes the release audience and GitHub Pages exposure is reviewed.

Both drafts distinguish repository-documented capabilities from independently verified behavior and include technology, screenshot and publication gates.

## Product deployment register

- `docs/REDESIGN_PRODUCT_DEPLOYMENT_REGISTER.md` — per-product independent domain/hosting, source/CI/deployment evidence, release audience, external-link gates and owner follow-ups. It records STRIDETO as owner-reported public-live and RepoHealth as owner-reported internal use, while separating these claims from CI deployment and current access verification.

## R3 brand and design system

- `docs/REDESIGN_DESIGN_SYSTEM_SPEC.md` — proposed SDC colors, typography, spacing, surfaces, components, responsive behavior, iconography, motion, accessibility and case-study visual states.
- `docs/REDESIGN_PHASE_3_TASK_LOG.md` — R3 execution steps, approval decisions and acceptance checklist.

R3 is design/documentation only. The font decision (Arial Bold/Inter target vs current Manrope/DM Mono) requires owner confirmation, and the "font spacing 195" note remains unresolved. No CSS or application files were changed.

## R4 information architecture

- `docs/REDESIGN_INFORMATION_ARCHITECTURE_SPEC.md` — proposed route map, Work vs Products vs Services vs Automation boundaries, 12 project case-study slugs, product availability/CTA state model and visitor journeys.
- `docs/REDESIGN_PHASE_4_TASK_LOG.md` — R4 execution steps and owner acceptance checklist.

R4 is a proposed IA only. Existing route and product pages remain unchanged until the route map and release taxonomy are accepted.

## R5 visual concepts and prototype

- `docs/REDESIGN_VISUAL_CONCEPT_BRIEF.md` — three distinct design explorations and the selected-prototype brief.
- `docs/REDESIGN_PHASE_5_TASK_LOG.md` — R5 steps, gates, dependencies and acceptance criteria.
- `docs/REDESIGN_R5_CONCEPT_02_PROTOTYPE_SPEC.md` — selected Concept 02 implementation, interaction, evidence and review specification.
- `r5-prototype.html` — isolated, noindex Concept 02 homepage review page; open it from the local preview server at `/r5-prototype.html`.

The owner selected Concept 02 — Editorial Systems, mapped to the canonical brief's Editorial Engineering Studio direction. The interactive review prototype is implemented on a dedicated feature branch. It remains outside the sitemap and production navigation; owner typography, visual, manual accessibility and R6 acceptance gates are still open.

## Homepage, services and case-study content

The current R6/R7 review branch adds a Naffeez-style full-viewport campaign hero, a gapless animated portfolio metrics band, a rotating announcement ticker, a responsive SDC Services mega-menu, a filterable service sub-category directory and managed service/case-study banners.

- `assets/data/home-content.json` — homepage campaign text, CTAs, campaign fallback images/video URLs and selected-work records.
- `assets/data/page-experience.json` — 16 visible service sub-page records, six legacy service-page aliases, five project records, hero media fields, responsive preview slots and evidence-backed technology lists.
- `assets/js/home-refresh.js` — homepage campaigns, image-first video handoff and count-up metrics.
- `assets/js/page-experience.js` — service filtering, managed page banners, responsive project previews and technology marquees.
- `assets/css/page-experience.css` — shared service/case-study layouts and technology marquees.
- `docs/HOMEPAGE_CONTENT_ADMIN_WORKFLOW.md` — content fields, media rules, repo-admin workflow and CMS boundary.
- `docs/REDESIGN_PHASE_7_TASK_LOG.md` — service architecture, menu, route and case-study page work.

The SDC chatbot and existing inquiry form remain enabled. The 16 service detail pages use factual service copy and their own category, deliverables, related services and FAQs. The five Work detail pages use the project registry for banner copy, optional responsive screenshot URLs and documented technology entries.

The current content method remains authenticated GitHub repository editing and pull-request review. It is not an in-site visual CMS or direct file-upload dashboard. Real campaign images/videos and current desktop/tablet/mobile product captures still need owner-approved public HTTPS URLs. STRIDETO's technology stack is not asserted until verified.

- `docs/REDESIGN_PHASE_7_TASK_LOG.md` — R7 services taxonomy, sub-pages, managed page banners and case-study technology carousels.
