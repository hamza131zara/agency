# SDC Redesign — Design System Specification

**Program:** SDC Portfolio Redesign (R0–R13)  
**Phase:** R3 — Brand & Design System  
**Version:** Draft 0.1  
**Status:** Proposed for owner review; not an implementation instruction  
**Prepared:** 9 December 2026

## 1. Purpose and scope

Define a reusable visual and interaction system for the SDC agency website before the visual prototype and application implementation phases.

The design system must:
- Preserve the owner-supplied SDC shield artwork and wordmark rules.
- Develop the existing multi-page HTML/CSS platform into a hybrid immersive digital studio experience.
- Support alternating dark/light content sections without fragmenting brand identity.
- Keep the site useful without 3D, animation, WebGL or client-side JavaScript.
- Support the Work / Projects portfolio and product case studies with real evidence, verified technology information and accurate release states.
- Work across desktop, tablet and mobile with consistent controls and accessible behavior.

This is a proposal. It does not edit the shared stylesheet or any application component.

## 2. Source baseline and decisions to preserve

### 2.1 Existing implementation baseline

The inspected shared stylesheet `assets/css/styles.css` currently defines:
- Warm ivory page background `#FCFAF6` and charcoal ink `#171B22`.
- Neutral line `#E7E4DE` and muted text `#626B78`.
- Brand blue `#4285F4`, red `#EA4335`, yellow `#FBBC04`, green `#34A853`.
- Accessible red text `#B3261E`.
- Manrope and DM Mono font families.
- A 1220px content max-width and 4px-based spacing values.
- Existing CSS-only service constellation, shared navigation, card, form, FAQ and footer patterns.

The existing CSS has component-level sage/olive values in addition to the shared brand tokens. R3 should audit and consolidate these rather than blindly changing the whole site.

### 2.2 Owner-approved brand artwork and color direction

The canonical artwork rules in `docs/VISUAL_DESIGN_3D_STANDARD.md` remain authoritative:
- Use the exact owner-supplied shield in `assets/brand/sdc-logo.webp`.
- Use the exact owner-supplied favicon in `assets/favicon.webp`.
- Preserve their aspect ratio and complete composition. Do not crop, redraw, recolor or substitute another shield.
- Keep the adjacent SOFTWARE / DAMAGE / CONTROL wordmark as HTML text.
- Use the approved SDC palette: blue `#4285F4`, red `#EA4335`, yellow `#FBBC04`, green `#34A853`, charcoal `#171B22`, white `#FFFFFF`, ivory `#FCFAF6`.
- Use darker red `#B3261E` for small text where the brighter artwork red would not meet contrast.

### 2.3 Typography decision requiring reconciliation

There is a documented difference between the current visual standard and the redesign roadmap:
- Existing shared CSS and `docs/VISUAL_DESIGN_3D_STANDARD.md` use **Manrope** for interface/body/headline and **DM Mono** for compact technical labels.
- The redesign master roadmap identifies **Arial Bold for headings/subheadings** and proposes **Inter for body/buttons**, pending final confirmation.

For R3, the proposed direction is:
- Headings: Arial Bold, as recorded in the redesign direction.
- Body/UI: Inter, as the proposed pairing, subject to owner confirmation.
- Technical micro-labels: DM Mono, retained only for metadata, build/version labels and compact technical annotations.

Do not migrate fonts or remove existing Manrope/DM Mono until the owner approves the R3 typography sample. The owner's phrase "font spacing 195" remains unresolved; no letter-spacing value or unit is inferred from it.

## 3. Visual direction

**Direction:** Hybrid Immersive Digital Studio.

The site should combine a confident engineering identity with a refined, editorial portfolio presentation:
- Precise typography, strong spacing and restrained composition.
- A purposeful 3D/spatial hero that explains SDC's service ecosystem.
- Alternating light and dark sections to create hierarchy and pacing.
- Product visuals and screenshots as the main proof, not decorative stock imagery.
- Functional glass-like surfaces only where they improve layer separation and readability.
- Selective 3D on the homepage and relevant feature moments; avoid 3D everywhere.
- Clear calls to action and status labels; avoid excessive arrows, generic glyphs or ornamental UI.

Do not turn the agency website into a generic SaaS dashboard. It is a multi-page digital studio and portfolio platform.

## 4. Color tokens — proposed semantic mapping

Use the existing SDC palette, but assign it semantic roles so individual pages do not invent new brand colors.

