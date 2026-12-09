# SDC Redesign R4 — Information Architecture & Conversion Journeys Task Log

**Phase:** R4 — Information Architecture & Conversion Journeys  
**Branch:** `docs/redesign-r2-sdc-product-portfolio-model`  
**Status:** Draft specification prepared; owner approval pending  
**Date opened:** 9 December 2026

## Phase objective

Define the visitor-facing structure, page relationships, navigation, project routes, product availability taxonomy and conversion journeys for the SDC multi-page agency site.

R4 is a planning/design phase. It does not create or change application routes, navigation, metadata, sitemap or production behavior.

## Step register

| Step | Task | Status | Evidence / note |
|---|---|---|---|
| R4.0.1 | Inspect existing route hierarchy and Work/Products detail pages | Complete | Existing five Work pages and five corresponding Product pages confirmed |
| R4.0.2 | Reconcile Services, Work, Products and Automation scope | Complete — proposed | See `REDESIGN_INFORMATION_ARCHITECTURE_SPEC.md` |
| R4.0.3 | Map all 12 SDC-owned projects to canonical Work slugs | Complete — proposed | Preserves existing five Work routes; proposes seven additional routes |
| R4.0.4 | Define Product release model and CTA state taxonomy | Complete — proposed | Public Live, Internal Use, Private/Licensed, Private Employer Service, Proof of Concept, In Development, Unverified, Research/Internal |
| R4.0.5 | Define Work filters and card information | Complete — proposed | Category, status and audience filters; CTA conditional on verified external URL |
| R4.0.6 | Define canonical case-study page sequence | Complete — proposed | Reuses R2 case-study spec and first two project drafts |
| R4.0.7 | Define business, technical, public-tool and private-product visitor journeys | Complete — proposed | Included in IA specification |
| R4.0.8 | Validate all slugs against current routes and collisions | Partial | Existing five route names confirmed; seven new slugs require route/canonical/metadata validation during implementation |
| R4.0.9 | Obtain owner acceptance of route map and Products taxonomy | Pending | No new routes or product availability claims should be implemented before review |
| R4.0.10 | Handoff accepted IA to R5 concepts and R6 design acceptance | Pending | Depends on owner approval and continued R2 evidence closure |

## Key proposed decisions

- Work contains one canonical long-form case study for each SDC-owned project.
- Products is an availability/release catalogue, not a duplicate of Work.
- Services sells agency capabilities and custom engagements.
- Automation describes agency automation practice and approved customer-facing automation offerings, not an alternate product directory.
- RepoHealth is Internal Use; no public product CTA until the Pages/public-access issue and public-release decision are resolved.
- STRIDETO is owner-reported Public Live; Visit CTA remains pending independent URL/workflow verification.
- Private/licensed Auto-Trading-Agent uses a Request a licence / Contact path. Private InterviewOS remains proof-of-concept/in-development until the owner approves a safe sales scope.
- RegexLab, JotJSON, Trade Intelligence Platform, DRF and API QuickTest release tracks remain pending.

## R4 acceptance checklist

- [ ] Owner approves distinct Work / Products / Services / Automation roles.
- [ ] Owner approves all 12 Work case-study routes/slugs.
- [ ] Owner approves Product catalogue inclusion and release labels.
- [ ] Navigation and breadcrumbs preserve existing behavior.
- [ ] SEO metadata, canonical and sitemap strategy is documented.
- [ ] External product CTAs are gated by current URL/workflow proof.
- [ ] Private/internal products have no accidental public availability claim.
- [ ] R5 visual concepts reflect the accepted page map.

## Constraints

R2 remains open for current product smoke tests, current screenshots, asset approval, RepoHealth access-control decision and remaining domains/hosting. R4 may prepare the route plan, but implementation must not fabricate missing evidence or mark those products public.

## Current Work / Products markup audit — R4.0.11, 9 December 2026

| Step | Task | Status | Evidence / note |
|---|---|---|---|
| R4.0.11 | Inspect current `work.html` card IDs, data-status values and outbound CTAs | Complete | Five cards: STRIDETO/RegexLab/JotJSON marked live; SiteIntel/Free AI Mixer marked development; source links recorded in R4 spec |
| R4.0.12 | Inspect current `products.html` card IDs, data-status values and detail routes | Complete | Six cards: STRIDETO/RegexLab/JotJSON public; SiteIntel/Free AI Mixer development; Auto-Trading-Agent unavailable; five product detail files |
| R4.0.13 | Record current illustrative preview disclaimer | Complete | Work page states its mockups are illustrative, not production screenshots |
| R4.0.14 | Identify owner/status language needing reconciliation | Complete | STRIDETO current Work detail still says owner relationship/contribution unverified despite later owner confirmation; RegexLab/JotJSON public demo labels need business-model confirmation |
| R4.0.15 | Change any app markup, route, card status or CTA | Not started / out of scope | R4 is planning only; no application files changed |

## R4 → R5 handoff — 9 December 2026

PR #61 merged the approved R3/R4 specifications and the initial R2 evidence package. R5 opened on a dedicated branch with `REDESIGN_VISUAL_CONCEPT_BRIEF.md` and `REDESIGN_PHASE_5_TASK_LOG.md`.

R4 remains a proposed information architecture pending owner acceptance of the route map/release taxonomy; the merge of its documentation records is not a claim that new routes or navigation have been implemented. The R5 visual concept brief uses the current Work/Products markup as a baseline and calls for concept selection before any prototype build.
