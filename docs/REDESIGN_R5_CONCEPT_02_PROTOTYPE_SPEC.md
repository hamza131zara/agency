# SDC R5 — Concept 02 Interactive Prototype Review Specification

**Status:** Prototype implementation prepared for owner review  
**Selected visual:** Concept 02 — Editorial Systems  
**Canonical brief mapping:** Concept A — Editorial Engineering Studio  
**Base:** 84e882422808ca677f6800dba1f770849fc025a4  
**Selected Canva visual:** https://canva.link/p6hxxio6uz2zcgw  
**Canva design ID:** DAHdMKIc1GE

## 1. Selection and source alignment

The owner selected **Concept 02 — Editorial Systems** from the concept chooser. The formal R5 visual brief names its typography-led, ivory-first editorial direction **Concept A — Editorial Engineering Studio**. These labels refer to the same selected design intent for implementation. The mapping is recorded explicitly because the earlier concept chooser used a different numbering/label set from the canonical brief.

The Canva concept is used as a composition reference only. Its generated text contained placeholder fragments and incomplete service coverage; those generated names, testimonial-like text and filler labels are not used. The prototype uses verified SDC service names and evidence-governed project descriptions instead.

## 2. Visual decisions

- Ivory (#FCFAF6) editorial hero with oversized bold typography and a concise proposition.
- Exact canonical SDC shield image at assets/brand/sdc-logo.webp; live HTML wordmark; no crop, recolor or substitution.
- Approved SDC palette only: charcoal, ivory, white, blue, red, yellow, green and accessible semantic text variants.
- Alternating sequence: ivory hero, charcoal services, ivory selected work, charcoal product availability, ivory approach, yellow contact CTA, charcoal footer.
- Asymmetric hero layout with CSS-only abstract dimensional engineering artwork.
- Abstract artwork is explicitly labelled conceptual and is not presented as a product screen, screenshot or measured visualization.
- Typography remains isolated to the prototype: Arial Bold headings, Inter body/UI, DM Mono technical labels. The shared site typography is not migrated. The unresolved "font spacing 195" note is not interpreted.

## 3. Content model and publication boundaries

Homepage hierarchy:
1. Shared brand lockup and navigation.
2. Editorial hero and two clear actions.
3. Six service divisions with direct existing service routes.
4. Five existing Work project records, with true statuses and no invented visuals.
5. Product ecosystem availability summary.
6. Four-step approach preview.
7. Contact CTA and footer with legal draft state visible.

The preview includes the five implemented Work records: STRIDETO, RegexLab, JotJSON, SiteIntel Pulse and Free AI Mixer. Project cards are text-led. A native dialog provides the project summary, release/evidence note and existing case-study route. It does not include a fake screenshot or unapproved external product link.

- STRIDETO: owner-reported Public Live; independent current workflow smoke test and fresh current-brand UI screenshots remain pending. No external Visit CTA.
- RegexLab and JotJSON: existing source/markup references public browser tools; future release/monetization model remains an owner decision.
- SiteIntel Pulse: In Development; public static showcase is not the full scanner.
- Free AI Mixer: In Development; no hosted public application or working generation API endpoint is confirmed.
- RepoHealth is omitted from public product/work preview content pending the internal-use publication and access-control decision. No public CTA is added.
- Auto-Trading-Agent and other gated/private products are not represented as purchasable, installable or downloadable.

The page does not invent metrics, testimonials, client logos, awards, delivery outcomes or live integrations.

## 4. Interaction map

| Interaction | Trigger | Keyboard/touch behavior | Reduced-motion/fallback |
|---|---|---|---|
| Mobile navigation | Menu button | Native button; expanded state; first link receives focus; Escape closes and returns focus | No animated dependency; links remain ordinary anchors |
| Work filters | All / Existing references / In development | Buttons expose aria-pressed; visible card count updates in an aria-live region | Content remains visible without JavaScript; filters progressively enhance |
| Project quick view | Quick view button | Native dialog; focus enters; Escape closes; focus returns to trigger; detail link remains available | Reduced-motion removes transitions; case-study links are available outside the dialog |
| Section reveal | Content enters viewport | Not a control and does not affect focus order | Uses IntersectionObserver only when supported and motion is allowed; content remains available when motion is reduced |
| Navigation/CTA | Anchor activation | Standard semantic links | Works without JavaScript |

## 5. Responsive behavior

The prototype is intended for review at 320, 390, 768, 1024, 1440 and 1920px. Service cards collapse from three to two to one column; Work cards become a single column; product summaries stack; navigation becomes a keyboard/touch menu; the dialog becomes a mobile bottom sheet. No essential copy or action depends on hover.

## 6. Technical and release scope

- Dedicated page: r5-prototype.html (noindex/nofollow and excluded from sitemap).
- Dedicated CSS and JS only; current homepage markup, shared stylesheet, shared JS, route pages and back-end form logic are untouched.
- No new framework, WebGL engine, JavaScript dependency, API, analytics, authentication, storage, form submission or product hosting integration.
- All page destinations are existing local routes.
- No production deployment or merge is part of this prototype preparation.
- The normal production homepage remains root index.html for side-by-side comparison.

## 7. Review and acceptance checklist

- [ ] CI validate passes on the exact prototype branch/PR head.
- [ ] Playwright checks pass for page structure, mobile navigation, filters, dialog, reduced motion and no overflow.
- [ ] 320/390/768/1024/1440/1920 screenshot review completed.
- [ ] Manual keyboard and screen-reader review completed.
- [ ] Visual comparison with the selected Canva concept completed by owner.
- [ ] Owner approves typography, spacing, copy and final section composition.
- [ ] R6 design acceptance pack prepared after review.

Automated checks are not a substitute for manual contrast, keyboard and screen-reader review or final owner acceptance.
