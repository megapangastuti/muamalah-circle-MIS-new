# MCFITUR-39A — Byte-Identical Modularization

Approval reference:

MCFITUR-39A-OWNER-APPROVAL

The objective is to begin incremental modularization of the legacy Worker without changing application behavior.

The project handover is targeted for December 10, 2026.

## 1. Repository Preparation

Read:

- AGENTS.md
- CLAUDE.md
- docs/PROGRESS.md
- docs/MCFITUR-38-CONCURRENCY-ANALYSIS.md
- Existing build and manifest documentation.

I authorize:

- git fetch origin.
- Read-only repository inspection.
- Fast-forward synchronization of development.
- Creating a new feature branch from the latest development.

Branch:

refactor/mcfitur-39a-project-fragment-extraction

Verify MCFITUR-38 integration and repository status.

Preserve unrelated working-tree changes.

Expected baseline artifact:

SHA256:
2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e

Size:
1373610 bytes

If the baseline does not match, stop and report.

## 2. Extraction Analysis

Inspect the mcPjU extraction candidate identified in MCFITUR-38.

Report:

- Existing source location.
- Exact extraction boundaries.
- Function responsibility.
- Direct dependencies.
- Global state dependencies.
- Callers.
- Execution-order constraints.
- Build manifest implications.
- Test and tooling implications.

Confirm that the extraction can preserve the exact generated artifact bytes.

Do not infer responsibility from the minified function name alone.

If mcPjU cannot be safely extracted, stop and propose an alternative without implementing it.

## 3. Approved Implementation

Perform only one narrowly scoped extraction of mcPjU into a separate source fragment.

Preserve:

- Original source bytes.
- Whitespace and line endings.
- Declaration order.
- Execution order.
- Function names.
- Global scope.
- Business logic.
- Existing runtime behavior.
- External API calls.
- KV access patterns.
- Notion schemas.
- Authentication and permissions.

Use the existing manifest-driven build architecture.

Update the manifest only as necessary to preserve the exact concatenation order.

Do not introduce ES module imports or exports.

Do not rename functions, reformat code, or perform unrelated cleanup.

Do not extract additional functions.

Do not introduce dependencies, new databases, or infrastructure.

If existing tooling requires changes beyond the approved fragment extraction and manifest adjustment, report the blocker and request approval.

## 4. Artifact Identity Gate

The generated artifact must remain byte-for-byte identical to the integrated baseline.

Verify:

- SHA256 matches exactly.
- Byte size matches exactly.
- Direct binary comparison passes.
- At least two independent builds produce identical output.
- Build provenance correctly describes the new source layout.
- JavaScript syntax and Worker exports remain valid.

Expected SHA256:

2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e

Expected size:

1373610 bytes

If artifact identity fails, stop and diagnose.

Do not approve a new artifact hash merely to accommodate the extraction.

Do not modify historical baselines or divergence declarations.

## 5. Mandatory Verification

Run:

node scripts/verify-all.mjs --track all

Required environment:

- Node v24.14.0.
- zlib 1.3.1-e00f703.

Required results:

- 15 PASS.
- 0 FAIL.
- 0 NOT RUN.
- 1 NOT APPLICABLE.
- H3: 666 PASS / 0 FAIL / 23 SKIP.
- Exit code 0.
- No policy or isolation errors.
- Current-run evidence.
- Verification inputs unchanged.
- Artifact byte identity preserved.

Preserve all MCFITUR-35A, MCFITUR-36, MCFITUR-37A, and MCFITUR-37 protections.

Do not weaken any test or verification policy.

## 6. Documentation

Create:

docs/MCFITUR-39A-PROJECT-FRAGMENT-EXTRACTION.md

Append progress to:

docs/PROGRESS.md

Document:

- Before and after source structure.
- Extraction boundaries.
- Function dependencies.
- Build manifest changes.
- Artifact identity evidence.
- Verification results.
- Remaining coupling.
- Recommended future modularization steps.
- Instructions for future developers.

Explicitly distinguish physical source separation from independent ES module architecture.

Leave AGENTS.md untouched.

Do not update external Notion documents.

## 7. Final Report

Report in Indonesian:

1. Extraction scope.
2. Function responsibility.
3. Before and after folder structure.
4. Exact changed-file list.
5. Dependency analysis.
6. Manifest changes.
7. Artifact identity comparison.
8. Full verification run ID and results.
9. Remaining architectural limitations.
10. Git integration readiness.

Timebox this milestone to approximately 90 minutes.

Do not stage, commit, push, merge, release, or deploy.

Do not begin MCFITUR-39B.

Stop after verification and wait for owner approval.
