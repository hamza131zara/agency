# SDC Redesign Phase 2 — Task Log

**Phase:** R2 — Content & Evidence Readiness  
**Branch:** `docs/redesign-r2-project-evidence-recheck`  
**Base:** `main`  
**Review date:** 8 December 2026  
**Status:** Source-repository recheck completed for five project candidates; live verification and publication approvals remain open.

## Step register

| Step | Task | Status | Evidence / note |
|---|---|---|---|
| R2.0.1 | Create R2 evidence-review branch | Complete | `docs/redesign-r2-project-evidence-recheck` created from main |
| R2.1.1 | Refresh STRIDETO repository metadata, README and latest commit | Complete | README blob `7530576`; commit `f2fbfd6`, dated 17 Sep 2026 |
| R2.1.2 | Refresh RegexLab repository metadata, README and latest commit | Complete | README blob `70f45f0`; commit `52d9893`, dated 19 Oct 2026 |
| R2.1.3 | Refresh JotJSON repository metadata, README and latest commit | Complete | README blob `07a2c2e`; commit `56dbf63`, dated 18 Oct 2026 |
| R2.1.4 | Refresh SiteIntel Pulse repository metadata, README and latest commit | Complete | README blob `52b4f1b`; commit `6e90369`, dated 2 Nov 2026 |
| R2.1.5 | Refresh Free AI Mixer repository metadata, README and latest commit | Complete | README blob `cb1fdf2`; commit `cafeb3e`, dated 4 Jul 2026 |
| R2.2.1 | Inspect source LICENSE files | Partial | STRIDETO, RegexLab and JotJSON root LICENSE files contain MIT terms; SiteIntel/Free AI Mixer root LICENSE/LICENSE.md/NOTICE.md paths returned 404; wider notice/dependency review remains |
| R2.3.1 | Inventory existing project screenshot locations | Partial | STRIDETO 25 responsive PNG entries, RegexLab 7 PNG entries, JotJSON 6 PNG entries; SiteIntel public folder only .gitkeep; Free AI Mixer docs-asset inventory pending |
| R2.4.1 | Recheck current live application/demo URLs | Pending | Live browser access/testing not completed |
| R2.4.2 | Reconcile SiteIntel public/live wording with static showcase boundary | Pending | Owner decision needed before public copy changes |
| R2.4.3 | Verify Free AI Mixer generation API and safe demo availability | Pending | No configured public generation endpoint verified |
| R2.5.1 | Confirm exact SDC contribution/relationship for all five projects | Pending | Requires owner evidence/approval; repository presence is insufficient |
| R2.5.2 | Approve exact image/video/logo assets and publication channels | Pending | Asset-specific rights, sensitive-data review and approval needed |
| R2.6.1 | Finalize case-study vs project-note classification | Pending | Depends on verified scope, attribution and approved evidence |

## Decisions recorded

- Repository documentation is source evidence, not proof of production uptime or SDC delivery.
- STRIDETO, RegexLab and JotJSON source repositories declare MIT terms in their LICENSE files; MIT source licensing does not provide blanket permission for project trademarks, third-party visuals, screenshots or private content.
- STRIDETO's LICENSE explicitly reserves project trademarks, logos and branding to project owners unless separately stated.
- RegexLab and JotJSON have screenshot directories with PNG captures, but no SDC publication permission was supplied in this review.
- SiteIntel's README contains both a public/live headline and a clear statement that GitHub Pages is a static showcase; full scanner requires native Node.js. Keep its SDC catalogue status In development until an actual hosted scanner and owner approval are verified.
- Free AI Mixer README requires configured scene-generation API endpoints; no public generation demo was confirmed.
- No project contribution, client relationship, testimonial, outcome, commercial availability or user metric is inferred from repository presence.

## Findings to carry forward

1. Refresh the five project records in the visual governance register only after owner decisions and exact asset approval.
2. Confirm the status of STRIDETO, RegexLab and JotJSON using live routes and safe test journeys.
3. Resolve the SiteIntel README headline/static-showcase inconsistency with its owner.
4. Confirm whether Free AI Mixer can be demonstrated safely with a configured provider and approved synthetic data.
5. Verify licence, trademark, screenshot and third-party asset conditions per project before public use.

## Update template for each next step

### Step ID — [R2.x.y]
- Date:
- Branch / commit:
- Objective:
- Files/repositories/routes reviewed:
- Findings:
- Evidence links:
- Test/live check:
- Result:
- Owner permission/decision:
- Follow-up:


## Additional licence-path check — 8 December 2026

Exact root paths `LICENSE`, `LICENSE.md` and `NOTICE.md` were checked for SiteIntel Pulse and Free AI Mixer. Each lookup returned 404. This records only the absence of those specific root files; licence terms or notices may exist in other paths, dependencies or asset directories and remain to be reviewed.


## Cross-phase R1 QA correction — 8 December 2026

R1 finding R1-F04 was resolved by merged test-only PR #59:
- Merge commit `d07e0c44b0ebb114e0603b2d841fb4a004003457`.
- Exact-head CI [#48085112858](https://github.com/hamza131zara/agency/actions/runs/48085112858) passed all three GitHub Actions jobs.
- Responsive and accessibility Playwright route lists now each contain the five product detail pages, reaching the full 30 HTML routes.

This does not close R1 as a whole: the remaining manual accessibility/performance, assistant overlap and production mapping checks remain recorded in the R1 audit.


## R2 cross-phase checkpoint — 8 December 2026

R1-F04 has now been corrected and verified after merge:
- PR #59 merged to `main` at `d07e0c44b0ebb114e0603b2d841fb4a004003457`.
- Exact-head CI #48085112858 passed all three jobs.
- Post-merge main CI #48085892819 passed all three jobs.
- Both responsive and axe route arrays now include all 30 public HTML routes.

R2 source documentation has been prepared in PR #60. The source review does not itself approve SDC project attribution or visual publication permissions.


## Owner decision register preparation — 8 December 2026

The R2 source recheck now contains an explicit five-project decision register. For STRIDETO, RegexLab, JotJSON, SiteIntel Pulse and Free AI Mixer, the SDC relationship, specific contribution, current live status, approved visual assets and SDC demo test remain unconfirmed or not recorded.

No image may be published and no agency-delivery claim may be added until the owner confirms the relationship and records asset-specific rights, scope, redaction and approval.