| Token | Proposed value | Usage |
|---|---|---|
| `--sdc-ink` | `#171B22` | Primary dark surface, main text on light surfaces |
| `--sdc-paper` | `#FCFAF6` | Default light section background |
| `--sdc-white` | `#FFFFFF` | Raised/light card surface and reversed text |
| `--sdc-muted` | `#626B78` | Secondary text after contrast check |
| `--sdc-line` | `#E7E4DE` | Light theme dividers and borders |
| `--sdc-blue` | `#4285F4` | Focus, selected states and restrained interaction accent |
| `--sdc-red` | `#EA4335` | Brand accent artwork and large-area accents only |
| `--sdc-red-text` | `#B3261E` | Accessible red text/action treatment |
| `--sdc-yellow` | `#FBBC04` | Primary accent, selected emphasis and visual anchor |
| `--sdc-green` | `#34A853` | Success/verified state only, with text/icon support |
| `--sdc-dark-surface` | `#202630` | Proposed raised dark cards, subject to contrast review |
| `--sdc-dark-line` | `#3A424D` | Proposed border on dark sections, subject to contrast review |

### Color usage rules

- Do not use all four brand colors at equal strength in one component. One dominant color and one supporting accent are usually enough.
- Blue is preferred for keyboard focus and links where the background supports accessible contrast.
- Red should not become the default body-text color; use the darker approved text red for small text.
- Yellow can identify a primary highlight, selected state or active data point; do not use it for long body text.
- Green means verified/success, never generic decoration.
- Status must always include visible text or an icon plus text; color alone is insufficient.
- Dark and light section text must pass contrast checks in default, hover, focus, disabled and active states.
- Avoid low-contrast glass blur over complex images. Put text on a stable opaque or sufficiently solid surface.

### 4.1 Initial color-contrast calculation

The following ratios were calculated from the flat, opaque sRGB token values using the WCAG relative-luminance contrast formula. They are an initial token check only; rendered components still need testing for all font sizes, hover/focus states, opacity, borders and backgrounds.

| Foreground / background | Contrast | Initial use guidance |
|---|---:|---|
| Charcoal `#171B22` on ivory `#FCFAF6` | 16.56:1 | Strong body-text pairing |
| Charcoal `#171B22` on white `#FFFFFF` | 17.27:1 | Strong body-text pairing |
| Muted `#626B78` on ivory | 5.17:1 | Suitable for normal-size secondary text |
| White `#FFFFFF` on charcoal | 17.27:1 | Strong reversed body-text pairing |
| Yellow `#FBBC04` on charcoal | 10.11:1 | Strong accent text on dark |
| Brand blue `#4285F4` on charcoal | 4.85:1 | Meets normal-text threshold on this exact dark token |
| Brand blue `#4285F4` on white | 3.56:1 | Not suitable for normal-size text; use a darker text-blue |
| Brand blue `#4285F4` on raised dark `#202630` | 4.27:1 | Not suitable for normal-size text |
| Bright red `#EA4335` on ivory | 3.76:1 | Use as a large accent, not normal-size text |
| Accessible red `#B3261E` on ivory | 6.27:1 | Preferred red text on light backgrounds |
| Green `#34A853` on white | 3.06:1 | Reserve for icons/large indicators; not normal-size text |
| Dark blue `#1D4ED8` on white | 6.70:1 | Proposed accessible link/text blue |
| Dark green `#166534` on white | 7.13:1 | Proposed accessible success text on light |
| Charcoal on yellow | 10.11:1 | Strong primary-accent button pairing |

Proposed semantic text-only tokens:
- `--sdc-blue-text: #1D4ED8` for links/text on light surfaces.
- `--sdc-green-text: #166534` for success text on light surfaces.
- `--sdc-red-text: #B3261E` for warning/error text on light surfaces.

Keep the original brighter blue/red/green in the owner-supplied logo and large graphic accents. Do not recolor the supplied shield to make its artwork conform to text contrast. On dark raised surfaces, recalculate every token pairing; the same brand color can pass on `#171B22` and fail on `#202630`.

These calculations do not constitute full WCAG conformance or a manual visual review.

## 5. Typography system — proposed scale

The following scale is a starting proposal for design mockups, not final CSS until the font decision is approved.

| Style | Proposed desktop range | Proposed mobile range | Usage |
|---|---:|---:|---|
| Display | 64–88px | 42–56px | Homepage hero only |
| H1 | 48–64px | 36–44px | Page title |
| H2 | 36–48px | 30–36px | Major section heading |
| H3 | 24–30px | 22–26px | Card/detail heading |
| H4 | 18–22px | 18–20px | Subsection |
| Body large | 17–19px | 16–18px | Intro/lead copy |
| Body | 15–16px | 15–16px | Main text |
| Small | 12–14px | 12–14px | Supporting copy |
| Micro label | 9–11px | 10–11px | Metadata only; use sparingly |

