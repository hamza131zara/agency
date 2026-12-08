# SDC Redesign — Interaction & Motion Specification

**Status:** Proposed design/engineering constraints; final timings set in design phase after prototypes

## 1. Motion principles

Motion should communicate hierarchy, feedback, connection or state. It must not delay access to information, hijack scrolling, create disorientation or run continuously without user benefit.

## 2. Navigation

- Shared responsive navigation across public routes.
- Animated active-state underline/marker.
- Subtle hover and focus transitions.
- Meaningful icons only where they aid identification.
- Mobile menu uses clear open/close state, accessible button label and correct focus order.
- Do not use hover-only menus for essential navigation.
- Keep target sizes suitable for touch.

## 3. Scroll and section reveals

- Use restrained fade/translate reveals for content sections.
- Avoid hiding all page content until scripts execute.
- Essential content remains visible without animation support.
- Stagger related cards gently; avoid long sequential delays.
- Respect reduced motion and save user preference only if an approved preference mechanism exists.
- No scroll hijacking, forced horizontal scrolling or camera movement that controls the whole page.

## 4. Cards and controls

- Hover/focus can adjust elevation, border, image scale or icon position.
- Avoid large transforms that move surrounding content.
- Provide equivalent visible controls on touch screens.
- Loading/success/error states must be explicit.
- Interactive areas must use correct semantic controls, not click handlers on decorative containers.

## 5. Semantic iconography

Suggested icon roles:
- Work/portfolio: grid, panels or gallery.
- Project conversation: message/circle or comments.
- Project brief: clipboard/document.
- Software engineering: code/brackets.
- AI: brain-circuit/network.
- Blockchain: blocks/link/network.
- Creative: palette/pen tool.
- Marketing: chart/trend.
- E-commerce: shopping bag/cart.
- Scroll guidance: mouse/scroll indicator.
- External link: external-link icon.
- Preview: eye/scan/search.
- Download: download.
- Play demo: play-circle.
- Expand: maximize.
- Close: x/close.

Icon set must be consistent (e.g. Lucide) with consistent stroke weight, optical alignment and accessible names where icons are not decorative. Do not attach directional arrows to every CTA by default.

## 6. Dialogs and popups

- Use accessible dialog semantics.
- Label title/description.
- Initial focus and focus restoration.
- Escape behavior.
- Focus containment.
- Close control visible and touch-friendly.
- Mobile full-screen/sheet layout.
- Reduced-motion transition and no essential content hidden on failure.

## 7. 3D hero and spatial interactions

- Static/fallback state loads before optional 3D.
- Scene must have a clear purpose and concise text labels.
- 3D must not be required to use navigation or access service details.
- Limit GPU/texture cost and defer non-critical assets.
- Do not assume device can run WebGL.
- Keyboard/touch alternative must exist if objects are selectable.
- No uncontrolled rotation or forced pointer tracking.

## 8. Accessibility

- Honor `prefers-reduced-motion`.
- Keep focus visible.
- All interactive content available by keyboard and touch.
- No color-only state.
- No rapid flashing/strobing.
- Avoid persistent motion that cannot be paused.
- Test 200% zoom/reflow and screen-reader semantics.

## 9. Acceptance evidence

For each interactive pattern record:
- Intended user benefit.
- Trigger and state changes.
- Keyboard behavior.
- Touch behavior.
- Reduced-motion behavior.
- Failure/static fallback.
- Desktop/tablet/mobile screenshots.
- Performance impact and affected routes.
