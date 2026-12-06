# MCFITUR-33 — Notification Fan-out and Resource Quota Measurement

## Role

Act as a senior software engineer specializing in Cloudflare Workers, Cloudflare KV, JavaScript performance engineering, API integrations, testing, and incremental legacy application refactoring.

## Project context

This project is the Muamalah Circle Management Information System (MIS).

The existing technology stack must be preserved:

- Vanilla HTML, CSS, and JavaScript.
- Cloudflare Workers as the backend runtime.
- Notion as the primary database.
- Existing Cloudflare KV.
- Google OAuth, Google Drive, Google Calendar, Gmail, and Zoom integrations.
- Existing manual deployment workflow.

MCFITUR-31 production stabilization has been completed.

MCFITUR-32 R0 and F0 engineering foundation have been completed.

Relevant checkpoints:

- Original baseline: 3e86fa3.
- R0 checkpoint: 4e6cf40.
- F0 checkpoint: d8b5970.
- F0 actual Git message: [REFACTOR] refactor structure.

The F0 build generates dist/worker.js from 36 ordered legacy fragments.

The generated artifact is byte-for-byte identical to the MCFITUR-31 release artifact.

Canonical SHA256:

6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0

Canonical artifact size: 1,362,976 bytes.

The existing historical release artifact remains authoritative.

The extracted fragments are experimental development sources and must not be modified until the generated-artifact regression testing foundation is completed and explicitly approved.

## Primary objective

Identify and quantify the application's resource consumption before implementing performance optimizations.

The community expects approximately 28 volunteers to join.

The application must remain functional within the existing infrastructure and quota constraints.

The primary concerns are:

1. Notification fan-out causing excessive KV writes.
2. Repeated KV reads.
3. Excessive frontend polling.
4. Duplicate Worker requests.
5. Unnecessary Notion API calls.
6. Repeated Google and Zoom token requests.
7. Potential quota exhaustion during normal volunteer activity.
8. Existing read-modify-write concurrency risks.

This task is measurement and analysis only.

Do not implement production optimizations.

## Phase 0 — Read-only preflight

Read:

- CLAUDE.md
- README.md
- docs/PROGRESS.md
- docs/POST_STABILIZATION_ASSESSMENT.md
- docs/RELEASE_NOTES_MCFITUR31.md
- Existing engineering foundation documentation
- Existing test harness documentation
- Existing measurement scripts

Inspect:

- Current Git branch and HEAD.
- Working-tree status.
- The presence of the approved R0 and F0 checkpoints in the current branch ancestry.
- scripts/build.mjs
- scripts/verify-artifact.mjs
- scripts/tests/identity-build.test.mjs
- alat-uji/mcfitur31/test-dist.mjs
- Existing test harness and mocks.
- Existing auxiliary measurement scripts, including f19-measure.mjs.

Verify the identity build and canonical artifact.

Identify existing reusable measurement utilities.

Do not access production systems.

Do not modify files during Phase 0.

Provide a preflight report containing:

1. Current repository status.
2. Verified baseline.
3. Available measurement infrastructure.
4. Proposed measurement methodology.
5. Proposed files to create.
6. Expected limitations.
7. Risks and assumptions.

Stop and wait for explicit approval before implementation.

## Phase 1 — Resource consumption inventory

After approval, inspect the canonical application and identify resource-consuming operations.

### Backend inventory

Identify:

- Worker routes and HTTP methods.
- Authentication and authorization operations.
- KV get, put, delete, and list operations.
- Notion API calls.
- Notion pagination.
- Notion retries.
- Google API calls.
- Google OAuth token requests.
- Zoom API calls.
- Zoom token requests.
- Scheduled jobs.
- Notification creation and fan-out.
- Session lifecycle operations.
- Project document read-modify-write operations.

For each relevant operation, record:

- Route or function.
- Source location.
- Trigger.
- Resource type.
- Expected frequency.
- Scaling factor.
- Potential quota impact.
- Whether the operation is conditional.

Distinguish static analysis from measured execution.

## Phase 2 — Offline measurement harness

Create an isolated measurement harness using Node.js built-in modules and existing test utilities where appropriate.

Prefer loading the exact generated dist/worker.js artifact through its real exported handlers.

Do not modify the application artifact to add instrumentation.

If a test-only instrumented copy is necessary, create it in an isolated temporary directory and explicitly distinguish it from the exact generated artifact.

