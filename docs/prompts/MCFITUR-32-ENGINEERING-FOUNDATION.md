# MCFITUR-32 — Repository Synchronization & Reproducible Identity Build

## Role

Act as a senior software engineer specializing in Cloudflare Workers, JavaScript, incremental refactoring, software architecture, and regression testing.

## Context

The MIS Muamalah Circle application is currently running in production using MCFITUR-31.

The owner has reported successful production deployment and smoke testing with 15 PASS and 0 FAIL.

The long-term objectives are:

- Improve code readability and maintainability.
- Incrementally establish a modular monolith architecture.
- Apply pragmatic Clean Architecture selectively to complex business domains.
- Reduce unnecessary Worker requests, KV operations, and external API calls.
- Preserve existing functionality, UI, business rules, and owner workflows.

This task is strictly an engineering foundation task, not a performance optimization or business logic refactoring task.

## Approved Architecture Direction

- Modular monolith organized by feature.
- Selective Clean Architecture for projects, access/auth, and notifications.
- Vanilla HTML, CSS, and JavaScript remain unchanged.
- Cloudflare Workers remains the backend runtime.
- Notion remains the primary database.
- Existing Cloudflare KV data and bindings must be preserved.
- Google OAuth, Drive, Calendar, Gmail, and Zoom integrations must be preserved.
- Existing manual deployment workflow must remain supported.

## Mandatory Preparation

Read and understand:

- CLAUDE.md
- README.md
- docs/PROGRESS.md
- docs/RELEASE_NOTES_MCFITUR31.md
- The post-stabilization architecture assessment, if available.
- Existing MCFITUR-31 build and test scripts.

Inspect the actual repository before making assumptions.

Verify:

- Repository root.
- Current branch and HEAD.
- Working tree status.
- Existing release artifacts.
- Git index and working-tree line endings.
- Existing test execution commands.
- Documented release checksum.

Do not discard, overwrite, or stash unrelated user changes without approval.

## Stage A — R0: Repository Synchronization

1. Synchronize outdated documentation with the actual repository.
2. Record the owner-reported MCFITUR-31 deployment and smoke test results.
3. Do not invent deployment IDs, dates, or production metrics.
4. Correct outdated references in README.md and CLAUDE.md.
5. Introduce appropriate LF line-ending rules in .gitattributes.
6. Explain how working-tree normalization will be performed safely.
7. Preserve all existing release artifact contents.
8. Do not perform repository-wide renormalization.

Before refreshing existing tracked files, show the exact commands and wait for approval.

Create a checkpoint after R0 and report the changes.

## Stage B — F0: Reproducible Identity Build

Proceed only after R0 has been verified and approved.

### Objective

Reconstruct the MCFITUR-31 release artifact from ordered, editable source fragments without changing a single byte of the generated artifact.

### Implementation Scope

Create:

- src/legacy/
- scripts/extract-artifact.mjs
- scripts/build.mjs
- scripts/verify-artifact.mjs
- dist/ (git-ignored)

Use Node.js built-in modules only.

Extract source fragments from the canonical LF release artifact stored in Git.

Use stable top-level boundaries based on actual code inspection.

Preserve:

- Original source order.
- Original whitespace.
- Original identifiers.
- Original comments.
- Embedded base64 and gzip blobs.
- Router dispatch order.
- Existing exports.
- All existing application behavior.

Do not rename, format, simplify, or rewrite extracted code.

The source fragments are ordered build inputs, not independent ES modules at this stage.

The build must concatenate fragments deterministically into dist/worker.js.

### Artifact Verification

Verify the canonical release artifact against the documented baseline:

Expected SHA256:

6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0

Expected size:

1,362,976 bytes.

If the canonical artifact does not match the documented baseline, stop and report the discrepancy. Do not silently change the expected checksum.

Verify:

- Byte-for-byte equality.
- SHA256 equality.
- File size.
- Syntax validity.
- Existing default export and runReminders export.
- Successful decompression of embedded gzip blobs.
- Deterministic output across three consecutive builds.

### Regression Testing

Run all eight existing MCFITUR-31 test suites.

Preserve existing tests without weakening assertions.

Expected historical baseline: 666 passed, 0 failed, 23 skipped.

Ensure tests actually exercise the newly generated artifact, not only the original release file.

Verify rc-guard isolation.

If existing test scripts cannot target the generated artifact without modification, report the limitation and propose a minimal solution before proceeding.

## Strict Constraints

Do NOT:

- Deploy to production.
- Modify existing release artifacts.
- Modify production Notion databases.
- Modify production KV data.
- Change KV key formats.
- Change Notion schemas or database identifiers.
- Change authentication or authorization.
- Change notification behavior.
- Change polling intervals.
- Modify Google or Zoom integrations.
- Introduce new dependencies.
- Introduce frameworks.
- Migrate to TypeScript.
- Introduce new databases.
- Introduce Durable Objects.
- Perform frontend rewrites.
- Remove legacy code.
- Commit or push changes without explicit approval.

All testing must be offline or use isolated mocks.

## Acceptance Criteria

- Repository documentation is consistent with verified facts.
- Original MCFITUR-31 release artifact remains unchanged.
- Generated artifact is byte-for-byte identical to the canonical release.
- SHA256 matches the documented baseline.
- Three consecutive builds produce identical output.
- Existing regression tests pass.
- No new skipped tests or weakened assertions.
- No production resources are modified.
- No dependencies are introduced.
- Manual deployment compatibility is preserved.

## Final Report

Follow the reporting format defined in CLAUDE.md.

Additionally include:

1. Executive summary.
2. Files created and modified.
3. Before and after directory structure.
4. Commands executed.
5. Original and generated artifact checksums.
6. Byte comparison results.
7. Regression test results.
8. Remaining risks and blockers.
9. Rollback instructions.
10. Recommended next task: MCFITUR-33 — Notification Fan-out Measurement.

Do not implement MCFITUR-33.

Stop and wait for review and approval before changing the authoritative source layout or proceeding to another phase.

## Execution Instruction

Begin with a read-only preflight inspection.

Present the implementation plan and any repository discrepancies.

Wait for approval before starting Stage A.
