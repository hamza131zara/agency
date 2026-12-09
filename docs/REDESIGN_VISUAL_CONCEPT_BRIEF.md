# SDC Redesign R5 — Visual Concept Exploration Brief

**Program:** SDC Portfolio Redesign (R0–R13)  
**Phase:** R5 — Visual Concepts & Prototype  
**Version:** Draft 0.1  
**Status:** Brief ready; visual exploration and concept selection pending  
**Prepared:** 9 December 2026  
**Source baseline:** `main` at merge commit `84e882422808ca677f6800dba1f770849fc025a4`

## 1. Target and intended outcome

**Target:** Software Damage Control (SDC) agency website, starting with the homepage visual direction and a selected interactive homepage prototype.

**Product surface:** Responsive multi-page agency website. Existing repository uses static HTML, shared CSS and JavaScript. Preserve that architecture unless later evidence justifies a change.

**Primary audiences:**
- Business owners and decision-makers evaluating software/AI/web3/commerce services.
- Technical buyers and engineering leads looking for credible project evidence.
- Visitors exploring SDC-owned tools and case studies.
- Prospective customers who need a clear route to submit an inquiry or project brief.

**Primary visitor outcome:** Understand what SDC does, see credible evidence of its work, distinguish agency services from separately hosted products, and know the right next action.

## 2. Existing approved constraints

All visual explorations must preserve these constraints from the merged R3/R4 specifications:

### Brand
- Keep the exact owner-supplied SDC shield at `assets/brand/sdc-logo.webp` and favicon at `assets/favicon.webp`.
- Do not redraw, crop, recolor or replace the shield.
- Keep SOFTWARE / DAMAGE / CONTROL as live HTML wordmark text.
- Approved palette: blue `#4285F4`, red `#EA4335`, yellow `#FBBC04`, green `#34A853`, charcoal `#171B22`, white `#FFFFFF`, ivory `#FCFAF6`; use accessible semantic text colors as defined in R3.
- Keep product brand identity separate inside product screenshots or logo assets; do not recolor other product logos to the SDC palette.

### Experience
- Direction: Hybrid Immersive Digital Studio.
- Use alternating light and dark sections, not a separate unrelated theme for every page.
- Purposeful 3D is allowed for the service ecosystem/hero, but the page must remain complete without WebGL or animation.
- Use functional glassmorphism selectively and only when it preserves readability.
- Keep content editorial and spacious. Do not convert the agency into a generic SaaS dashboard.
- Avoid ornamental icon glyphs, excessive CTA arrows, fake metrics, fake testimonials, generic stock imagery masquerading as product screenshots, and hover-only essential controls.
- Motion must not hijack scroll, block access to content or run continuously without purpose. Respect reduced motion.

### Portfolio content
- Work owns the canonical long-form case studies.
- Products is a release/availability catalogue, not a duplicate long-form portfolio.
- Services explains agency capabilities.
- Automation explains custom workflow/integration services.
- Product applications are hosted on separate product domains; the agency site links out after the domain and public workflow are verified.
- Use accurate status labels. STRIDETO is owner-reported Public Live; its independent smoke test and current UI screenshots remain pending. RepoHealth is owner-reported Internal Use and must not look like a public product launch.
- Existing STRIDETO UI screenshots showing EduRozgaar branding or loading states are rejected for current use. A current brand-cover candidate exists in the product repository, pending owner asset approval.
- RepoHealth screenshots are internal review references only until publication approval and access/release decision are resolved.

### Responsive and accessibility
- Design references: 320, 390, 768, 1024, 1440 and 1920px widths.
- Keyboard, focus, touch, reduced-motion, static fallback and meaningful image alt text must be part of the concept.
- Avoid layout shift by reserving media dimensions.
- A 3D hero must not hide core navigation or the page's primary action.

## 3. Three visual explorations

The three explorations must be meaningfully different in hierarchy, composition and hero treatment while preserving SDC brand constraints. They are concept alternatives, not three complete site builds.

### Concept A — Editorial Engineering Studio

**Positioning:** Confident, precise and premium. Lead with a strong typographic statement and editorial spacing.

- Light ivory hero with exact SDC shield/wordmark in the header.
- Left-aligned headline and one primary action; supporting message is concise.
- Right side uses a restrained static technical diagram or layered geometry rather than a product screenshot.
- Alternating dark section introduces the six service divisions.
- Work preview uses large editorial project panels, with one wide lead project and smaller supporting entries.
- Strong typography and generous whitespace establish credibility before visual effects.
- Best for: engineering credibility, serious business buyers and readable long-form case studies.

### Concept B — Spatial Digital Studio

**Positioning:** Immersive and memorable, with a spatial service ecosystem as the signature.

- Hero places concise copy and primary CTA beside a purposeful 3D/CSS service constellation.
- Exact SDC shield is the center anchor; the six service labels remain HTML elements, not text baked into a canvas.
- Orbital paths are decorative and restrained; pause on interaction and stop under reduced-motion.
- Alternating light/dark sections create a clear rhythm.
- Selected work appears as evidence-led product previews after the service story, not as floating dashboard cards.
- Best for: demonstrating multi-disciplinary engineering and giving the agency a distinctive spatial identity.