Use synthetic fixtures and mocked dependencies.

Instrument:

### Cloudflare KV

Count:

- get
- put
- delete
- list

Record:

- Operation count.
- Attempted operations.
- Successful operations.
- Failed operations.
- Repeated operations against the same synthetic key.
- Operation category.
- Payload size where measurable.

Do not record real user identifiers or sensitive values.

### External APIs

Count:

- Notion requests by method and endpoint category.
- Google API requests.
- Google token requests.
- Zoom API requests.
- Zoom token requests.
- Retries and pagination.

Use mocked responses only.

Reject unexpected external network access.

### Worker handlers

Count:

- Explicit fetch handler invocations.
- Scheduled handler invocations.
- Response status codes.
- Failed requests.

Clearly distinguish simulated handler invocations from Cloudflare production billing metrics.

### Frontend requests

Inspect the embedded frontend JavaScript and identify:

- Initial page-load requests.
- Dashboard initialization.
- Repeated requests.
- Polling intervals.
- Visibility-dependent polling.
- Presence-related requests.
- Notification polling.
- Forum polling.
- Project refresh requests.
- Timer cleanup.
- Service worker behavior.

Where browser execution is unavailable, report frontend findings as static analysis or simulation, not measured browser traffic.

## Phase 3 — User activity scenarios

Measure the following scenarios where supported by the existing offline infrastructure:

1. Opening the application without a session.
2. Authentication callback using mocked OAuth responses.
3. Opening the dashboard.
4. Opening an existing project.
5. Opening the project member list.
6. Opening task management.
7. Creating a task.
8. Updating task status.
9. Opening the forum.
10. Sending a forum message.
11. Replying to a forum message.
12. Opening notifications.
13. Marking notifications as read.
14. Opening meeting information.
15. Opening survey information.
16. Session refresh.
17. Logout.
18. Idle activity for 30 minutes.
19. Idle activity for 60 minutes.
20. Scheduled hourly and daily jobs.

Measure cold-cache and warm-cache scenarios separately where applicable.

Do not invent results for unsupported scenarios.

Use NOT MEASURED or NOT VERIFIED with an explanation.

## Phase 4 — Notification fan-out analysis

This is the highest-priority measurement.

Identify the notification creation path and all relevant callers.

Investigate:

- Number of eligible recipients.
- Sender exclusion.
- Role and permission filtering.
- Notification preferences.
- Duplicate recipients.
- Read-modify-write operations.
- KV reads and writes per recipient.
- Additional project writes.
- Notification payload growth.
- Failure handling.
- Partial notification delivery.
- Retry behavior.
- Concurrent update risks.

Measure synthetic projects with:

- 1 member.
- 5 members.
- 10 members.
- 28 members.
- 50 members.
- 100 members.

For each project size, measure:

- One forum message.
- Ten forum messages.
- Task creation.
- Task status update.
- Other notification-producing actions discovered during inspection.

Report the measured resource consumption per action.

Determine whether notification cost scales as O(1), O(n), or another relationship.

Separate recipient-specific operations from fixed overhead.

Do not assume every project member receives every notification.

## Phase 5 — Quota exhaustion and failure scenarios

Using mocked infrastructure only, investigate:

- KV write quota exhaustion.
- KV read quota exhaustion.
- Notion HTTP 429.
- Notion HTTP 5xx.
- External API failures.
- Partial notification fan-out failures.
- Concurrent read-modify-write operations.
- Retry amplification.

Identify:

- User-visible behavior.
- HTTP response status.
- Whether primary application actions fail.
- Whether notifications are partially delivered.
- Whether retries can duplicate operations.
- Whether data loss or inconsistent state is possible.

Do not implement fixes.

Do not perform production load testing.

## Phase 6 — Daily workload model

Create a configurable workload model for approximately 28 volunteers.

Include:

- Number of active users.
- Number of sessions per user.
- Average session duration.
- Dashboard visits.
- Project visits.
- Forum visits.
- Forum messages.
- Task creations.
- Task updates.
- Notification reads.
- Polling frequency.
- Scheduled jobs.
- Cache-hit assumptions.
- Retry assumptions.

Provide three scenarios:

1. Low activity.
2. Expected activity.
3. High activity.

Use measured operation costs whenever available.

Label assumptions explicitly.

Estimate daily:

- Worker invocations.
- KV reads.
- KV writes.
- KV deletes and lists.
- Notion API calls.
- Google API calls.
- Zoom API calls.

