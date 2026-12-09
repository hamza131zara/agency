# Case Study Draft — RepoHealth

**Content state:** Internal case-study draft; public product publication not approved  
**Portfolio category:** Developer Tools · Engineering Evidence · Repository Analysis  
**Owner relationship:** SDC-owned (owner-confirmed 9 December 2026)  
**Owner-reported release/use state:** Active; currently used internally by SDC only  
**Owner-supplied site:** https://hafiz-hamza-liaqat.github.io/repo-health/  
**Source repository:** https://github.com/Hafiz-Hamza-Liaqat/repo-health  
**README snapshot:** blob `82a1d15ab06c5c54409aacfe59497bd89fc65ce8`  
**Manifest snapshot:** `package.json`, blob `0d35a74ea61bc623d5e380993f2805ab78e811f7`  
**README version label:** 2.1.1  
**Review date:** 9 December 2026

---

## 1. Proposed case-study copy

### Hero

**RepoHealth — Evaluate code. Verify evidence. Make better hiring decisions.**

An evidence-based repository analysis tool designed to help engineering teams review the health and maintainability signals of public GitHub repositories.

**Proposed category labels:** Developer Tool · Repository Analysis · Engineering Evidence

**Status label:** Internal SDC Tool — Active (owner-reported)

**Public product CTA:** None at this time. The owner has said the tool is currently used internally by SDC only. Do not add a public Visit RepoHealth action or present it as a publicly launched free tool until the owner approves a public release.

### Overview

RepoHealth analyzes public GitHub repositories and organizes observable engineering signals into a structured report. Instead of treating repository popularity as a proxy for quality, it examines evidence such as documentation, licensing, CI/CD automation, testing infrastructure, release practices and repository metadata.

The README documents a separate Security & Supply-Chain Hygiene diagnostic, technology-stack detection, provenance signals and exportable findings. Its purpose is to make a repository review more transparent and repeatable—not to replace a human code review, security assessment or hiring decision.

### The problem

Reviewing a public software repository can involve reading documentation, exploring project structure, locating tests, understanding CI/CD, checking licences and releases, and looking for security-maintenance signals. RepoHealth is designed to gather these observations into one explainable report.

This is the product's documented problem framing. No time-saved, hiring-accuracy or commercial outcome measurement was supplied.

### The product approach

RepoHealth accepts a public GitHub repository URL or `owner/repo` reference and uses GitHub's REST API to retrieve repository evidence. It then applies deterministic analysis rules and presents findings with source references and prioritized recommendations.

The current documented workflow is:
1. Enter a public repository URL or choose an example.
2. Analyze metadata, documentation, workflows, tests, releases, technology and security-hygiene evidence.
3. Review a balanced score or switch to another assessment perspective.
4. Inspect findings by category and status.
5. Review recommendations and exact source coordinates where available.
6. Export a structured JSON report, copy a Markdown summary or print/save a PDF.

### Core capabilities documented in the repository

| Area | Documented capability |
|---|---|
| Documentation | Evaluates project purpose, setup, workflows/usage examples, screenshot evidence and testing guidance |
| Licence | Detects recognized licence identifiers and licence-file evidence |
| CI/CD | Detects workflow configuration, triggers and recent workflow execution status |
| Testing | Discovers test runners, scripts and nested test-file structures |
| Releases | Distinguishes formal GitHub releases from raw Git tags and evaluates release recency |
| Metadata | Reviews description, topics, default branch, homepage link and maintenance recency |
| Technology detection | Detects languages, frameworks, backend, databases, DevOps and testing technologies with confidence labels |
| Provenance | Reports contributor distribution, bot activity and explicit AI-tooling artifacts without claiming to detect AI authorship |
| Security hygiene | Provides separate diagnostics for security policies, vulnerability automation, sensitive artifacts, binary artifacts and workflow-security patterns |
| Reporting | Generates JSON, Markdown summary and print/PDF output |

## 2. Scoring methodology

The README documents six baseline scoring categories totaling 100 points:

| Category | Base weight |
|---|---:|
| README & Documentation | 20 points |
| Licence Compliance | 15 points |
| CI/CD Workflows | 20 points |
| Testing Evidence | 20 points |
| Releases & Version Tags | 10 points |
| Repository Metadata | 15 points |
| **Total** | **100 points** |