Principles:
- Use responsive `clamp()` values only after screenshot validation at 320, 390, 768, 1024, 1440 and 1920px.
- Use readable line-height; do not compress paragraph text to fit an aesthetic.
- Keep long-form case-study line length controlled (roughly 60–75 characters where practical).
- Use letter spacing sparingly. Do not infer the unresolved "195" direction.
- Avoid all-caps microcopy for essential information or long status descriptions.

## 6. Layout and spacing tokens

Use a consistent 4px base grid.

| Token | Value | Common use |
|---|---:|---|
| `--space-1` | 4px | Icon/text micro-gap |
| `--space-2` | 8px | Compact component gap |
| `--space-3` | 12px | Form/control gap |
| `--space-4` | 16px | Default component spacing |
| `--space-5` | 20px | Card inner gap |
| `--space-6` | 24px | Card/section sub-gap |
| `--space-8` | 32px | Small layout gap |
| `--space-10` | 40px | Medium section gap |
| `--space-12` | 48px | Large component gap |
| `--space-16` | 64px | Section rhythm |
| `--space-20` | 80px | Hero/major section separation |
| `--space-24` | 96px | Wide desktop section rhythm |

Proposed layout:
- Content max width: 1220px (retain current shared token unless R1/R3 evidence supports a change).
- Standard desktop gutters: 40px.
- Tablet gutters: 30px.
- Mobile gutters: 18px.
- Reading width: 720–780px for long-form case studies.
- Portfolio grid: 3 columns at wide desktop, 2 columns at tablet/compact desktop, 1 column on narrow phones; validate actual card content rather than fixed device labels.
- Case-study media should reserve its aspect ratio before loading.

## 7. Surface, border and depth system

Use restrained geometry:
- Small radius: 2–4px for sharp editorial panels and primary buttons.
- Medium radius: 8px for controls and image frames.
- Large radius: 14px for dialogs or spacious panels only where needed.
- Borders: one-pixel neutral separators before shadows.
- Shadows: subtle and directional; do not use multiple heavy glass shadows on every card.
- Glassmorphism: use only for navigation/overlay layers where content remains readable; do not make core case-study copy translucent.
- Avoid a different border radius or shadow language on every section.

## 8. Component inventory and behavior

R3 should design and document variants for each shared component before implementation.

### Global shell
- Header / logo lockup.
- Primary navigation and mobile navigation.
- Breadcrumbs.
- Footer.
- Primary/secondary/tertiary CTA.
- Skip link and focus treatment.

### Content
- Page hero (light and dark).
- Section heading and eyebrow label.
- Editorial two-column content block.
- Technology stack group.
- Feature list / capability grid.
- Process steps.
- Quote/testimonial pattern only when approved and genuine.
- FAQ details/summary pattern.

### Portfolio
- Project card with title, category, lifecycle status, real screenshot/approved concept, concise summary and View case study.
- Case-study hero with optional external Visit action.
- Screenshot gallery with captions and responsive image behavior.
- Technology stack grouped by layer.
- Evidence note / limitations section.
- Related project card.
- Case-study CTA for public, internal and private products.

### State and utility
- Release status label.
- Verified/documented/planned evidence label (internal by default; show only where it clarifies the claim).
- Filter chip, search input, result count and empty state.
- Modal/dialog with focus management.
- Loading, success, warning, error and disabled states.

Every control must use the correct semantic HTML element. Decorative surfaces are not made clickable unless the entire surface is a valid, labelled action and remains accessible by keyboard.

## 9. Portfolio and case-study visual rules

The agency portfolio is not the product application. Each project case study:
- Lives on the agency domain.
- Uses approved screenshots from the independently deployed product.
- Describes verified features and actual technologies.
- Displays the current project status.
- Separates measured outcomes from intended value.
- Links to the separate product domain only after release and workflow verification.
- Does not expose private repositories, private product assets, customer data or internal admin interfaces.

Specific initial candidates:
- **STRIDETO:** current brand cover and logo candidates exist in the product repository; the old UI screenshots still show former EduRozgaar branding and must be replaced by fresh current-product captures.
- **RepoHealth:** README screenshots show the scanner and reporting UI. The project is currently owner-reported internal use; do not style the agency card as Public Free or add a public Visit CTA until its public-access/intent decision is resolved.
- **Private products:** use a sales/inquiry layout with approved high-level imagery only; no public download or source action.

Do not invent product screenshots. Use a visibly labelled conceptual composition only when the real interface is not yet available.

## 10. Iconography