Distinguish:

- Measured offline operation counts.
- Model-based estimates.
- Historical production metrics.
- Unknown production metrics.

Do not present estimates as actual production analytics.

Do not claim current Cloudflare plan limits are verified unless supported by current official documentation or owner-provided evidence.

Provide a configurable quota model rather than hardcoding assumptions as permanent platform limits.

## Phase 7 — Optimization recommendations

Rank findings by:

- Estimated resource savings.
- Implementation effort.
- Regression risk.
- Data integrity risk.
- User experience impact.
- Compatibility with existing infrastructure.
- Dependency on MCFITUR-34.

For each recommendation, provide:

- Current behavior.
- Supporting measurement.
- Proposed future change.
- Estimated resource reduction.
- Assumptions.
- Risks.
- Required regression coverage.
- Acceptance criteria.
- Rollback strategy.

Consider, but do not implement:

- Notification aggregation.
- Notification deduplication.
- Lazy notification generation.
- Alternative notification delivery strategies.
- Polling reduction.
- Visibility-aware polling.
- Request deduplication.
- Request-scoped caching.
- Safe token reuse.
- Notion request optimization.
- Static asset delivery.
- Safe project data mutation strategies.

Do not silently remove or weaken existing notification functionality.

Do not introduce KV-based locking as a guaranteed concurrency solution.

Do not introduce new databases, paid services, or infrastructure migrations.

## Phase 8 — Deliverables

Preferred new files, subject to Phase 0 approval:

- alat-uji/mcfitur33/measure-quota.mjs
- alat-uji/mcfitur33/fixtures.mjs
- alat-uji/mcfitur33/workload-model.mjs
- alat-uji/mcfitur33/README.md
- docs/MCFITUR-33-QUOTA-MEASUREMENT.md

Keep the implementation small.

Reuse existing mocks where safe.

Do not create unnecessary frameworks or abstractions.

The measurement scripts must:

- Run offline.
- Use synthetic data.
- Require no production credentials.
- Require no new dependencies.
- Produce reproducible results where applicable.
- Clean up temporary files.
- Fail clearly on unexpected network access.
- Preserve historical release artifacts.
- Preserve the real dist/worker.js.
- Preserve existing regression suites.
- Avoid machine-specific absolute paths.

## Final verification

After implementation:

1. Run the identity build.
2. Run identity verification with the hash bridge.
3. Run existing negative-path tooling tests.
4. Run the direct generated-artifact smoke test.
5. Run the new measurement harness.
6. Verify the measurement harness is reproducible.
7. Verify the canonical artifact SHA256 and size remain unchanged.
8. Verify historical release artifacts remain unchanged.
9. Verify src/legacy fragments remain unchanged.
10. Verify existing tests remain unchanged.
11. Verify no production network access occurred.
12. Verify no production configuration changed.
13. Review Git status and diff.

Stop if any mandatory verification fails.

## Final report

Provide:

1. Executive summary.
2. Measurement methodology.
3. Backend resource consumption inventory.
4. Frontend request and polling inventory.
5. Per-scenario measurement table.
6. Notification fan-out scaling table.
7. Low, expected, and high daily workload estimates.
8. Quota exhaustion and failure behavior.
9. Top resource consumption bottlenecks.
10. Ranked optimization recommendations.
11. Estimated savings and supporting assumptions.
12. Proposed scope for MCFITUR-35.
13. Required regression coverage for MCFITUR-34.
14. New files and commands.
15. Verification results.
16. Remaining risks and limitations.
17. Acceptance checklist.

Use PASS, FAIL, NOT MEASURED, and NOT VERIFIED accurately.

## Strict constraints

Do not:

- Modify application logic.
- Modify source fragments.
- Modify historical release artifacts.
- Modify existing regression tests.
- Switch the source of truth.
- Change UI or user workflows.
- Change authentication or authorization behavior.
- Change Notion schemas or database identifiers.
- Change KV data structures.
- Access production Notion, KV, Cloudflare, Google, or Zoom resources.
- Perform production load testing.
- Install dependencies.
- Introduce new databases.
- Introduce paid services.
- Bypass privacy or security restrictions.
- Stage, commit, push, merge, or deploy.
- Start MCFITUR-34 or MCFITUR-35.

Begin with Phase 0 only.

Stop after the read-only preflight report and wait for explicit approval.
