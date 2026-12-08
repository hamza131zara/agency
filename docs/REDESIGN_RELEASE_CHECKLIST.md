# SDC Redesign — Release & Maintenance Checklist

**Status:** Template; must be completed for each release

## Before implementation
- [ ] Maintenance audit accepted.
- [ ] Current production commit and rollback path recorded.
- [ ] Approved design and page scope linked.
- [ ] Evidence/asset permissions recorded.
- [ ] No unresolved P0/P1 audit finding without written disposition.

## Pull request
- [ ] Branch is isolated and based on current main.
- [ ] PR scope is small and explicit.
- [ ] Existing routes and functions preserved or migration explicitly approved.
- [ ] No secrets or private customer data committed.
- [ ] Content and visual claims trace to evidence.
- [ ] Responsive screenshots attached.
- [ ] Keyboard and reduced-motion tests recorded.
- [ ] Accessibility automated and manual checks recorded.
- [ ] Performance impact measured.
- [ ] CI passes on exact head.

## Staging review
- [ ] Preview URL and exact commit recorded.
- [ ] Desktop/tablet/mobile review completed.
- [ ] Forms tested in actual staging environment.
- [ ] AI assistant checked without exposing secrets.
- [ ] Project links and statuses rechecked.
- [ ] Metadata, canonical, robots and sitemap checked.
- [ ] Security headers/CSP/redirects checked.
- [ ] Owner signs off on remaining claims/assets.

## Production release
- [ ] Owner explicitly approves deployment.
- [ ] Current production commit and backup/rollback mechanism verified.
- [ ] Deployment target, branch and build command confirmed.
- [ ] DNS/TLS/SSL/redirects verified.
- [ ] Inquiry delivery verified with real controlled test.
- [ ] Smoke tests pass on production.
- [ ] Rollback trigger and operator are known.
- [ ] Release SHA, time and post-deploy checks recorded.

## Post-launch maintenance
- [ ] Availability/errors monitored.
- [ ] Forms/AI integrations periodically checked.
- [ ] Security/dependency advisories reviewed.
- [ ] Project statuses and live demos rechecked.
- [ ] Asset permissions and content approvals retained.
- [ ] Backup/restore evidence refreshed.
- [ ] Performance and accessibility regression checks scheduled.
