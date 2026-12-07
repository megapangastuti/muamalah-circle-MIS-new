# Engineering Gate — Source-of-Truth Transition

## Role

Act as a senior software architect and full-stack engineer specializing in:

- Cloudflare Workers.
- JavaScript modular architecture.
- Legacy application modernization.
- Reproducible build systems.
- Regression testing.
- CI/CD engineering.
- Performance optimization.
- Data integrity.
- Incremental refactoring.

## Project context

This project is a community Management Information System using:

- Vanilla HTML, CSS, and JavaScript.
- Cloudflare Workers as the backend runtime.
- Notion as the primary database.
- Existing Cloudflare KV.
- Google OAuth, Google Drive, Google Calendar, Gmail, and Zoom integrations.
- Manual Cloudflare Worker deployment.

Preserve the existing technology stack and business functionality.

## Completed engineering milestones

### MCFITUR-31

Production stabilization.

The historical MCFITUR-31 Worker artifact remains the current authoritative release reference.

### MCFITUR-32

Reproducible identity build.

Established:

- 36 ordered legacy source fragments.
- Source manifest.
- Deterministic build tooling.
- Artifact verification.
- Historical hash bridge.
- Identity negative-path tests.

Canonical baseline:

- Size: 1,362,976 bytes.
- SHA256: 6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0.

### MCFITUR-33

Offline quota and resource measurement.

Identified:

- Notification fan-out amplification.
- Notification history overwrite risk.
- Silent partial notification delivery.
- Digest write failures.
- Concurrent project and notification lost updates.
- Hidden-tab polling.
- Email request amplification.

These findings remain unresolved application issues.

### MCFITUR-34

Generated-artifact regression and CI infrastructure.

Established:

- Unified verification runner.
- Historical regression mode.
- Dist compatibility mode.
- Exact generated-artifact regression.
- Resource regression assertions.
- Known-issue characterization.
- Negative-path verification.
- GitHub Actions.
- Historical gzip compatibility adapter.

The gzip adapter is test infrastructure only.

Do not assume hosted CI passed merely because local verification passed.

Verify the actual integrated repository and hosted CI evidence.

## Primary objective

Prepare a safe transition from the historical Worker artifact as the authoritative development source to a source-driven development workflow.

Target workflow:

src/ → build → dist/worker.js → regression verification → reviewed release candidate.

The transition must allow intentional application improvements without requiring every future generated artifact to retain the MCFITUR-31 canonical hash.

At the same time, preserve historical reproducibility, rollback capability, regression coverage, and data integrity.

## Phase 0 — Read-only preflight

Perform this phase first.

Do not modify files during Phase 0.

Read and inspect:

- CLAUDE.md.
- README.md.
- docs/PROGRESS.md.
- docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md.
- MCFITUR-32 engineering foundation documentation.
- MCFITUR-33 quota measurement report.
- MCFITUR-34 generated-artifact regression documentation.
- Existing engineering prompts.
- src/legacy/manifest.json.
- scripts/build.mjs.
- scripts/extract-artifact.mjs.
- scripts/verify-artifact.mjs.
- scripts/verify-all.mjs.
- scripts/tests/identity-build.test.mjs.
- alat-uji/mcfitur34/.
- .github/workflows/regression.yml.
- Historical Worker release artifacts.

### Repository verification

Confirm:

1. Current branch and HEAD.
2. Working tree status.
3. Integration of MCFITUR-32, MCFITUR-33, and MCFITUR-34.
4. Presence of the gzip compatibility correction.
5. Actual remote integration status, using authorized evidence.
6. Latest relevant hosted CI result.
7. Existing owner changes and repository collaboration rules.
8. Canonical artifact identity.
9. Current source-of-truth declarations.
10. Current deployment and rollback procedures.

If hosted CI evidence is unavailable, report NOT VERIFIED and request the owner to provide it.

Do not proceed with the transition until mandatory integration and CI requirements are satisfied.

### Verification architecture assessment

Inspect every verification stage and identify:

- Checks tied to the immutable historical baseline.
- Checks that can run against arbitrary generated artifacts.
- Checks that currently require the generated artifact to equal MCFITUR-31.
- Historical-only regression variants.
- Transitional dist-provider limitations.
- Exact-artifact regression limitations.
- Instrumentation anchor dependencies.
- Resource baseline assumptions.
- Known-issue characterization behavior.
- Negative-path assumptions.
- Historical gzip adapter dependencies.

Identify which existing tests would fail when an intentional application change modifies the generated artifact hash.

Distinguish legitimate regression failures from obsolete historical identity requirements.

## Phase 1 — Proposed verification architecture

Design, but do not implement, two clearly separated verification tracks.

### Track A — Historical baseline verification

Preserve:

- Original MCFITUR-31 canonical SHA256.
- Original canonical size.
- Historical Git baseline.
- Historical artifact reconstruction.
- Historical hash bridge.
- Historical variant hashes.
- Historical regression suites.
- Historical gzip compatibility adapter.
- Historical identity negative-path coverage.

Historical verification must remain independent of active development changes.

Do not overwrite historical fixtures with the latest generated artifact.

Do not regenerate historical source fragments into the active source directory.

### Track B — Active development verification

Verify the latest generated artifact.

Requirements:

- Deterministic build from the current source.
- Artifact syntax validation.
- Artifact provenance.
- Artifact freshness.
- Exact generated-artifact smoke tests.
- Functional regression.
- Authorization regression.
- Resource regression.
- Relevant dist compatibility checks.
- Known-issue characterization.
- Negative-path verification.
- Zero unexpected application network access.

The current artifact hash must be recorded and verified consistently throughout the test run.

