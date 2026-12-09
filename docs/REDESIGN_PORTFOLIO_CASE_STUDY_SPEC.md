# SDC Portfolio — Product Case Study & External Destination Specification

**Program:** SDC Portfolio Redesign  
**Phase:** R2 — Content & Evidence Readiness  
**Status:** Owner direction recorded; detailed content and release evidence still being collected  
**Decision date:** 9 December 2026

## 1. Purpose and domain boundary

The SDC agency website is the **portfolio and case-study destination**. It introduces SDC-owned projects, explains the problem each project addresses, presents verified product capabilities and technology choices, and shows authentic visual evidence.

Each product is deployed and operated separately on its own domain and hosting arrangement. The agency website does not host the product application merely because it has a case-study page for it.

The intended separation is:

- **Agency website:** agency profile, services, project portfolio, case studies, product summaries and inquiry journey on the agency's own domain.
- **Product website/application:** the independently hosted tool, its own domain, runtime, data stores, authentication, provider integrations, usage controls, privacy terms, operating costs and product release process.
- **External destination:** a verified product URL added to the relevant case study only after the owner confirms that the product is ready for public access and the target URL has been tested.

Do not assume a product shares the agency's hosting, deployment pipeline, authentication, database, cookies, API keys or operational SLA. Do not proxy or iframe a product inside the agency website by default. Link to its external destination.

## 2. Portfolio information architecture

### 2.1 Work / Projects

Use Work / Projects as the central visual showcase of SDC-owned software and relevant delivery work. Each project card links to an agency-hosted case study.

A project card should show:
- Project name and one-line plain-language purpose.
- Category and intended audience.
- Current lifecycle/release label.
- One authentic, approved product image.
- Two or three evidence-backed capability highlights.
- A clear **View case study** action.

Do not place a Visit tool action on a card merely because a repository exists or a URL appears in a README.

### 2.2 Case-study detail page

A case study lives on the SDC agency domain. It tells the product story and presents evidence; it is not the product itself.

Recommended page order:
1. Product identity, concise value proposition and accurate status.
2. Hero screenshot or short approved product walkthrough.
3. Problem and intended users.
4. SDC product approach and solution.
5. Key capabilities / user workflows.
6. Technology stack grouped by layer.
7. Architecture or workflow diagram where useful and safe to publish.
8. Gallery of approved desktop, tablet and mobile screenshots.
9. Verified constraints, current release stage and known limitations.
10. External actions, only where appropriate: Visit live product, View public source, Read documentation, or Contact SDC.

For the five free-public/AdSense-intended projects, a live-product link may appear after their separate sites are live and validated. AdSense approval should never be implied by a portfolio case study. Advertising is managed on the separately hosted product site if and when that site is eligible and approved.

For private products, the case study must not disclose private repository URLs, source files, credentials, customer data, unreleased strategy details or restricted documentation. Use a sales/inquiry CTA rather than a public tool link or download.

### 2.3 Products directory

The Products area may provide a compact index of software tools and their release state. It can link to the canonical Work case study for the full story. Avoid duplicating long-form content in two locations.

Use distinct statuses:
- **Public Free** — the owner has approved open public access and the live target has been tested.
- **Private / Licensed** — access is controlled by licence, sale or approved employer onboarding.
- **In Development** — work is ongoing; no live-product claim.
- **Research / Internal** — not currently offered to public users.
- **Release status unverified** — evidence is not yet sufficient to state the release status.

Ownership, release status, hosting and monetization are separate data fields.

## 3. Case-study content schema

Every project record should use a consistent structured content model. Fields marked conditional may remain absent until evidence exists.

| Field | Required content |
|---|---|
| `project_id` | Stable internal identifier |
| `name` | Approved product/project name |
| `slug` | Agency case-study route |
| `owner_relationship` | SDC-owned, SDC-delivered, collaboration, reference-only, or other approved relationship |
| `category` | Accurate product category |
| `summary` | One-sentence, non-promissory description |
| `audience` | Intended user/customer groups |
| `problem` | Problem the product is designed to address |
| `solution` | How the product addresses the problem |
| `capabilities` | Implemented and verified features only |
| `technology_stack` | Technologies grouped by layer with evidence state |
| `architecture` | Safe, approved system overview/diagram |
| `screenshots` | Approved asset records with captions and alt text |
| `lifecycle_status` | Current stage, evidence date and owner confirmation |
| `release_track` | Public free, private/licensed, employer service, research/internal, pending |
| `external_url` | Optional exact product URL; null until verified and approved |
| `source_url` | Optional public source URL; omit for private repositories |
| `documentation_url` | Optional public documentation URL |
| `constraints` | Material limitations or dependencies relevant to users |
| `measured_outcomes` | Optional metrics only when measured, dated and approved |
| `last_verified_at` | Date that the claims/links were last checked |

