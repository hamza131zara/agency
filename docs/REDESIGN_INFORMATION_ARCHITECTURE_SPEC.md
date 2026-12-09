# SDC Redesign — Information Architecture & Conversion Journey Specification

**Program:** SDC Portfolio Redesign  
**Phase:** R4 — Information Architecture & Conversion Journeys  
**Version:** Draft 0.1  
**Status:** Proposed information architecture; owner acceptance pending  
**Prepared:** 9 December 2026

## 1. Purpose

Define how visitors navigate the SDC multi-page agency platform and how the 12 SDC-owned projects are represented without confusing:
- Agency services.
- SDC-owned projects and case studies.
- Customer-facing software products.
- Internal-only tools.
- Private/licensed products.
- Independently hosted product applications.

This is a planning document. No route, navigation component, content page or application behavior is changed here.

## 2. Core information architecture

### Primary destinations

1. **Home** — explain SDC and direct visitors to services, selected work, products and contact.
2. **Services** — explain six service divisions and custom engagement capabilities.
3. **Work** — canonical project portfolio and detailed SDC-owned project case studies.
4. **Products** — software tools grouped by actual availability and release model.
5. **Automation** — SDC's automation capabilities and custom integration work, not a duplicate list of every SDC-owned software product.
6. **About** — agency identity, principles and operating model.

### Secondary destinations

- Approach — delivery process and quality methodology.
- Team — owner-approved profiles and credits.
- Project Brief — browser-local project brief builder and explicit handoff.
- Contact — inquiry and next-step routes.
- Privacy / Terms / Disclaimer — draft-only until legal review and publication approval.

Keep the existing multi-page platform structure. The redesign must not collapse the site into a single scrolling landing page.

## 3. Work vs Products vs Services vs Automation

| Area | Primary purpose | What belongs here | What must not be confused with it |
|---|---|---|---|
| Services | Sell SDC's agency capabilities | Software engineering, AI automation, Web3, creative design, digital growth and e-commerce operations | A packaged software product or unverified project |
| Work | Prove SDC's project experience and owned-product portfolio | All 12 SDC-owned project stories, with status and approved evidence | Product access, subscription or hosting |
| Products | Show customer-facing tools and their availability/access model | Public Free, Private/Licensed and approved employer products | Internal tools, research projects or planned releases represented as available |
| Automation | Explain SDC's custom automation practice and available/approved client-facing automation services | Integration work, workflows, agents and customer-specific automation | A second copy of the Products catalogue |

One project may appear as:
- A canonical case study in Work.
- A compact product card in Products when it has an owner-approved customer release model.

The long-form project story must have one canonical URL. Product cards should link back to that story rather than duplicating the full case study.

## 4. Canonical project portfolio and proposed route slugs

The existing repository already contains five Work detail routes:
- `work/strideto.html`
- `work/regexlab.html`
- `work/jotjson.html`
- `work/siteintel-pulse.html`
- `work/free-ai-mixer.html`

The following seven Work routes are proposed additions for the remaining owner-confirmed SDC-owned projects:

| Project | Proposed Work route | Owner-confirmed relationship | Current editorial status |
|---|---|---|---|
| STRIDETO | `work/strideto.html` (existing) | SDC-owned | Owner-reported Public Live; live smoke and new UI screenshots pending |
| RegexLab | `work/regexlab.html` (existing) | SDC-owned | Source README documents a browser regex/learning tool; current release model pending owner decision |
| JotJSON | `work/jotjson.html` (existing) | SDC-owned | Source README documents a local-first JSON toolkit; current release model pending |
| SiteIntel Pulse | `work/siteintel-pulse.html` (existing) | SDC-owned | Full scanner needs Node.js hosting; current live service and URL not verified |
| Free AI Mixer | `work/free-ai-mixer.html` (existing) | SDC-owned | Safe configured public generation endpoint and live status not verified |
| RepoHealth | `work/repo-health.html` (proposed) | SDC-owned | Active internal use; public Pages exposure decision required |
| Prompt Pilot | `work/prompt-pilot.html` (proposed) | SDC-owned | Prompt/video planning and compilation tool; direct provider generation is not documented as available |
| Trade Intelligence Platform | `work/trade-intelligence-platform.html` (proposed) | SDC-owned | README too sparse for detailed feature/stack claims; source review required |
| Decentralized Research Funding | `work/decentralized-research-funding.html` (proposed) | SDC-owned | Web3 research-funding platform; contract network, deployment and security status need verification |
| API QuickTest | `work/api-quicktest.html` (proposed) | SDC-owned | API client/proxy tool; live frontend/backend and current security workflows need testing |
| InterviewOS | `work/interviewos.html` (proposed) | SDC-owned; private | Voice interview proof of concept; commercial capabilities incomplete |
| Auto-Trading-Agent | `work/auto-trading-agent.html` (proposed) | SDC-owned; private | Private, licence-based product; publish only approved sales-safe summary |

