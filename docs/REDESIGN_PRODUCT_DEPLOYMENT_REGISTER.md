# SDC Independent Product Deployment & Release Register

**Program:** SDC Portfolio Redesign  
**Phase:** R2 — Content & Evidence Readiness  
**Register version:** 1.0  
**Snapshot date:** 9 December 2026  
**Owner:** SDC owner  
**Purpose:** Track each SDC-owned product's separate domain, hosting, release audience, deployment evidence and agency-portfolio link gate.

## 1. Operating rule

The SDC agency website is the portfolio and case-study hub. Each tool is a separate application with its own domain, hosting/runtime, data, authentication, APIs, operating costs and release process.

This register is the internal source of truth for:
- Owner-reported release state.
- Public/private/intended audience.
- Product domain and hosting provider.
- Last known repository commit and CI evidence.
- Current deployed version/commit (only when verified).
- Security/privacy readiness and usage controls.
- AdSense or licensing approval.
- Agency portfolio case-study URL and permitted external CTA.

A successful GitHub Actions deployment proves that a workflow completed a deployment step; it does not independently prove that the public application is currently reachable, correct, secure or available to users.

## 2. Status definitions

- **Owner-reported live:** owner says the product is live; no recent independent smoke test has been captured in this register.
- **CI deployment succeeded:** a repository workflow records a successful deployment job for the referenced commit. This is historical deployment evidence, not current uptime proof.
- **Active internal use:** owner reports internal use. This is an audience classification, not technical access control.
- **Public Free:** owner approved public access and the public journey was verified.
- **Private / Licensed:** access controlled by commercial licence or approved employer/customer onboarding.
- **In development / research:** not approved for public use.
- **Unverified:** not enough evidence to assign a stronger status.

## 3. Product deployment matrix