The user can select among three perspectives, which reweight the same findings:
- **Balanced Repository Quality** — uses the base category weights.
- **Engineering Evidence** — places greater emphasis on testing and CI/CD.
- **Presentation & Professionalism** — places greater emphasis on documentation, licence and metadata.

The Security & Supply-Chain Hygiene assessment is a separate diagnostic card and does not alter the 100-point core score. The README describes eight diagnostic rules: four path-based checks (SEC-01 to SEC-04) and four static workflow-analysis checks (WFL-01 to WFL-04).

These weights and perspectives are RepoHealth's own methodology. Do not describe them as an externally certified standard, universal quality benchmark or hiring score.

## 3. Technology and architecture

| Layer | Technology evidence | Evidence state |
|---|---|---|
| Frontend | React 18.3, Vite 6, TypeScript 5.7 | Package manifest |
| Styling | Tailwind CSS 3 | Package manifest + README |
| Icons | Lucide React | Package manifest |
| Workflow parsing | YAML 2.9.1 with AST/source-coordinate analysis | Package manifest + README |
| Repository data | GitHub REST API v3 | README architecture |
| Scoring / report engine | Deterministic TypeScript modules | README architecture |
| Testing | Vitest 3, React Testing Library, Playwright | Manifest + README |
| Quality / CI | ESLint and GitHub Actions | Manifest + README |
| Hosting target | GitHub Pages, deployed via GitHub Actions according to README | Deployment claim in README; current Pages settings not independently inspected |

### Architecture summary

```text
User browser
    |
    v
React + TypeScript + Vite interface
    |
    v
Repository URL validation / API client
    |
    v
GitHub REST API (public repository data)
    |
    v
Modular analyzers
  - Documentation
  - Licence
  - CI/CD and tests
  - Releases and metadata
  - Technology and provenance
  - Security and workflow hygiene
    |
    v
Deterministic scoring + recommendations
    |
    v
Interactive report / JSON / Markdown / Print-PDF
```

The README describes the current tool as a client-side public-repository analyzer with no account or server-side database required. Private repository analysis is listed as a future capability requiring OAuth and a secure backend gateway. Do not imply that private repositories are currently supported.

## 4. Internal use and access-control caution

The owner reports that RepoHealth is currently used internally by SDC. That statement defines its intended current audience; it does **not** prove that the website is technically restricted.