Do not display internal-only fields such as hosting secrets, private endpoint URLs, account identifiers, cost-sensitive provider configuration or security control details that would create abuse risk.

## 4. Technology-stack evidence rules

Present technologies in understandable layers rather than as an unexplained badge cloud. Use relevant rows such as:
- Frontend / UI
- Language / framework
- Backend / API
- Database / authentication
- AI / model providers
- Blockchain / smart contracts
- Storage / media
- Infrastructure / hosting
- Testing / CI/CD

Every displayed technology must be classified internally as one of:
- **Verified in source** — confirmed in manifests, lockfiles, config or code.
- **Documented in project README/docs** — stated by repository documentation but not yet independently cross-checked in source.
- **Planned** — explicitly in the roadmap, not an implemented capability.

Public case studies should display verified and documented items only, and should label material that is planned. Do not represent a dependency found in a package file as a fully integrated production feature. Record versions only when the version is relevant and checked against the source snapshot.

For example, Prompt Pilot's README defines it as a provider-neutral planning and prompt compilation workspace; it explicitly says it does not directly render video/image files and that direct provider API dispatch is planned. The SDC case study must preserve that boundary.

## 5. Visual evidence and image rules

Use product-specific visuals, not generic stock art as if it were the real application.

Preferred evidence:
- Current desktop screenshot of the actual product.
- Mobile/tablet screenshot where the responsive workflow matters.
- One or more screenshots of the most important user journey.
- Architecture or workflow diagram, if it explains a real flow and is safe to publish.
- Short walkthrough video only when it is current, captioned and approved.

For every image/video asset, keep an internal evidence record:
- Exact source repository/path or live URL.
- Asset owner / rights holder.
- Whether it is an original SDC asset, third-party asset, user data or sample data.
- Approved publication destination(s).
- Sensitive information and credential redaction check.
- Crop/annotation permission.
- Descriptive alt text and caption.
- Approval date and reviewer.
- Last-verified date / source commit where relevant.

Use synthetic or explicitly approved demo data in public screenshots. Never publish customer records, candidate details, private endpoints, API keys, tokens, personal data, wallet secrets or internal admin information. A screenshot in a public GitHub repository does not automatically grant broader publication rights.

## 6. External product link rules

A **Visit live product** action is displayed only when all of the following are true:
1. The owner supplied/approved the exact external URL.
2. The destination domain is the product's intended independent domain.
3. The destination resolves over HTTPS and the intended public workflow loads.
4. The relevant user journey has been smoke-tested.
5. The current release state permits public access.
6. The link's status and last-check date are recorded.

If any condition is missing, omit the live link or show an accurate status without a dead CTA. Do not link to a local development URL, preview deployment, temporary tunnel, raw repository, login-only page or provider dashboard as if it were a public product.

External links should be clearly labelled (e.g. **Visit STRIDETO**) and open predictably. Do not embed the separate application in an iframe without a separately reviewed security, privacy, mobile and accessibility case.

A public source link is separate from a live-product link. Private repositories remain private and must never be exposed in page source or public content.

## 7. Independent deployment register

Maintain an internal deployment record for each product. It should include:
- Product domain and canonical URL.
- Hosting provider and application runtime.
- Frontend and backend deployment locations, if separate.
- Database, storage and authentication providers.
- AI/API providers and secret-management location.
- Environment separation (development, staging, production).
- Backup/restore and monitoring owner.
- Rate limits, quotas, fair-use policy and maximum provider spend.
- Privacy notice, terms, cookie/advertising disclosures and data retention owner.
- Current production version / deployed commit SHA.
- Public/private status and owner release approval.
- Last verified smoke-test date.

