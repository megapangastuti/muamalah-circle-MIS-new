# MCFITUR-35A — Notification History Preservation & Failure Handling

Act as a senior backend engineer specializing in Cloudflare Workers, KV, data integrity, and incremental refactoring.

## Background

The project has completed:

- MCFITUR-31 production stabilization.
- MCFITUR-32 reproducible build.
- MCFITUR-33 quota measurement.
- MCFITUR-34 regression testing and CI.
- Engineering Gate G1–G5.
- T7B.2 safe local development.
- Collaboration Safety.

Verify these statuses against repository evidence.

The authoritative application source is src/legacy/.

## Objective

Investigate and propose the smallest safe application code changes required to preserve notification history when KV operations fail.

Focus on data integrity and failure handling, not notification optimization.

## Phase 1 — Read-only preflight

Review:

- CLAUDE.md.
- README.md.
- docs/PROGRESS.md.
- docs/IMPLEMENTATION_PLAN.md.
- docs/MCFITUR-33-QUOTA-MEASUREMENT.md.
- Source-of-truth policy.
- Existing regression tests.
- Known issue registry.
- Active source fragments related to notifications.
- Existing KV helpers and failure handling.

Identify the exact current implementation of:

- Notification fan-out.
- Notification history reads.
- Notification history writes.
- KV read fallback behavior.
- KV write error handling.
- Digest writes.
- Notification mark-as-read operations.
- Primary business operation persistence.
- Notification delivery reporting.

Locate all relevant callers and shared helper dependencies.

## Known issues

Investigate and reproduce:

- KI-01: Notification history loss after KV read failure.
- KI-02: Partial notification delivery with insufficient failure reporting.
- KI-03: Silent digest write failure.

Confirm the current behavior using existing isolated test infrastructure.

Do not assume historical findings still apply without verification.

## Required design properties

The proposed solution must:

1. Distinguish a missing KV key from a failed KV read.
2. Never overwrite existing notification history after a failed read.
3. Handle malformed notification data without silently destroying existing history.
4. Preserve existing successful notification behavior.
5. Preserve existing notification schema, retention, ordering, limits, and TTL.
6. Preserve existing recipient selection and deduplication.
7. Make notification write failures observable without exposing personal information.
8. Avoid incorrectly reporting complete notification delivery.
9. Avoid causing duplicate primary business operations when notification delivery fails after the primary operation has already succeeded.
10. Preserve existing API contracts wherever possible.
11. Avoid unnecessary additional KV reads, writes, retries, or external API calls.
12. Distinguish notification failure handling from concurrent update protection.

Do not claim exactly-once delivery or atomic KV updates.

If a safe solution requires API contract changes, frontend changes, retries, or new persistence mechanisms, report the tradeoffs and request approval before implementation.

## Regression strategy

Propose focused tests for:

- Missing notification history.
- Existing valid notification history.
- KV read failure.
- Malformed stored notification history.
- KV write failure.
- Partial recipient delivery.
- Digest read or write failure.
- Successful notification delivery.
- Existing mark-as-read behavior.
- Primary operation success followed by notification failure.
- Resource usage before and after the proposed change.

Preserve all historical tests and immutable baselines.

Identify which active known-issue expectations and historical comparisons require an explicitly approved divergence.

Do not remove or weaken existing tests.

## Architecture constraints

- Cloudflare Workers remains the backend runtime.
- Notion remains the primary database.
- Existing KV remains available.
- Preserve Google and Zoom integrations.
- Preserve frontend design.
- No new database.
- No paid service.
- No new dependency.
- No full architecture rewrite.

## Explicitly out of scope

- MCFITUR-35B notification aggregation or coalescing.
- Notification frequency changes.
- Recipient selection changes.
- Email preference changes.
- MCFITUR-36 polling optimization.
- MCFITUR-37 email optimization.
- MCFITUR-38 concurrency mitigation.
- Large-scale modular extraction.
- Production deployment.

## Required report

Provide:

1. Current repository and branch status.
2. Exact source fragments and functions involved.
3. Existing notification execution flow.
4. Root cause of each verified known issue.
5. Reproduction evidence.
6. Proposed minimal fix.
7. Alternative approaches and tradeoffs.
8. Expected KV read/write impact.
9. Expected impact on existing API behavior.
10. Exact files requiring changes.
11. Required regression tests.
12. Required divergence approvals.
13. Risks and limitations.
14. Acceptance criteria.
15. Incremental implementation plan.

## Restrictions

Read-only analysis and isolated existing test execution only.

Do not modify application source, tests, baselines, registries, CI, or documentation.

Do not install dependencies.

Do not access production KV, Notion, Google, Zoom, or other production services.

Do not stage, commit, push, merge, or deploy.

Do not bypass privacy or permission restrictions.

Provide the report in Indonesian.

Wait for explicit implementation approval.
