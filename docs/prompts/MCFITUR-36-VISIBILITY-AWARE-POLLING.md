# MCFITUR-36 — Visibility-Aware Polling Optimization

Act as a senior frontend and Cloudflare Workers engineer specializing in vanilla JavaScript, browser lifecycle management, application performance, and resource optimization.

## Background

The application uses:

- Cloudflare Workers.
- Cloudflare KV.
- Notion as the primary database.
- Vanilla HTML, CSS, and JavaScript.
- Existing Google and Zoom integrations.
- An incremental modular monolith architecture.

The authoritative application source is src/legacy/.

Review the current repository evidence for:

- MCFITUR-31 through MCFITUR-34.
- Engineering Gate G1–G5.
- T7B.2 safe local development.
- Collaboration Safety.
- MCFITUR-35A.

Do not assume a task is completed or deployed without evidence.

MCFITUR-35B remains deferred pending owner approval.

## Objective

Reduce unnecessary Cloudflare Worker requests and downstream KV or external API operations caused by frontend polling.

Preserve existing functionality, UI design, business rules, and active-user experience.

Focus on polling lifecycle management, not a general frontend rewrite.

## Phase 1 — Read-only preflight

Review:

- CLAUDE.md.
- README.md.
- docs/PROGRESS.md.
- docs/IMPLEMENTATION_PLAN.md.
- docs/MCFITUR-33-QUOTA-MEASUREMENT.md.
- MCFITUR-35A implementation documentation.
- Existing frontend source and embedded frontend assets.
- Existing regression infrastructure.
- Known issue and characterization registries.
- Safe local development environment.

Confirm the current branch, working tree, active artifact identity, and mandatory regression status.

## 1. Complete polling inventory

Identify every recurring frontend request mechanism, including:

- setInterval.
- Recursive setTimeout.
- Visibility-change handlers.
- Focus and blur handlers.
- Route or view lifecycle handlers.
- Retry timers.
- Notification polling.
- Presence polling.
- Forum polling.
- Hari H polling.
- Dashboard refresh.
- Google and Zoom status refresh.
- Any other recurring requests.

For each mechanism, report:

- Source file and function.
- Endpoint.
- Polling interval.
- Initialization trigger.
- Cleanup mechanism.
- Active view requirements.
- Hidden-tab behavior.
- Logout behavior.
- Whether overlapping requests are possible.
- Whether duplicate timers are possible.
- Whether background execution is functionally required.

Distinguish network polling from local-only UI timers.

Do not modify unrelated timers.

## 2. Verify previous findings

Reproduce the MCFITUR-33 observations:

- Ping polling at approximately 60 seconds.
- Notification polling at approximately 120 seconds.
- Forum polling at approximately 45 seconds.
- Hari H polling at approximately 20 seconds.
- Existing hidden-tab behavior.

Treat these as historical findings, not guaranteed current behavior.

Verify against the current active application.

## 3. Lifecycle analysis

Analyze behavior during:

- Initial login.
- Navigation between dashboard and projects.
- Opening and closing a forum.
- Switching between projects.
- Switching browser tabs.
- Minimizing the browser.
- Returning to a visible tab.
- Window focus changes.
- Mobile background and foreground transitions.
- Logout.
- Login with another user.
- Session expiration.
- Slow network responses.
- Failed requests.
- Multiple open application tabs.

Identify timer leaks, duplicate intervals, stale responses, unnecessary requests, and overlapping requests.

## 4. Proposed optimization

Propose the smallest safe implementation using browser lifecycle APIs where appropriate.

Consider:

- document.visibilityState.
- visibilitychange.
- Idempotent timer initialization.
- Timer cleanup.
- In-flight request guards.
- Request cancellation where safe.
- Controlled refresh when the tab becomes visible.
- Protection against duplicate resume requests.
- Prevention of stale responses updating a different project or logged-out session.

Preserve existing polling intervals while the relevant view is active and visible.

Do not introduce a universal polling manager unless the analysis demonstrates that it is necessary.

Prefer a narrowly scoped reusable helper over a broad architecture rewrite.

Do not pause background functionality that is required for reminders, scheduled events, notification delivery, or other approved business behavior.

If a polling optimization changes user-visible behavior, identify it explicitly and request approval.

## 5. Resource measurement

Use isolated fixtures and existing test infrastructure.

Measure comparable scenarios for:

- One active visible user.
- One hidden browser tab.
- Repeated visibility transitions.
- Repeated project navigation.
- Slow requests.
- Logout and login.
- Forum polling.
- Hari H polling.
- Existing notification and presence polling.

Report:

- Worker request counts.
- KV read counts.
- KV write counts.
- External API calls.
- Timer counts.
- Duplicate requests.
- Maximum concurrent requests.

Use deterministic virtual time where possible.

Distinguish measured results from workload projections.

Do not claim production savings based solely on theoretical calculations.

## 6. Regression strategy

Propose tests proving:

- Visible-tab functionality remains unchanged.
- Existing polling intervals are preserved.
- Unnecessary hidden-tab requests stop.
- Returning to a visible tab refreshes data correctly.
- Resume does not create duplicate timers.
- Requests do not overlap unnecessarily.
- Project navigation cleans up old timers.
- Logout stops authenticated polling.
- Login restores the correct polling lifecycle.
- Stale responses do not update the wrong view.
- Existing notification badges remain correct.
- Existing forum functionality remains correct.
- Existing Hari H and Zoom functionality remains correct.
- Existing MCFITUR-35A correctness tests remain mandatory and passing.

Use the existing regression infrastructure.

Identify required reviewedAssets entries, active equivalents, known-issue changes, or historical divergences.

Do not modify historical baselines or regression expectations.

## 7. Architecture constraints

- Preserve Cloudflare Workers.
- Preserve Notion as the primary database.
- Preserve existing KV.
- Preserve Google and Zoom integrations.
- Preserve vanilla JavaScript.
- Preserve existing UI and CSS.
- No new database.
- No new paid service.
- No new dependency.
- No full frontend rewrite.
- No WebSocket or SSE migration.

## 8. Explicitly out of scope

- MCFITUR-35B notification aggregation.
- MCFITUR-37 email optimization.
- MCFITUR-37A digest delivery reliability.
- MCFITUR-38 concurrency mitigation.
- Cross-tab leader election unless separately approved.
- Changes to notification frequency.
- Changes to recipient selection.
- Changes to existing API contracts.
- Production deployment.

## 9. Required report

Provide a detailed report containing:

1. Repository and branch status.
2. Complete polling inventory.
3. Verified existing behavior.
4. Polling lifecycle diagrams.
5. Identified resource waste.
6. Exact source files and functions involved.
7. Recommended minimal implementation.
8. Alternative approaches and tradeoffs.
9. User-visible behavior changes requiring approval.
10. Actual baseline resource measurements.
11. Projected resource savings.
12. Proposed regression tests.
13. Required registry and asset approvals.
14. Risks and limitations.
15. Incremental implementation plan.
16. Acceptance criteria.

Prioritize recommendations by impact, implementation complexity, and regression risk.

## 10. Restrictions

Read-only analysis and isolated test execution only.

Do not:

- Modify application source.
- Modify frontend assets.
- Modify tests or registries.
- Modify historical artifacts.
- Modify CI or documentation.
- Install dependencies.
- Access production services.
- Modify Notion.
- Stage, commit, push, merge, or deploy.
- Bypass privacy or permission controls.

Provide the report in Indonesian.

Stop after preflight analysis and wait for explicit implementation approval.