Slug decisions are proposed. Check route collisions, canonical tags, links, sitemap and redirect needs before implementation.

## 5. Products catalogue classification

The Products catalogue is a release/availability view, not a count of everything SDC owns.

### Public Free

A product may be shown as **Public Free** only after:
- Owner approves public launch.
- Public domain and workflow pass a smoke test.
- Usage/cost/abuse controls are documented.
- Privacy/legal/policy pages are fit for the actual product.
- Screenshot and public copy are approved.

Owner's longer-term free-public/AdSense-intended group:
- Prompt Pilot
- RepoHealth
- SiteIntel Pulse
- Free AI Mixer
- STRIDETO

Current availability is separate from intended monetization:
- STRIDETO: owner reports Public Live; current smoke test pending.
- RepoHealth: owner reports internal-only use; do not list as a public-free tool until its access/release decision is resolved.
- Prompt Pilot, SiteIntel Pulse and Free AI Mixer: public-free intent is recorded, but live availability is unverified.

AdSense approval is not confirmed for any product. The agency website must not imply approval or place all products under a generic "monetized" badge.

### Private / Licensed

Auto-Trading-Agent is intended for private paid licence sales. Any agency product overview must use owner-approved sales-safe language and a Request a licence / Contact CTA. Do not expose the private repository, downloadable source/builds, restricted strategies or internal documentation.

### Private employer service / Proof of Concept

InterviewOS is a private employer-focused AI interview product. Its current README says voice interview is proof of concept and identifies important incomplete commercial capabilities. Until the owner confirms a release-ready demo:
- Keep it in Work as a private/in-development project story if suitable.
- Do not show "Live" or public availability.
- Do not promise assessment/reporting/billing functions that are incomplete.
- Use no Visit CTA; a sales inquiry CTA requires owner approval.

### Release model pending

RegexLab, JotJSON, Trade Intelligence Platform, Decentralized Research Funding and API QuickTest have confirmed SDC ownership but no owner-selected release tier in the current decision record. Their case studies may be prepared with truthful status; their inclusion in public Products and CTA treatment requires explicit release-model approval.

## 6. Product card and case-study state model

Use explicit states consistently across cards, filters, detail pages and quick previews:

| State | Where it may appear | Primary action |
|---|---|---|
| Public Live | Work and Products when URL and public workflow are verified | Visit product |
| Public Free — approval pending | Only after owner public-launch approval; do not imply AdSense acceptance | Visit product |
| Internal Use | Work only when owner approves the case-study publication | View case study; no public tool link |
| Private / Licensed | Products only with approved sales-safe summary | Request licence / Contact |
| Private Employer Service | Products only after approved launch scope; otherwise Work only | Request demo / Contact, if approved |
| Proof of Concept | Work | View case study; no live promise |
| In Development | Work; Products only as a clearly non-available preview if approved | View case study |
| Release Status Unverified | Work only, with neutral copy | View case study |
| Research / Internal | Work only when owner approves public description | View case study |

The visual style must not make an internal/research status look like an available product. Use text labels and distinct CTA rules; color alone is insufficient.

## 7. Work catalogue filters and card model

### Suggested visitor filters

Keep filters useful rather than excessive:
- Category: AI & Automation, Developer Tools, Career & Education, Web3 & Research, Software Tools.
- Status: Public Live, Internal Use, Private / Licensed, In Development, Proof of Concept.
- Audience: Developers, Students/Candidates, Employers, Researchers, Business Teams.

Do not add monetization filters or status labels that imply AdSense approval. Hide any filter with no meaningful items.

### Card content

Each Work card shows:
1. Approved image or explicit conceptual-art label.
2. Project name.
3. Category.
4. Accurate lifecycle/release state.
5. Short plain-language summary.
6. Two evidence-backed capability highlights.
7. View case study action.

A card does not need a Visit link. Keep the Visit link inside the card or detail page only when the external link gate is passed.

## 8. Canonical case-study page structure

Use `docs/REDESIGN_PORTFOLIO_CASE_STUDY_SPEC.md` and the two initial drafts as content sources. Proposed template:
1. Breadcrumb: Home → Work → Project.
2. Hero: product name, summary, category/status and approved cover.
3. Key facts: audience, product type and current state.
4. Problem / opportunity.
5. Product approach and workflow.
6. Feature highlights, distinguishing implemented from planned.
7. Technology stack grouped by system layer.
8. Architecture or data-flow diagram when verified and safe.
9. Screenshot/video gallery with captions and alt text.
10. Constraints, known limitations and development status.
11. External actions: Visit live product / Request licence / Request demo / Contact, according to the state model.
12. Related projects and return to Work.

Avoid publishing raw internal deployment details, secrets, private APIs, private repositories or candidate/customer data.

## 9. Visitor journeys

### Business buyer
Home → Services → Relevant service detail → Related Work case study → Contact / Project Brief.

### Technical buyer
Home → Work → Project detail → Technology/architecture evidence → Contact or verified public demo.

