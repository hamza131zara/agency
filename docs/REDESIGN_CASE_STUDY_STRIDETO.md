# Case Study Draft — STRIDETO

**Content state:** Draft prepared; visual refresh and independent product smoke test required before public publication  
**Portfolio category:** Career & Education Platform  
**Owner relationship:** SDC-owned (owner-confirmed 9 December 2026)  
**Owner-reported release state:** Active and publicly live  
**Product URL:** https://strideto.com/  
**Source repository:** https://github.com/Hafiz-Hamza-Liaqat/Strideto  
**Source snapshot:** README blob `753057627e2dc31bcd1006856105ed158ab34b96`  
**Review date:** 9 December 2026

---

## 1. Proposed public case-study copy

### Hero

**STRIDETO — Your Career Journey Starts Here**

A career and education platform designed to bring opportunity discovery, career-readiness tools and employer workflows together in one place for the Pakistan market.

**Proposed category labels:** Career Platform · Education Technology · Recruitment Tools

**Status label for the agency case study:** Public Live — owner-confirmed; independent smoke test pending

**Proposed external CTA:** Visit STRIDETO → `https://strideto.com/`

Do not activate the external CTA on the agency website until the current HTTPS destination and representative public workflows have been checked and recorded. The owner has confirmed that the site is active and live; this is distinct from independent verification performed during this review. The external web verifier could not fetch the destination.

### Overview

STRIDETO is documented as a Pakistan-focused career-intelligence platform. It brings public opportunity discovery together with tools intended to help students organize their career journey and help employers manage hiring workflows.

The platform's documented areas include jobs, scholarships, admissions, internships, exam preparation and career guidance. Its Career Intelligence features include student talent profiles, resume building, readiness scores, assessments, credentials, application tracking and a personalized career dashboard. An employer portal provides job and applicant workflows, candidate filtering, comparison and hiring recommendations. Administrative tools support content management, moderation, search reindexing, analytics and role-based access.

### The opportunity

Career and education opportunities can be spread across many sources and require different application steps. Students also need more than a list of openings: they need ways to organize applications, present their experience and understand their readiness. Employers need a structured way to publish opportunities and review applicants.

This paragraph is a product-positioning explanation derived from the repository's documented product scope. It is not a claim based on a measured market study or quantified user research.

### The product approach

STRIDETO brings three related experiences into one platform:

1. **Opportunity discovery** — browse jobs, scholarships, admissions, internships, exam preparation and career guidance.
2. **Career Intelligence** — maintain a talent profile, create resumes, view readiness information, complete assessments, manage credentials and track applications.
3. **Employer productivity** — publish and manage jobs, review applicants, apply intelligence filters, compare candidates and use documented hiring recommendations.

Administrative workflows support content operations, moderation, analytics and permission-based access.

### Capability highlights

| Area | Repository-documented capabilities |
|---|---|
| Opportunity marketplace | Jobs, scholarships, admissions, internships, exam preparation and career guidance |
| Student workspace | Talent Profile, resume builder, personalized career dashboard and application tracker |
| Career readiness | Readiness scores, assessments and credentials |
| Employer workspace | Job management, applicant review, candidate filters, comparison and hiring recommendations |
| Administration | CMS, moderation, search reindexing, analytics and Admin / Moderator / Editor roles |
| Scoring and intelligence | Deterministic scoring engines; README states paid AI is not required for launch |

Use the wording "documented capabilities" until each workflow has been checked against the current live product. Avoid inventing user counts, successful placements, application conversions, employer adoption, accuracy measurements or other outcomes.

## 2. Technology and architecture

The repository is structured as a client/server monorepo with `client/`, `server/`, `shared/`, `docs/` and `scripts/`.

| Layer | Technology evidence | Evidence state |
|---|---|---|
| Frontend | React 18, React Router 6, Vite 5, Tailwind CSS 3 | Client manifest + README |
| Backend | Node.js, Express 4 | Server manifest + README |
| Database | MongoDB with Mongoose 8 | Server manifest + README |
| Authentication | JWT access and refresh tokens | README and server dependency/config evidence |
| Optional cache/session support | Redis / ioredis | Declared optional/documented; confirm production enablement |
| Optional email | SMTP / Nodemailer | Declared optional/documented; confirm production enablement |
| Optional object/media storage | AWS S3 SDK and Cloudinary packages appear in server manifest | Package presence only; confirm active provider and production configuration |
| Optional payments | Stripe package appears in server manifest | Package presence only; do not claim payment processing is enabled without live workflow evidence |

**Manifest source pointers**
- Client package: `client/package.json`, blob `16fdf59170795b73fe8c6dd1acbcd5c858818a57`
- Server package: `server/package.json`, blob `8c391fcd1a4c96938473d056e5bd477fc92e9c7e`
- Root orchestration package: `package.json`, blob `f7e121584447cae771be81ceb4a4a6262406ba43`

The root package is an orchestration layer; use the nested client and server manifests for the actual application stack. Optional dependencies must not be presented as active production integrations without checking the related source configuration and live environment.

### Architecture summary

```text
Student / Employer / Admin
          |
          v
React + Vite client
          |
          v
Node.js + Express API
          |
          +---- MongoDB / Mongoose
          +---- JWT access and refresh authentication
          +---- Optional Redis
          +---- Optional SMTP / object storage / media services
```

This is a simplified logical view derived from repository documentation and manifests. It is not a verified production deployment diagram. Confirm the exact live hosting topology and integrations before publishing infrastructure-specific claims.

## 3. Project ownership and credits

The owner confirms STRIDETO is an SDC-owned product. The repository's `AUTHORS.md` and `NOTICE.md` identify:
- Hafiz Hamza Liaqat — Founder, Lead Developer and QA Engineer.
- Daniyal Abbas Shah — Co-Founder, Developer, UI/UX Designer and Web Specialist.

