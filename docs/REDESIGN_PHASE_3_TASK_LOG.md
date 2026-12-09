# SDC Redesign R3 — Brand & Design System Task Log

**Phase:** R3 — Brand & Design System  
**Branch:** `docs/redesign-r2-sdc-product-portfolio-model`  
**Status:** Draft specification prepared; owner design decisions and visual samples remain pending  
**Date opened:** 9 December 2026

## Phase objective

Create the reusable design foundation for the SDC hybrid immersive digital studio website: semantic brand tokens, typography, responsive layout, surfaces, components, iconography, motion, accessibility and project case-study presentation.

R3 is a design/documentation phase. It does not authorize stylesheet, page, asset or production changes. Final design acceptance is recorded in R6.

## Step register

| Step | Task | Status | Evidence / note |
|---|---|---|---|
| R3.0.1 | Inspect existing shared CSS and canonical brand/design documentation | Complete | `assets/css/styles.css`, `docs/VISUAL_DESIGN_3D_STANDARD.md`, interaction and responsive specs inspected |
| R3.0.2 | Record existing semantic color and spacing tokens | Complete | Ivory/charcoal, SDC blue/red/yellow/green, line/muted, 4px spacing |
| R3.0.3 | Reconcile current typography baseline with redesign target | Partial | Current Manrope + DM Mono conflicts with roadmap Arial Bold headings / proposed Inter body; owner typography decision required |
| R3.0.4 | Draft semantic color, typography, spacing and surface system | Complete — proposed | `docs/REDESIGN_DESIGN_SYSTEM_SPEC.md` |
| R3.0.5 | Define global shell and component inventory | Complete — proposed | Header, navigation, hero, cards, forms, dialogs, project gallery, case study and status patterns |
| R3.0.6 | Define 3D, motion, reduced-motion and static fallback rules | Complete — proposed | Builds on existing `REDESIGN_INTERACTION_MOTION_SPEC.md` and 3D standard |
| R3.0.7 | Define portfolio/case-study visual states by release audience | Complete — proposed | Public-live, internal-use, private/licensed, in-development and unverified distinctions |
| R3.0.8 | Produce light/dark/desktop/tablet/mobile visual samples | Pending | R5 visual concept/prototype work |
| R3.0.9 | Obtain owner approval for heading/body fonts and font-spacing note | Pending | "font spacing 195" remains unresolved; do not infer unit/value |
| R3.0.10 | Obtain owner approval for final tokens and component variants | Pending | Design review required |
| R3.0.11 | Record R3 design-system acceptance and handoff to R4/R5 | Pending | Requires owner decision and prototype-ready evidence |

| R3.0.12 | Calculate initial contrast ratios for proposed brand text/background pairs | Complete — initial calculation only | Added table to design-system spec; rendered-component and state testing remain pending |

## Decisions carried into R3

- Visual direction: Hybrid Immersive Digital Studio.
- Page theme: alternating light/dark sections, not unrelated theme palettes per page.
- Logo: retain exact owner-supplied SDC shield artwork and HTML wordmark; no substitute logo/monogram.
- Brand palette: `#4285F4`, `#EA4335`, `#FBBC04`, `#34A853`, `#171B22`, `#FFFFFF`, `#FCFAF6`; use `#B3261E` for accessible small red text.
- Typography: Arial Bold headings recorded in the redesign roadmap; Inter is proposed body/UI. Current code and older canonical visual doc still use Manrope and DM Mono. Do not change CSS until owner resolves the conflict.
- Motion: purposeful and reduced-motion aware; no scroll hijacking or forced camera movement.
- 3D: static-first, progressive enhancement, and HTML content remains usable without WebGL.
- Portfolio: authentic approved screenshots; never substitute invented dashboards or old product screenshots.
- Responsive: 320, 390, 768, 1024, 1440 and 1920px design reference widths.

## R2 dependencies that remain open

R2 is not marked complete:
- Current STRIDETO public workflow smoke test and fresh screenshots.
- RepoHealth internal-use/public Pages access-control decision and deployed-content review.
- Approval for Strideto case-study use of its OG brand cover/logo.
- Owner confirmation of Strideto contributor-credit spelling discrepancy.
- Live domain/hosting/deployed SHA for the rest of the portfolio.

R3 may propose the shared visual system while these evidence tasks are pending, but no design sample may present an unverified product state as real or public-live.

## R3 acceptance checklist

- [ ] Typography and spacing confirmed by owner.
- [ ] Semantic colors meet contrast requirements.
- [ ] Design tokens work in both light and dark contexts.
- [ ] Primary components have default, hover, focus, active, disabled and loading states where relevant.
- [ ] Mobile and keyboard behavior is specified.
- [ ] Reduced-motion and static 3D fallback are specified.
- [ ] Project cards clearly separate ownership, release audience and public availability.
- [ ] Case-study imagery and brand asset use has approval.
- [ ] Owner signs off before moving the accepted design to R6 and implementation planning.

## R3 / R4 planning checkpoint — 9 December 2026

The R3 design-system draft is prepared. R4 information architecture planning has also started in parallel because the existing route tree and R2 case-study content model provide sufficient evidence to propose the page hierarchy. This does not mark R3 accepted, R2 complete or authorize implementation.

R4 documents:
- `docs/REDESIGN_INFORMATION_ARCHITECTURE_SPEC.md`
- `docs/REDESIGN_PHASE_4_TASK_LOG.md`

R3 typography and token approvals remain pending. R4 route and Product catalogue acceptance remains pending.