### Public tool user
Home or Products → Product card → Product detail/availability → Separate external product domain.

The agency site must not embed the separate application by default. Each product remains on its own domain and hosting.

### Private product buyer
Home → Products/Work → Sales-safe case study → Request licence / Request demo → Contact. Private repositories and internal materials stay private.

### Existing product user
Products → Product detail → Verified external product destination or support/contact route. Do not send users to a repository or expired preview in place of a real product URL.

## 10. SEO and navigation constraints

- Preserve the existing multi-page HTML architecture and current route behavior.
- Each case study requires a unique title, description, canonical URL, Open Graph image when approved and one H1.
- Use descriptive link labels and breadcrumbs.
- A private/internal project case study can be indexable only if the owner approves its public description and it contains no sensitive information.
- Keep legal pages noindex until approved.
- Sitemap additions occur only with implementation and owner publication approval.
- No external product URL becomes canonical for an agency case study; agency case-study URL remains canonical for the story.
- Use outbound links to the separate product domain with safe external-link behavior.

## 11. R4 acceptance criteria

- [ ] Work, Products, Services and Automation have distinct scopes.
- [ ] All 12 SDC-owned projects have a canonical Work record and proposed slug.
- [ ] Existing five Work and five Product routes are mapped and preserved.
- [ ] New seven Work routes have owner-approved content/status before implementation.
- [ ] Product catalogue contains only release-approved offerings and correct CTA states.
- [ ] Internal/private products do not appear publicly as free/live tools.
- [ ] A case study remains the canonical long-form project story.
- [ ] Visitor journeys are defined for business buyers, technical buyers, public users and private-product buyers.
- [ ] Navigation, breadcrumbs, metadata, sitemap and canonical handling are specified.
- [ ] R2 evidence/asset gaps are represented as open states and not filled with invented content.
- [ ] Owner approves the route map and product taxonomy before R5 prototypes and R7–R9 implementation.

## 12. Handoff and boundaries

R4 output feeds R5 visual concepts and R6 design acceptance. This specification does not create HTML pages, add routes, change navigation, alter sitemap/robots, modify product hosting or change any release audience. Implementation remains a later approved phase.

## 13. Existing index-page markup baseline — 9 December 2026

The current source markup was inspected in `work.html` and `products.html` (read-only). The proposed IA must account for these exact existing states before implementation.

### Current Work index

- Five project cards exist: STRIDETO, RegexLab, JotJSON, SiteIntel Pulse and Free AI Mixer.
- Source `data-status` labels: STRIDETO = live; RegexLab = live; JotJSON = live; SiteIntel Pulse = development; Free AI Mixer = development.
- Existing external actions: STRIDETO at `strideto.com`; RegexLab at its GitHub Pages URL; JotJSON at its GitHub Pages URL; SiteIntel Pulse links explicitly to a static showcase (the source copy says it is not the full scanner); Free AI Mixer has no external Visit link.
- The page explicitly says its CSS project preview compositions are illustrative, not screenshots of production interfaces.

### Current Products index

- Six cards exist: STRIDETO, RegexLab, JotJSON, SiteIntel Pulse, Free AI Mixer and Auto-Trading-Agent.
- Source `data-status` labels: STRIDETO / RegexLab / JotJSON = public; SiteIntel Pulse / Free AI Mixer = development; Auto-Trading-Agent = unavailable.
- The current Products detail directory contains five files (STRIDETO, RegexLab, JotJSON, SiteIntel Pulse and Free AI Mixer). Auto-Trading-Agent does not have a product detail route in the inspected directory.
- Existing public links currently appear in markup for STRIDETO, RegexLab, JotJSON and the SiteIntel static showcase.

### Reconciliation needed

- Owner has confirmed all 12 projects are SDC-owned. Current STRIDETO Work detail copy still says its agency relationship/contribution is not verified; update only in a future implementation increment to reflect owner-confirmed SDC ownership, while keeping exact contributor credits and the no-unmeasured-outcomes boundary.
- RegexLab and JotJSON README/markup reference public demos and current Work/Products source labels them live/public. However, the owner has not selected their future monetization/release track in the latest business-model decision. Preserve the current source evidence and ask the owner to confirm whether they remain public tools; do not assume AdSense or a private sales model.
- RepoHealth and Prompt Pilot are not yet present in the current Work or Products markup. Add proposed Work case-study routes/cards only after R2 case-study content, status and visual evidence are approved.
- Trade Intelligence Platform, DRF, API QuickTest, InterviewOS and Auto-Trading-Agent likewise need new Work records; no current Work cards are present in the inspected index.
- Auto-Trading-Agent already has an unavailable Products card. Keep it unavailable/private until the paid licence sales process and approved public overview are ready.
- No public product route or link should be added solely because a repository exists.

The current markup is a repository baseline, not proof of the currently deployed agency website state. External target URLs still need browser smoke checks.