| Product | Intended release model | Owner-reported/current state | Product URL | Repository | Hosting/runtime evidence | Last known source/CI evidence | Agency portfolio decision |
|---|---|---|---|---|---|---|---|
| STRIDETO | Public free; AdSense intended, approval unconfirmed | Active and publicly live (owner-reported) | https://strideto.com/ | [Strideto](https://github.com/Hafiz-Hamza-Liaqat/Strideto) | README documents typical Vercel frontend + Render/Node API + MongoDB Atlas; this is a deployment pattern, not verified actual mapping | Latest source commit observed: `f2fbfd68e40b362c8b6acd8aead65e4ede4ebdb5` (17 Sep 2026); CI run #147 passed verify and docker jobs (17 Sep 2026) | Prepare case study. Visit CTA pending current HTTPS and workflow smoke test |
| RepoHealth | Future public free; AdSense intended, approval unconfirmed | Active; owner says currently internal SDC use only | https://hafiz-hamza-liaqat.github.io/repo-health/ | [RepoHealth](https://github.com/Hafiz-Hamza-Liaqat/repo-health) | GitHub Pages; workflow builds `dist` and deploys via deploy-pages action | Latest source commit observed: `0a7b473eb6d1c140d5826d71c5d19628f6724fee` (21 Oct 2026); CI run #6 passed quality job and Deploy to GitHub Pages | Internal-use case study only; no public Visit CTA. Resolve Pages access-control mismatch before assuming internal-only access |
| Prompt Pilot | Public free; AdSense intended, approval unconfirmed | Release/deployment state unverified | Not supplied | [Prompt Pilot](https://github.com/Hafiz-Hamza-Liaqat/Prompt-Pilot) | Next.js / Supabase stack in manifest; host/domain not verified | Manifest and README reviewed; live deployment and current CI not checked in this register | Case-study copy may be prepared after source/current-feature verification; no Visit CTA |
| SiteIntel Pulse | Public free; AdSense intended, approval unconfirmed | Release/deployment state unverified | Not supplied | [SiteIntel Pulse](https://github.com/Hafiz-Hamza-Liaqat/siteIntel-pulse) | README documents Node.js-hosted full scanner and a static showcase boundary; actual production host not verified | Root manifest reviewed; last observed source commit 2 Nov 2026; current deploy state not checked in this register | Do not equate static showcase with full scanner; no Visit CTA until full product endpoint verified |
| Free AI Mixer | Public free; AdSense intended, approval unconfirmed | Release/deployment state unverified | Not supplied | [Free AI Mixer](https://github.com/hamza131zara/Free-AI-Mixer) | React/Vite + Express/Supabase + Remotion package declarations; host/API provider not verified | Manifest and README reviewed; current public generation endpoint and deployment not verified | No Visit CTA until provider endpoint, costs, quotas and safe public workflow are verified |
| RegexLab | Release model not yet selected | Deployment state unverified | Not supplied | [RegexLab](https://github.com/Hafiz-Hamza-Liaqat/RegexLab) | README names a GitHub Pages demo; current deployment not rechecked | Last observed source commit 19 Oct 2026; manifest reviewed; current Pages deploy not checked | Confirm whether this should be a public free product or another track before CTA |
| JotJSON | Release model not yet selected | Deployment state unverified | Not supplied | [JotJSON](https://github.com/Hafiz-Hamza-Liaqat/JotJSON) | README names a GitHub Pages demo; current deployment not rechecked | Last observed source commit 18 Oct 2026; manifest reviewed; current Pages deploy not checked | Confirm release audience and current demo before CTA |
| Trade Intelligence Platform | Release model not yet selected | Deployment state unverified | Not supplied | [Trade Intelligence Platform](https://github.com/Hafiz-Hamza-Liaqat/trade-intelligence-platform) | No root `package.json` at checked path; hosting/runtime unknown | README is a one-line product description; deeper source/stack review pending | No detailed claims or CTA |
| Decentralized Research Funding | Release model not yet selected | Deployment state unverified | Not supplied | [Decentralized Research Funding](https://github.com/Hafiz-Hamza-Liaqat/Decentralized-Research-Funding) | README/manifests document React/Vite, Solidity/Hardhat and IPFS client; supported network and host not verified | Root/frontend/contracts manifests reviewed; deployment state unknown | No public CTA until contracts, network, backend and security status verified |
| API QuickTest | Release model not yet selected | Deployment state unverified | Not supplied | [API QuickTest](https://github.com/Hafiz-Hamza-Liaqat/api-quicktest) | README documents GitHub Pages frontend + Render proxy; current deployment not rechecked | Manifest/README reviewed; current host, proxy and security workflows not rechecked | No Visit CTA until frontend and proxy workflows pass current smoke/security checks |
| InterviewOS | Private employer AI interview service | Active development / voice proof of concept per README; production state unverified | Not supplied | Private repository | Next.js/Supabase manifest; actual production hosting/domain not supplied | README identifies incomplete assessment/reporting/billing-related capabilities | Private case study with sales/inquiry CTA only after owner-approved disclosure; no public product link |
| Auto-Trading-Agent | Private paid licence-based product | Private development/commercial product; release state unverified | Not supplied | Private repository | Root manifest alone does not describe full private architecture; approved deployment model is customer-isolated/self-hosted in project planning | Private source review needed for approved sales-safe release snapshot | Private sales case study only; no repo/download/strategy links |

## 4. RepoHealth internal-use access-control finding

The owner says RepoHealth is currently used by SDC internally. The inspected evidence creates an access-control mismatch that must be resolved before calling it technically internal-only:

1. The repository is public.
2. The supplied site is a `github.io` GitHub Pages project site.
3. Its GitHub Actions workflow deploys `dist` to GitHub Pages on pushes to `main` after the quality job passes.
4. The README documents a zero-authentication, browser-side public-repository scanning workflow.
5. GitHub states Pages sites are publicly available on the internet by default, even when the source repository is private/internal, unless private site access is configured. Private Pages access requires GitHub Enterprise Cloud for the relevant organization-owned project site.

Official GitHub documentation:
- [Creating a GitHub Pages site](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Changing the visibility of your GitHub Pages site](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)
- [About privately published GitHub Pages sites](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites)

**Risk / interpretation:** the tool may be intended for internal SDC workflows, but the code and user interface appear to be publicly reachable. "We use it internally" does not mean the site itself is access-restricted. A public static scanner that analyzes only public GitHub repositories may have limited data exposure, but the Pages app, its features and any content shipped into `dist` should be treated as public.

**Owner action required (do not change settings without approval):**
- Confirm whether public anonymous access is acceptable, despite internal-only current use.
- If true internal restriction is required, choose a supported access-control solution (for example an eligible private Pages configuration under GitHub Enterprise Cloud, or hosting behind an authentication layer on an appropriate private/internal environment).
- Review the entire published `dist` output and repository for secrets, internal endpoints, private reports, internal demo data and source-map exposure.
- Confirm the intended release audience in writing before moving RepoHealth to Public Free.

No GitHub Pages, repository visibility, workflow or hosting settings were changed by this agency documentation work.

## 5. STRIDETO current brand asset discovery

The Strideto repository contains a current brand asset set under `client/public/branding/`. Its branding README describes:
- Primary logo lockup and dark/light logo variants.
- Symbol-only logo and favicons.
- An `og-image.png` / feature image at 1200×630.
- Tagline: **Every Step Toward Success.**
- Primary color: `#2563EB`; accent: `#F97316`.

The inspected `og-image.png` visually shows the current Strideto mark and wordmark on the brand background. It is a brand cover image, not a current product UI screenshot. The old responsive screenshots in `docs/screenshots/responsive/` still show the prior EduRozgaar interface and remain unsuitable for a current feature gallery.

Candidate brand asset references (not copied to the agency repository pending final case-study asset approval):
- `client/public/branding/og-image.png`, blob `8e3e30f05abaa6ceaf9d8b0960d2ba1b9ff52184`
- `client/public/branding/logo.svg`, blob `d07b2bcf6c357e79d0ae5d52808b517476119dc0`
- `client/public/branding/logo-light.svg`, blob `3c31c3361640cb03cc435333802247a57caea154`
- `client/public/branding/logo-dark.svg`, blob `440ea3491684723408bc4f7427ddc9dec1db2d74`

Use the 1200×630 brand cover as a temporary case-study cover only after owner approval; capture fresh desktop/mobile product UI separately.

## 6. STRIDETO and RepoHealth source/CI snapshot

| Project | Latest observed source commit | Latest observed CI | Important limitation |
|---|---|---|---|
| STRIDETO | `f2fbfd68e40b362c8b6acd8aead65e4ede4ebdb5`, 17 Sep 2026 | Run #147 completed success on 17 Sep 2026; verify + docker jobs passed | Owner reports product live in Dec 2026; source CI predates current date and is not a live check |
| RepoHealth | `0a7b473eb6d1c140d5826d71c5d19628f6724fee`, 21 Oct 2026 | Run #6 completed success on 21 Oct 2026; quality job and Deploy to GitHub Pages both passed | Workflow confirms a historical Pages deployment, not current public reachability or technical access restriction |

## 7. Mandatory release and portfolio link gates

Before activating a public Visit action in an agency case study:
1. Owner confirms the product is approved for the public audience.
2. Exact canonical product URL is confirmed.
3. HTTPS and redirect behavior are tested.
4. Homepage loads without authentication or error for the intended audience.
5. At least one representative core workflow is completed with safe/demo data.
6. Current version/deployed SHA and test date are recorded.
7. Privacy, terms, contact, data deletion/retention and provider/cost notices are checked as applicable.
8. Screenshots are freshly captured or verified as current and approved for publication.
9. External link target and final case-study copy are approved.

For private products, replace Visit with a suitable Contact / Request a demo / Licence inquiry action. Do not expose private repository links, customer accounts, source bundles or strategy documents.

## 8. Required owner follow-ups

- [ ] Confirm whether RepoHealth's current public Pages exposure is acceptable for its internal-only use, or whether it must become access-restricted.
- [ ] Confirm whether the current Strideto branding assets may be reused on the SDC agency case-study page.
- [ ] Provide/approve a time for current desktop/mobile screenshot capture from the live Strideto UI.
- [ ] Confirm the co-founder display name discrepancy noted in the STRIDETO case-study draft (AUTHORS/NOTICE name vs package author metadata).
- [ ] Supply canonical URLs and hosting providers for products already deployed other than STRIDETO and RepoHealth.
- [ ] Confirm whether RegexLab and JotJSON remain public demo products and select release tracks for the remaining projects.