- Use one consistent line icon family (Lucide is the current codebase pattern).
- Keep stroke weight, optical size and baseline consistent.
- Use domain-specific icons: code, brain-circuit, blocks, palette, trending-up, shopping-bag, briefcase, database, shield-check and workflow.
- Avoid emoji and Unicode glyphs as navigation icons.
- Do not add directional arrows to every action; use arrows only for movement or navigation direction.
- Icon-only controls require accessible names and visible focus.
- Pair status colors with text.

## 11. Motion and spatial design

R3 visual prototypes should respect the interaction specification:
- Motion explains hierarchy, state, connection or spatial relationships.
- Keep CSS/WAAPI motion as the default. Introduce a 3D engine only when an interaction genuinely requires it.
- Use a static-first hero, then enhance with a small number of spatial layers.
- No scroll hijacking, forced parallax, perpetual orbit rotation or pointer-chasing.
- Pause any decorative continuous movement on hover/focus and disable it for reduced-motion.
- Keep service nodes, project cards and section text as HTML; do not put essential information only inside canvas.
- Avoid loading a heavy model before the first screen has usable content.
- Use image/video placeholders with fixed aspect ratios to avoid layout shift.

The current CSS-only service constellation is a baseline. R3 may refine its visual geometry and lighting but must preserve the semantic links, exact SDC shield asset and static fallback.

## 12. Responsive behavior

Design every component in at least:
- 320px narrow phone.
- 390px common phone.
- 768px tablet.
- 1024px compact desktop/tablet landscape.
- 1440px desktop.
- 1920px wide desktop.

Rules:
- Mobile is a first-class design, not a squeezed desktop layout.
- No essential action depends on hover.
- Keep primary CTAs visible and separated.
- Stack case-study media and copy vertically on mobile.
- Use full-screen or bottom-sheet preview modal on phones.
- Avoid horizontal carousels for critical content unless controls, keyboard access and touch behavior are clear.
- Reflow technology tags instead of truncating them.
- Provide image captions and alt text; do not embed readable content in screenshots only.

## 13. Accessibility and quality gates

- Semantic HTML landmarks and heading order.
- WCAG 2.2 AA target for text and interactive contrast, subject to manual verification.
- Visible focus indicators and keyboard navigation.
- Touch targets sized for comfortable use.
- Modal focus containment, Escape handling and restoration.
- Reduced-motion support and static fallback.
- 200% zoom and reflow review.
- Screen-reader and manual keyboard checks.
- Automated axe and responsive Playwright checks remain useful but are not sufficient alone.
- Do not rely on color, motion or iconography alone to communicate a state.

## 14. Decisions and open items for owner review

| Decision | Current proposal/evidence | State |
|---|---|---|
| Overall direction | Hybrid Immersive Digital Studio | Previously selected; retain |
| SDC logo | Exact supplied shield and HTML wordmark | Approved canonical asset |
| Brand palette | Existing SDC blue/red/yellow/green + charcoal/white/ivory | Approved in existing visual standard |
| Section theme | Alternating light/dark sections | Previously selected |
| Heading font | Arial Bold | Recorded in redesign roadmap; reconcile against older Manrope standard |
| Body font | Inter | Proposed, owner confirmation needed |
| Existing UI font | Manrope + DM Mono | Current CSS/older visual standard |
| Font spacing "195" | Meaning and unit unclear | Unresolved; do not infer |
| Border radius | Mostly sharp 2–8px with selective 14px | Proposal |
| Glassmorphism | Selective, nonessential surface depth | Proposal |
| 3D strategy | CSS-first spatial hero with progressive enhancement | Proposal |
| Case-study cover asset | Strideto official OG cover as candidate | Owner asset approval pending |
| RepoHealth access state | Internal use reported; public Pages deployment evidence exists | Owner security/release decision pending |

## 15. R3 deliverables and acceptance

R3 is accepted when:
- [ ] Owner approves typography (heading/body/technical label) and resolves the spacing note.
- [ ] Design tokens and semantic colors are accepted with contrast evidence.
- [ ] Component variants are documented for the global shell, cards, filters, forms, dialogs and portfolio case studies.
- [ ] Icon family and interaction states are consistent.
- [ ] Light/dark section rules and brand artwork usage are accepted.
- [ ] 3D/static fallback, motion and reduced-motion behavior are documented.
- [ ] Responsive design samples cover all primary component types.
- [ ] R2 asset and release-state limitations are represented honestly.
- [ ] No production CSS or page code is changed by R3 specification-only work.

R3 outputs feed R4 information architecture and R5 prototype explorations. Implementation is not authorized by this design-system draft; final owner acceptance is recorded at R6.