Preserve these credits in the final case study or linked project credits. The repository licence is MIT and its NOTICE reserves STRIDETO trademarks, logos and branding to the project owners unless otherwise stated. MIT software licensing must not be described as blanket permission for third-party images, fonts, screenshots or marks.

## 4. Visual evidence — do not publish the existing captures

The source repository lists 25 responsive PNG captures under `docs/screenshots/responsive/`. Three files were inspected during this review:

| Existing file | Observed issue | Decision |
|---|---|---|
| `home-desktop-1440.png` (blob `7e2c9e72a520fc7cce2be728426bf1c9e288ed8e`) | Shows a loading placeholder rather than a finished product screen | Do not use |
| `job-detail-desktop-1440.png` (blob `3d1bd2086d923d40d0d8efbdb02ba51699e4fb86`) | Shows old EduRozgaar identity, older navigation and clipped content | Do not use |
| `resume-builder-mobile-375.png` (blob `7947c894789c5f4794044cc87e7d5cffd2a8e776`) | Shows old EduRozgaar identity and a horizontally overflowing editor tab area | Do not use |

The existing `home-mobile-375.png` and `job-detail-mobile-375.png` also show the old EduRozgaar label/brand. Do not use these files as current STRIDETO evidence. The current live product's brand and interface must be freshly captured.

### Fresh screenshot capture plan

Capture from the current STRIDETO site using a safe, non-sensitive browser session:

1. Current homepage at desktop (1440px) and mobile (390px).
2. Opportunity search/listing page with a representative public query.
3. Opportunity/job detail page at desktop and mobile.
4. Student dashboard or Talent Profile using a synthetic demo account.
5. Resume builder using entirely synthetic personal details.
6. Employer job/applicant workflow using synthetic employer and candidate records.
7. Optional mobile menu and one representative assessment/readiness screen, if these workflows are currently active.

For each capture, record date/time, tested URL, viewport, product version/deployed SHA if available, owner approval, alt text and redaction review. Do not include real candidate/student records, private email addresses, internal admin data, credentials or API tokens.

## 5. Known limitations and claims boundary

- The repository's RC-2 implementation report (22 July 2026) records fuzzy search as partial at that time and describes the release candidate as approved for staging and Beta. Verify whether the fuzzy-search limitation remains before publishing it as current.
- A production-environment report dated 24 July 2026 records host configuration items that were still required at that time. This is historical evidence and must not be presented as the current deployment state after the owner's 9 December 2026 live-status confirmation.
- No independently measured user, employer, placement, revenue or conversion metrics were supplied in this review.
- No independent end-to-end live smoke test was completed in this update.
- Do not claim an AI-powered job-matching engine or paid AI service merely because the product uses the term "Career Intelligence"; the README explicitly documents deterministic scoring and says paid AI is not required for launch.

## 6. Publication checklist

- [x] SDC ownership confirmed by owner.
- [x] Owner reports STRIDETO active and publicly live at `https://strideto.com/`.
- [x] README, AUTHORS, NOTICE and MIT licence inspected.
- [x] Client/server manifests inspected.
- [x] Existing screenshot files checked; obsolete captures rejected.
- [ ] Current live site HTTPS/page-load and representative user workflows smoke-tested.
- [ ] Fresh, current-brand screenshots captured and approved.
- [ ] Optional production integrations confirmed from live configuration or source.
- [ ] Known limitation (fuzzy search) rechecked against current release.
- [ ] Final public copy, contributor credit and visual assets approved by owner.
- [ ] Agency-site Visit STRIDETO link enabled after external smoke test.

**Current editorial decision:** Prepare the case-study page using this draft, but do not publish an old screenshot. The live product can be linked after the separate URL/workflow verification step.

### Contributor-credit reconciliation

The repository's `AUTHORS.md`, `NOTICE.md` and `LICENSE` identify Daniyal Abbas Shah as Co-Founder, Developer, UI/UX Designer and Web Specialist. However, the inspected nested `client/package.json` and `server/package.json` use the author string "Syed Daniyal Abbas". This is a source-metadata inconsistency.

For the draft above, the named role credit follows the repository's dedicated AUTHORS/NOTICE and copyright attribution files. Before public publication, ask the owner to confirm the authoritative display name and whether the package author fields should be corrected in the STRIDETO repository. Do not silently normalize or change those source records from the agency repository.

## 9. Current product brand asset candidates — 9 December 2026

The repository's `client/public/branding/README.md` describes a current Strideto brand package:
- Tagline: **Every Step Toward Success.**
- Primary blue: `#2563EB`.
- Accent orange: `#F97316`.
- Light/dark lockup variants, symbol-only logo, favicons, social/feature and email image assets.

The `og-image.png` (blob `8e3e30f05abaa6ceaf9d8b0960d2ba1b9ff52184`) is a current branded cover image with the logo/wordmark. It is a brand asset, not a screenshot of the live product UI. Candidate for the agency case-study hero once owner approves reuse. The existing UI screenshots remain rejected because they still show the earlier EduRozgaar interface or loading state; capture the current Strideto application separately.

Current branding source files:
- `client/public/branding/logo.svg` — blob `d07b2bcf6c357e79d0ae5d52808b517476119dc0`
- `client/public/branding/logo-light.svg` — blob `3c31c3361640cb03cc435333802247a57caea154`
- `client/public/branding/logo-dark.svg` — blob `440ea3491684723408bc4f7427ddc9dec1db2d74`
- `client/public/branding/og-image.png` — blob `8e3e30f05abaa6ceaf9d8b0960d2ba1b9ff52184`

No asset has been copied to the agency repo in this step.