The development artifact must not be required to match the immutable MCFITUR-31 hash after an approved application change.

A different hash alone is not proof of a regression.

A different hash must never bypass functional, security, resource, or integrity verification.

### Unified CI

Propose how GitHub Actions should execute both tracks.

Preserve mandatory failure propagation.

Do not introduce:

- continue-on-error for mandatory checks.
- Silent test skips.
- Automatic baseline replacement.
- Automatic production deployment.
- Reduced regression coverage.

## Phase 2 — Source ownership proposal

Design the smallest safe transition to make the active source directory authoritative.

Define:

- Authoritative source directory.
- Historical baseline storage.
- Build manifest ownership.
- Generated artifact ownership.
- Historical artifact immutability.
- Source editing rules.
- Generated artifact editing restrictions.
- Build and verification commands.
- Release candidate generation.
- Documentation requirements.

Do not perform a modular architecture rewrite during this gate.

The existing ordered fragments may remain the initial active source representation.

Do not introduce new frameworks or dependencies.

## Phase 3 — Regression evolution policy

Propose a controlled policy for future application changes.

### Functional regression

Preserve existing behavior unless a specific change is explicitly approved.

Do not weaken assertions to make a new implementation pass.

### Known-issue characterization

When an approved ticket fixes a known issue:

- Identify the existing characterization.
- Demonstrate the old failure against the historical baseline.
- Demonstrate the corrected behavior against the new artifact.
- Convert or supplement the characterization with an explicit correctness regression test.
- Preserve historical evidence.
- Update the registry only with documented justification.

Do not automatically treat changed known-issue behavior as PASS.

### Resource regression

Preserve existing resource budgets and exact contracts.

When an approved optimization changes resource consumption:

- Record before and after measurements.
- Identify the affected assertions.
- Explain the expected change.
- Require explicit review of baseline updates.
- Preserve historical measurement evidence.

Do not automatically update resource baselines.

### Historical compatibility

Preserve historical tests and variants.

Identify any tests that require a transitional adapter to verify active development artifacts.

Do not silently substitute historical artifacts for current artifacts.

## Phase 4 — Release and rollback proposal

Design a source-driven manual release procedure.

The proposed procedure must include:

1. Build from approved source.
2. Execute mandatory verification.
3. Record source commit.
4. Record artifact SHA256 and size.
5. Record verification results.
6. Identify the release candidate.
7. Preserve the previous deployed artifact.
8. Obtain explicit deployment approval.
9. Perform manual Cloudflare deployment.
10. Execute production smoke tests.
11. Monitor Worker and KV resource usage.
12. Document rollback instructions.

No actual production deployment is authorized.

The currently deployed Worker remains unchanged.

Do not claim the repository artifact matches production unless independently verified.

## Phase 5 — Transition implementation plan

Propose the smallest set of changes required to implement the engineering gate.

For every proposed file change, explain:

- File path.
- Current responsibility.
- Proposed responsibility.
- Reason for the change.
- Regression risk.
- Verification requirements.
- Rollback strategy.

Prefer reusing existing tooling over creating redundant infrastructure.

Propose how to test that:

- The unchanged active source still produces the canonical artifact.
- Historical verification remains valid after an isolated active-source change.
- Development verification accepts an intentional harmless test-fixture change when appropriate.
- Development verification rejects a genuine behavioral regression.
- Development verification rejects a resource regression.
- Stale or mismatched artifacts are rejected.
- Historical artifacts cannot be accidentally overwritten.
- Generated artifacts cannot silently replace authoritative source.
- Missing mandatory verification causes a non-zero exit.
- The historical gzip adapter remains isolated from application behavior.

Use temporary fixtures for transition experiments.

Do not modify the actual application source to demonstrate these cases.

## Deferred proposals

MCFITUR-35B notification aggregation remains:

DEFERRED — PENDING OWNER APPROVAL.

MCFITUR-37 email notification business-rule changes require separate owner approval.

Neither proposal blocks the engineering gate.

Do not implement or prepare either proposal.

## Fixed technology constraints

- Cloudflare Workers remains the primary backend runtime.
- Notion remains the primary database.
- Existing Cloudflare KV remains available.
- Preserve Google and Zoom integrations.
- Preserve vanilla HTML, CSS, and JavaScript.
- No new database.
- No dedicated VPS migration.
- No microservices migration.
- No full frontend rewrite.
- No new paid services.
- No new dependencies without explicit approval.

## Strict boundaries

Do not:

- Modify application logic.
- Modify historical release artifacts.
- Replace canonical hashes.
- Modify existing historical regression suites.
- Change Notion schemas or database identifiers.
- Change KV data structures.
- Change notification business rules.
- Modify production configuration.
- Access production systems.
- Deploy.
- Bypass privacy or security restrictions.
- Stage, commit, push, or merge.
- Start MCFITUR-35A or subsequent tickets.

The source-of-truth transition itself requires explicit approval after reviewing the proposed architecture.

## Required preflight report

Provide:

1. Executive summary.
2. Repository and integration status.
3. Hosted CI evidence.
4. Current source-of-truth assessment.
5. Current verification architecture.
6. Historical versus active-development dependencies.
7. Identified transition blockers.
8. Proposed two-track verification architecture.
9. Proposed source ownership model.
10. Proposed release and rollback procedure.
11. Exact proposed file changes.
12. Proposed verification commands.
13. Transition acceptance criteria.
14. Regression risks and limitations.
15. Recommended implementation sequence.
16. Final readiness checklist.

Perform read-only investigation and planning only.

Begin with Phase 0.

Do not implement the engineering gate.

Stop after the preflight and architecture proposal, then wait for explicit owner approval.