### Concept C — Product & Portfolio Atlas

**Positioning:** Make SDC's software ecosystem and project evidence the primary differentiator.

- Hero combines a clear agency proposition with a structured, asymmetrical portfolio composition.
- One featured case-study visual anchors the page; supporting project cards are arranged as an editorial index, not a uniform grid of tiny cards.
- Services appear as a concise capability strip or structured list.
- Case-study labels clearly separate Public Live, Internal Use, Private/Licensed and In Development.
- Product visuals are real approved screenshots or explicitly labelled concept art. No old STRIDETO captures and no public RepoHealth CTA.
- Best for: technical buyers, people comparing products and visitors who need quick evidence of actual work.

## 4. Common homepage information hierarchy

Every concept should make this sequence clear, even if its layout differs:

1. Header — logo, Home, Services, Work, Products, Automation, About and one contact CTA.
2. Hero — SDC value proposition, one primary CTA and one supporting route.
3. Service ecosystem — six service divisions with concise labels and links.
4. Selected Work — a small curated set, with truthful current statuses.
5. Product ecosystem — distinguish products by release audience and readiness.
6. Approach — a brief delivery-method preview.
7. Contact CTA — clear next step.
8. Footer — contact/navigation/legal links; legal drafts remain clearly unapproved until reviewed.

Do not add all 12 projects as equal-weight cards to the homepage. The full catalogue and filters belong in Work/Products.

## 5. Typography exploration and unresolved owner decision

R3 identified a real source conflict:
- Current shared CSS and earlier visual standard: Manrope + DM Mono.
- Redesign roadmap target: Arial Bold headings and proposed Inter body/UI.
- Owner's previous note "font spacing 195": meaning/unit unresolved.

Do not infer a letter-spacing value. Show typography in concepts so the owner can compare:
- Existing Manrope + DM Mono.
- Arial Bold + Inter.
- A restrained hybrid that uses a single strong heading face with a readable sans-serif body and DM Mono only for tiny technical labels.

Record the final selection explicitly before implementing a font migration. Do not load more than two families in a concept unless a compelling approved need exists.

## 6. Visual evidence and content handling

- Use repository UI screenshots only if their currentness, rights and redaction checks pass.
- STRIDETO's current 1200×630 OG image may be a brand-cover candidate after owner approval. It is not a product screenshot.
- STRIDETO needs fresh homepage, opportunity search/detail, student workspace, resume builder and employer workflow captures from the current product.
- RepoHealth's screenshots may inform an internal concept only; do not place them on a public-facing prototype as approved proof while the internal/public access decision is open.
- Do not create fake dashboard numbers, revenue, user counts, project outcomes, client names or testimonials.
- If a concept needs illustrative product imagery, clearly label it as a conceptual composition or wireframe preview.

## 7. Prototype target after concept selection

Build one selected direction as a responsive interactive homepage prototype on a dedicated branch. Prototype scope:
- Header and responsive navigation.
- Hero treatment and its main interaction/fallback.
- Service ecosystem section.
- Selected Work previews with correct status states.
- Product ecosystem summary with current release boundaries.
- Approach preview.
- Contact CTA and footer.

Prototype behavior:
- Navigation works on keyboard and touch.
- CTA destinations are real existing local routes or clearly marked external links that pass the current link gate.
- Service nodes, project previews and filters expose clear focus states.
- Any modal/preview behavior supports Escape, focus entry/return and reduced motion.
- 3D remains optional; a static fallback contains all essential content.
- No production form submission, analytics, auth, product integrations or external product hosting changes are included.

Build scope is limited to one homepage prototype, not a wholesale rewrite of all existing routes. Preserve existing pages and links for comparison and regression.

## 8. R5 output and acceptance

R5 is complete when:
- [ ] Three independent visual explorations have been generated and reviewed.
- [ ] Owner selects one direction or requests a clearly specified combination/revision.
- [ ] Typography direction is selected or the prototype deliberately keeps a non-final typography token.
- [ ] One interactive responsive homepage prototype is built from the selected concept.
- [ ] Desktop and mobile prototypes are reviewed at minimum 1440px and 390px; 320px and 768px receive responsive QA.
- [ ] Prototype includes accessible navigation, visible focus and reduced-motion/static fallback.
- [ ] All project/status copy obeys R2 evidence and release boundaries.
- [ ] No false product screenshot, metrics, testimonial or launch claim appears.
- [ ] Prototype screenshots and interaction notes are captured.
- [ ] R6 design acceptance criteria are prepared.

## 9. Scope exclusions

R5 does not:
- Change production CSS or routes before concept selection and prototype review.
- Deploy the prototype to production.
- Change product hosting, domains, release audience or AdSense status.
- Make RepoHealth technically private or alter its GitHub Pages settings.
- Publish or copy product screenshots/logos without approval.
- Rewrite the agency app in a new frontend framework.
- Claim R6 design acceptance before owner review.

## 10. Required next interaction

The three visual explorations and the selected interactive prototype should be completed in the Product Design Work experience so the image concepts can be visually selected before prototype implementation. This GitHub branch can hold the R5 brief and review records; it must not commit an unselected visual direction as the implementation target.