The supplied destination is a GitHub Pages URL and the source repository was observed as public during the repository review. GitHub's documentation says Pages sites are publicly available on the internet by default, including sites built from private or internal repositories, unless private publishing is configured through an eligible GitHub Enterprise Cloud organization setup. See:
- [Creating a GitHub Pages site — GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Changing the visibility of your GitHub Pages site — GitHub Docs](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

**Required check:** Review the repository's Settings → Pages configuration and the published content. Because the repository is public, do not assume the normal `github.io` destination is private. Ensure that the site contains no sensitive SDC repository data, private reports, customer information, secrets or internal-only findings. Do not rely on an unpublished agency portfolio card as an access-control mechanism.

No Pages settings, hosting configuration or repository visibility were changed in this documentation update.

## 5. Visual evidence inventory

The README references three screenshots. The files were retrieved and visually inspected during this review:

| Asset | Repository path | Visual purpose | Publication status |
|---|---|---|---|
| Homepage / scanner | `docs/screenshots/homepage.png` | Product identity, repository input, example presets and scanning entry point | Internal review reference; owner/publication approval and currentness check pending |
| Report overview | `docs/screenshots/report-overview.png` | Repository summary, assessment perspectives and score/category breakdown | Internal review reference; dynamic score/date must not be marketed as a general RepoHealth result |
| Category findings | `docs/screenshots/report-findings.png` | Finding filters, category details and evidence-linked rules | Internal review reference; inspect currentness/redactions before any external use |

Source blob references:
- Homepage: `36dd5e4ac93672b165e656a0dd4ee3de187984a4`
- Report overview: `5df00c72edca4d9dbb5a28cf71267fee6d21f1ab`
- Findings: `3b0c587f2a8d4891581f60e86e3a022f61640f3c`

The report-overview screenshot contains a sample analysis, including a Grade A / 85-point result and repository metadata. Treat that as a particular screenshot snapshot, not a universal RepoHealth score, guarantee or current analysis. For a future public portfolio image, use a controlled synthetic repository or an explicitly approved public repository and show the scan date and context accurately.

### Recommended internal case-study gallery

1. Scanner homepage.
2. Scan progress states.
3. Report overview with assessment-perspective selector.
4. Documentation/licence/CI/testing findings.
5. Separate Security & Supply-Chain Hygiene diagnostics.
6. Export or print report.

No private GitHub token, private repository, customer data or restricted report should appear in these images.

## 6. Claims and safety boundaries

- The documented analyzer currently evaluates **public** GitHub repositories. Private-repository support requires a later OAuth and backend capability.
- Automated scores and findings are indicators based on observable repository evidence; they are not an independent security certification, proof of code quality, proof of candidate competence or automatic hiring recommendation.
- The product README explicitly distinguishes provenance signals from speculative AI-authorship claims. Do not state that RepoHealth detects whether code was written by AI.
- The test counts in the README (298 automated tests and three browser end-to-end workflows) are repository documentation claims. They were not rerun as part of this agency case-study review.
- GitHub API quotas and retrieval coverage can affect scans. The README documents rate-limit monitoring, bounded workflow retrieval and explicit complete/partial/unknown coverage.
- No commercial adoption, user count, hiring result, security incident reduction, time savings or revenue metric was supplied.

## 7. Publication and release decision

**Current decision: Internal Use / Active (owner-reported).**

The SDC agency portfolio may keep an internal case-study record for design and content planning, but:
- Do not display RepoHealth in a Public Free tools list yet.
- Do not add a public Visit RepoHealth CTA.
- Do not imply AdSense approval or an active advertising model.
- Do not describe the GitHub Pages site as technically private without verifying the Pages visibility/access configuration.
- Keep source and screenshot evidence separate from public portfolio approval.

### Future public-release gate

Before reclassifying RepoHealth as Public Free:
1. Owner explicitly approves the public audience.
2. GitHub Pages visibility and all published content are reviewed.
3. Any internal-only data and secrets are removed.
4. The current deployed version and public scan workflow are tested.
5. Rate limits, quota messaging, abuse controls and acceptable-use policy are reviewed.
6. Privacy/legal and advertising disclosures are ready.
7. AdSense application/approval status is tracked separately; never imply approval before confirmation.
8. Fresh screenshots and public copy are approved.

## 8. Source and review references

- README: blob `82a1d15ab06c5c54409aacfe59497bd89fc65ce8`
- Package manifest: blob `0d35a74ea61bc623d5e380993f2805ab78e811f7`
- MIT licence: blob `b498b51b72b480284d0e276e983403daaf35f513`
- Repository: https://github.com/Hafiz-Hamza-Liaqat/repo-health
- Owner-supplied Pages URL: https://hafiz-hamza-liaqat.github.io/repo-health/

**Current editorial decision:** Keep RepoHealth classified as an active internal SDC tool. Use the case-study content internally for portfolio planning; no public product link or public-free launch label until the owner approves and the access/deployment checks are completed.

## 9. Deployment and access-control evidence — 9 December 2026

The repository's `.github/workflows/main.yml` configures a GitHub Pages deployment from `main` after the quality-check job succeeds. The latest observed main run #6 (21 October 2026, commit `0a7b473eb6d1c140d5826d71c5d19628f6724fee`) passed both the full quality job and the Deploy to GitHub Pages job.

The owner reports the tool is currently used internally by SDC. That does not mean the current site is technically restricted: the source repository is public, the Pages workflow publishes the static build, and the README describes a zero-auth client-side scanner for public GitHub repositories. GitHub says Pages sites are public by default unless eligible private Pages access controls are configured; private publishing requires GitHub Enterprise Cloud for the applicable organization-owned site. Refer to the official [Pages creation/access documentation](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [Pages visibility guide](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site).

**Owner decision required:** confirm that anonymous public availability is acceptable despite the current internal-use intent, or select an access-controlled hosting approach. Also review the built static `dist` and repository for internal endpoints, private reports, customer data, credentials and secrets. No GitHub repository, Pages or workflow settings were changed during this audit.
