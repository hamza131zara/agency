# SDC Redesign R5 — Visual Concepts & Prototype Task Log

**Phase:** R5 — Visual Concepts & Prototype  
**Branch:** `docs/redesign-r5-visual-concepts`  
**Status:** Open — exploration brief prepared; visual concepts and prototype not started  
**Opened:** 9 December 2026  
**Base:** `main` at `84e882422808ca677f6800dba1f770849fc025a4`

## Phase objective

Explore three distinct visual directions for the SDC hybrid immersive digital studio website, select one with the owner, and build a focused responsive interactive homepage prototype that demonstrates the selected direction.

## Step register

| Step | Task | Status | Evidence / notes |
|---|---|---|---|
| R5.0.1 | Verify PR #61 merge and main baseline | Complete | PR #61 merged as `84e882422808ca677f6800dba1f770849fc025a4`; exact-head validate, browser/accessibility and automation-sandbox all passed |
| R5.0.2 | Review approved R3 design system and R4 IA | Complete | `REDESIGN_DESIGN_SYSTEM_SPEC.md`, `REDESIGN_INFORMATION_ARCHITECTURE_SPEC.md` |
| R5.0.3 | Define three distinct visual exploration directions | Complete — written brief | `REDESIGN_VISUAL_CONCEPT_BRIEF.md`; image explorations still pending |
| R5.0.4 | Capture/attach visual source references and generate three visual explorations | Pending | Needs Product Design Work image generation; don't substitute prose directions for actual images |
| R5.0.5 | Owner reviews the three visual results and selects or requests revision | Pending | Do not build before a specific visual selection |
| R5.0.6 | Confirm typography choice or prototype fallback strategy | Pending | Manrope/DM Mono vs Arial Bold/Inter conflict; "font spacing 195" unresolved |
| R5.0.7 | Build focused interactive homepage prototype from selected visual | Pending | Separate implementation branch after selection |
| R5.0.8 | Add responsive 320/390/768/1440 screenshots and interaction evidence | Pending | At least 320/390/768/1440 review widths |
| R5.0.9 | Test keyboard/touch/reduced-motion and static fallback | Pending | Automated and manual review |
| R5.0.10 | Record prototype feedback and prepare R6 acceptance pack | Pending | R6 requires owner review; R5 completion does not equal final design acceptance |

## Three directions in brief

- **Editorial Engineering Studio:** typography-led, spacious, technical/editorial.
- **Spatial Digital Studio:** purposeful service constellation and progressive-enhancement 3D.
- **Product & Portfolio Atlas:** project evidence and case-study previews lead the hierarchy.

All directions preserve the exact SDC shield, approved palette, multi-page site structure, accessibility behavior and current project release boundaries. See `REDESIGN_VISUAL_CONCEPT_BRIEF.md`.

## Dependencies and safeguards

- No live URL smoke test has been completed for STRIDETO or RepoHealth in this environment. Preserve owner-reported states and mark independent verification pending.
- STRIDETO existing responsive captures are obsolete; the official current OG image is only a brand-cover candidate and is not a UI screenshot.
- RepoHealth is owner-reported internal use, but its source and Pages workflow publicly expose a GitHub Pages application by default. Its access-control decision remains pending.
- Do not show RepoHealth as a public product or give it a public CTA.
- Do not add an external Visit CTA to STRIDETO until its domain and key user workflows pass a recorded smoke test.
- Do not invent metrics, client logos, testimonials, product screenshots, live integrations or technology usage.
- Keep product hosting, domains, data stores, authentication and advertising separate from the agency site.
- The R5 prototype is a preview only. Production release is not part of this phase.

## Acceptance checklist

- [ ] Three visual concepts generated as separate images.
- [ ] Owner selects one concept or requests revision.
- [ ] Typography decision resolved or deliberately isolated as a prototype variable.
- [ ] One interactive homepage prototype implemented from the selected image.
- [ ] Responsive and accessibility evidence recorded.
- [ ] Owner reviews prototype and all known limitations.
- [ ] R6 handoff pack is complete.
