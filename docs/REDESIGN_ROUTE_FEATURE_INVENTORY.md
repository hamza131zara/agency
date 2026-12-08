# SDC Redesign — Route & Feature Inventory

**Source baseline:** `main` at `63bbeb08fcc871792b5e2794a6a5149ae5720b18`  
**Review date:** 8 December 2026  
**Status:** Repository paths enumerated; full browser/link crawl pending

## 1. Route inventory

| Route | Page role | Notes |
|---|---|---|
| `/` / `index.html` | Homepage | Hero, CSS 3D service atlas, six service cards, work and contact anchors |
| `/services.html` | Services overview | Six divisions and service finder |
| `/services/software-engineering.html` | Service detail | Software and digital product engineering |
| `/services/ai-automation.html` | Service detail | AI, LLMs and automation |
| `/services/blockchain-web3.html` | Service detail | Blockchain and Web3 |
| `/services/creative-design.html` | Service detail | Creative and graphic design |
| `/services/digital-growth.html` | Service detail | Marketing and growth |
| `/services/ecommerce-operations.html` | Service detail | E-commerce and marketplace operations |
| `/work.html` | Work catalogue | Five public project records, search/category/status filters |
| `/work/strideto.html` | Project notes | Evidence-bound project page |
| `/work/regexlab.html` | Project notes | Evidence-bound developer tool page |
| `/work/jotjson.html` | Project notes | Evidence-bound local-first developer tool page |
| `/work/siteintel-pulse.html` | Project notes | Development-stage project; static showcase boundary |
| `/work/free-ai-mixer.html` | Project notes | Development-stage project; provider configuration boundary |
| `/products.html` | Product catalogue | Product search/category/status discovery |
| `/products/strideto.html` | Product detail | Product-specific description and availability |
| `/products/regexlab.html` | Product detail | Product-specific description and availability |
| `/products/jotjson.html` | Product detail | Product-specific description and availability |
| `/products/siteintel-pulse.html` | Product detail | Development-stage product detail |
| `/products/free-ai-mixer.html` | Product detail | Development-stage product detail |
| `/automation.html` | Automation catalogue | Availability and lifecycle governance |
| `/about.html` | Agency overview | Positioning and story |
| `/approach.html` | Delivery approach | Process and methodology |
| `/team.html` | Team/capabilities | Team claim and consent controls apply |
| `/contact.html` | Inquiry | Contact form and local inquiry copy/fallback |
| `/brief-builder.html` | Project brief | Browser-local brief builder, export and contact handoff |
| `/privacy.html` | Legal draft | Noindex until approved |
| `/terms.html` | Legal draft | Noindex until approved |
| `/disclaimer.html` | Legal draft | Noindex until approved |
| `/404.html` | Not-found page | Noindex |

Route count: 30 HTML files, comprising 14 root pages, six service detail pages, five Work project-note pages and five product detail pages. The repository README reports 26 indexable sitemap URLs.

## 2. Shared navigation baseline

The homepage header source shows:
- Home
- Services
- Work
- Products
- Automation
- About
- Project brief
- Let's talk

Approach and Team are separate routes but are not in this inspected primary header. The full navigation and footer mapping must be checked across all route templates before changing the menu. Do not remove valid destinations simply because they are not in the primary nav.

## 3. Feature inventory by source entry point

| Feature | Primary source | Existing behavior documented/observed |
|---|---|---|
| Responsive shared navigation | `assets/js/main.js`, `assets/css/styles.css` | Mobile toggle, expanded state and Escape close are covered in E2E tests |
| CSS 3D service atlas | `index.html`, shared CSS | Six semantic HTML service links in a CSS constellation |
| Service cards | `index.html`, service pages | Six divisions with direct service-detail routes; current icons are Unicode glyphs |
| Service Finder | `services.html`, `assets/js/main.js` | Service-need selections produce recommendation and brief/contact links |
| Work catalogue | `work.html`, `assets/js/main.js` | Search, category filters, status filter, result count, empty state and reset |
| Work project notes | `work/*.html` | Five evidence-constrained project pages |
| Product catalogue | `products.html`, `assets/js/main.js` | Search, category/status filters, result count, empty state and reset |
| Product details | `products/*.html` | Five separate product pages with release/status safeguards |
| Automation discovery | `automation.html`, automation runtime | Catalogue and filters; operational runtime has separate sandbox/production release controls |
| Contact form | `contact.html`, `contact.php`, Netlify build | PHP endpoint for PHP host; Netlify static form handling in generated Netlify artifact |
| Local inquiry copy | `assets/js/main.js` | Copy/download local inquiry; no external send from local-copy actions |
| Project Brief Builder | `brief-builder.html`, `assets/js/main.js` | Local draft, copy, text/JSON export, print and explicit Contact handoff |
| SDC AI Assistant | `assets/js/sdc-chatbot.js`, `netlify/functions/sdc-chat.mjs` | Sitewide assistant; server-side provider configuration; explicit Contact handoff |
| SEO/discoverability | page metadata, sitemap, robots, validators | Per-page title/description/canonical and automated discovery checks |
| Security headers | `_headers`, `.htaccess`, Netlify config | Host-specific policies; effective deployed header check still pending |

## 4. Visual and interaction delta for redesign

- Replace generic arrows used decoratively with section/action-specific semantic icons.
- Keep directional arrows only for genuine direction or external navigation.
- Establish consistent icon sizing, stroke weight, baseline alignment and accessible naming.
- Add an accessible project quick-view pattern; do not rely on hover alone.
- Keep project title/status/essential details visible without hover.
- Add desktop hover, keyboard focus and mobile touch equivalents.
- Use real project screenshots only after owner approval; preserve explicit illustrative labels otherwise.
- Keep all six service cards linked to the corresponding service detail pages.
- Ensure product detail pages are included in responsive and accessibility test coverage.
- Use the approved new typography/theme only after R3/R6 approval.
- Keep all old routes, forms, filters, discovery tools and automation status boundaries.

## 5. Coverage gap to resolve

Current `tests/e2e/site.spec.cjs` enumerates 30 routes. Current `tests/e2e/responsive.spec.cjs` and `tests/e2e/accessibility.spec.cjs` each enumerate 25, omitting:
- `/products/strideto.html`
- `/products/regexlab.html`
- `/products/jotjson.html`
- `/products/siteintel-pulse.html`
- `/products/free-ai-mixer.html`

Add these to the responsive and accessibility route arrays during the QA implementation phase and keep the README coverage statement aligned with actual test coverage.

## 6. Remaining verification

- Full local/browser route crawl and internal link map.
- Route-by-route desktop/mobile screenshots.
- Manual keyboard and assistive-technology review.
- Actual production deployment provider/site/branch/deployed-SHA mapping.
- Owner confirmation of real project screenshot/video permissions and project contribution wording.