The agency's case-study record may display the product URL and high-level stack. The internal register is the source for deployment evidence and operational readiness; it is not a public infrastructure disclosure.

## 8. Product-specific portfolio notes

- **Public-free/AdSense-intended:** Prompt Pilot, RepoHealth, SiteIntel Pulse, Free AI Mixer and STRIDETO. Treat AdSense approval as pending unless separately evidenced. Keep advertising decisions on each independent product site, not in the agency case-study data model.
- **Private/licensed:** Auto-Trading-Agent. Present an approved product overview and sales inquiry path. Do not publish the private repository, downloadable builds, restricted strategies or internal operating details.
- **Private employer service:** InterviewOS. Present the intended employer workflow only with current status and proof-of-concept boundaries. Do not imply the full assessment/reporting/billing workflow is commercially available while README-listed capabilities remain incomplete.
- **Other SDC-owned projects:** RegexLab, JotJSON, Trade Intelligence Platform, Decentralized Research Funding and API QuickTest. Ownership is confirmed; their release classification and publication priorities remain separate owner decisions until recorded.

## 9. R2 acceptance checklist

- [ ] All 12 project records have a consistent case-study metadata entry.
- [ ] Each project has a verified name, summary, category, audience, owner relationship and lifecycle status.
- [ ] Each public technology claim is supported by source evidence or accurately labelled repository documentation.
- [ ] Implemented capabilities are separated from planned work and known limitations.
- [ ] Each screenshot/video has an asset-rights and redaction record.
- [ ] A case-study page can exist before a live product URL is available.
- [ ] Independent product domains/hosting are recorded separately from the agency domain.
- [ ] External Visit links pass HTTPS, content and workflow smoke checks.
- [ ] Private products expose no private repository, credentials, customer data or restricted assets.
- [ ] The agency site remains an informational portfolio; product operations and advertising stay on each separate product site.
- [ ] Owner reviews the portfolio content and approves publication before implementation.

## 10. Scope boundary

This specification defines the content model, page behavior and evidence rules. It does not create product domains, hosting services, deployments, AdSense accounts, product integrations, cross-product authentication, analytics, API billing, customer workspaces or live product links. Those are separate product and operations workstreams with their own technical plans and approvals.

## 11. Current deployment states supplied by owner — 9 December 2026

| Product | Owner-reported status | Owner-supplied destination | Case-study rule |
|---|---|---|---|
| STRIDETO | Active and publicly live | https://strideto.com/ | Case study may show Public Live (owner-reported) pending an independent smoke check. Only then activate Visit STRIDETO. |
| RepoHealth | Active; currently used internally by SDC | https://hafiz-hamza-liaqat.github.io/repo-health/ | Label Internal Use / Active, not Public Free / Live. Do not add a public Visit link until the owner changes the release audience and the site is checked. |

The RepoHealth destination uses GitHub Pages. GitHub states that Pages sites are public by default; privately published Pages are available only with eligible GitHub Enterprise Cloud organization configuration. A team's internal-use intention does not automatically restrict access to the site. Verify the repository's Pages visibility setting and ensure there are no internal secrets, private reports or sensitive data in the published content. See GitHub's official [Pages visibility guidance](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site).

The owner-supplied URLs could not be fetched by the current web verifier on 9 December 2026. This is not a finding of downtime. Record independent HTTPS/page-load/workflow smoke results before activating external Visit links. Keep owner-reported status, independently tested status and public release approval as separate fields.

## 12. First project-specific case-study decisions — 9 December 2026

- STRIDETO: owner-reported Public Live, case-study draft exists in `docs/REDESIGN_CASE_STUDY_STRIDETO.md`. The old responsive captures inspected in the repository still show EduRozgaar branding and/or loading/cropping problems. Replace them with current-brand screenshots before publication. External Visit action is pending a recorded live workflow smoke test.
- RepoHealth: owner-reported Internal Use, case-study draft exists in `docs/REDESIGN_CASE_STUDY_REPOHEALTH.md`. Its README-linked images are clear enough for internal case-study review but require currentness/rights/redaction approval. Do not show as a public free tool or add a Visit CTA at this stage. Confirm Pages visibility and public content because GitHub Pages is publicly accessible by default unless private publishing is configured for an eligible organization.
