# SDC Redesign — Implementation & Phase Documentation Playbook

**Status:** Mandatory working standard for R0–R13  
**Purpose:** Ensure every future design, code and release step is documented for future maintenance and continuation.

## 1. Source-of-truth hierarchy

1. Current approved design brief and owner decisions.
2. `docs/REDESIGN_MASTER_ROADMAP.md`.
3. Phase-specific execution plan and acceptance criteria.
4. Phase task log and findings/decision registers.
5. Approved visual prototype, component specs and content/evidence records.
6. Pull request, CI and visual QA evidence.

Historical `PHASE_1_*` through `PHASE_6_*` platform documents remain historical. Use redesign prefix `R` for new work.

## 2. Before starting each phase

- Read the predecessor phase closeout.
- Check the current `main` SHA and branch status.
- Confirm dependencies and owner decisions.
- Record the scope, excluded work and acceptance criteria.
- Identify existing functionality/routes that must be preserved.
- Confirm evidence/assets/permissions needed.
- Create an isolated branch from the latest approved base.
- Never work directly on `main`.

Suggested branch pattern:
- `docs/redesign-rN-topic` for documentation-only work.
- `design/redesign-rN-topic` for design prototype artifacts where appropriate.
- `feat/redesign-rN-topic` for implementation.
- `fix/redesign-rN-topic` for targeted corrections.

## 3. Required task record

Every implementation step receives a stable ID such as `R7.2.1` and records:

- Step ID and title.
- Date and responsible reviewer.
- Objective / user benefit.
- Dependencies and acceptance criteria.
- Branch, base SHA and implementation commit SHA.
- Exact files, routes, components and assets changed.
- Existing behavior preserved or intentionally migrated.
- Source for copy, claims and media.
- Responsive behavior at target breakpoints.
- Keyboard, focus, touch and reduced-motion behavior.
- Security/privacy considerations.
- Performance/bundle/media impact.
- Commands, tests and exact outcomes.
- Before/after screenshots or recording links for UI work.
- Known limitations and follow-up issue links.
- Owner decision and approval state.
- Deployment state (not started, preview, staging, production).

## 4. Pull request requirements

Every PR should contain:
1. Summary and user problem.
2. Scope and explicit non-goals.
3. UX/design reference.
4. Existing behavior preserved.
5. Files/routes/components changed.
6. Test commands and results.
7. Responsive/accessibility evidence.
8. Performance/security notes.
9. Content/evidence permissions.
10. Rollback or revert notes.
11. Deployment status and owner approval state.

Prefer small, logically separated PRs. No broad framework migration, package replacement or design rewrite without an ADR and owner approval.

## 5. UI implementation sequence

For each major UI experience:
1. Confirm approved visual source/target.
2. Build semantic structure and content first.
3. Build responsive layout and component states.
4. Add icons and micro-interactions.
5. Add motion/3D progressively, after static fallback.
6. Add real project media only from approved asset records.
7. Implement loading, empty, error, success and unavailable states.
8. Add keyboard, touch and reduced-motion support.
9. Capture desktop/tablet/mobile before/after screenshots.
10. Run the affected route suite and the full regression suite.
11. Record CI exact-head result and reviewer acceptance.

## 6. Content and visual governance

- Never invent client identities, project contributions, outcomes, testimonials, team credentials, metrics or technology stacks.
- A repository README is not proof of production availability.
- Label conceptual/illustrative visuals clearly.
- Keep Live, In development, Planned, Retired and Excluded statuses accurate.
- Every authentic screenshot/logo/video requires asset-level source, rights, permission scope, sensitive-data review, approver, approval date and recheck date.
- Remove credentials, API keys, personal/customer data, private URLs and internal dashboards from public media.
- If permission is missing, omit the asset or retain an explicitly illustrative fallback.

## 7. Required test standard

Minimum responsive viewports: 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920px, with a real mid-range mobile device during final review.

Required checks as applicable:
- Site/link/metadata validation.
- JavaScript and PHP syntax.
- Netlify static build.
- PHP inquiry endpoint smoke test.
- Playwright route/interaction tests.
- Search/filter and quick-view tests.
- Responsive overflow/layout screenshots.
- Axe automated accessibility checks.
- Manual keyboard and screen-reader review.
- Reduced-motion checks.
- Project/content/evidence validators.
- Security headers/CSP and third-party-origin review.
- LCP/INP/CLS and transferred-byte measurement.

Automated test success is not manual owner acceptance or production deployment approval.

## 8. Phase closeout template

- Phase and objective.
- Scope delivered.
- Steps completed / deferred.
- Key design and technical decisions.
- Changed files/routes/assets.
- CI/test evidence and exact SHAs.
- Responsive/accessibility/performance results.
- Owner approvals and evidence permissions.
- Known issues and unresolved risks.
- Deployment status.
- Rollback details.
- Next-phase dependencies.
- Owner acceptance.

## 9. Release protection

- No production changes during R0/R1 maintenance audit.
- No application edits before final visual prototype approval at R6.
- No deployment without explicit release approval.
- Secrets never go into docs, source, screenshots or chat.
- Preserve production and current deployment until a staged, reversible release has been approved.
