# MCFITUR-34 — Generated-Artifact Regression Testing and CI

## Role

Act as a senior software engineer specializing in:

- Cloudflare Workers.
- JavaScript and Node.js testing.
- Legacy application modernization.
- Regression testing.
- Continuous integration.
- Data integrity.
- Performance engineering.
- Incremental modular monolith architecture.

Your objective is to establish a reliable engineering safety net before application source refactoring begins.

## 1. Project context

This application is a community Management Information System.

Existing technology decisions:

- Vanilla HTML, CSS, and JavaScript frontend.
- Cloudflare Workers backend.
- Notion as the primary database.
- Existing Cloudflare KV for caching, sessions, configuration, and legacy application data.
- Google OAuth, Google Drive, Google Calendar, Gmail, and Zoom integrations.
- Existing manual Worker deployment workflow.

Preserve all existing technology decisions.

Do not introduce a new database, dedicated backend, frontend framework, paid service, or infrastructure migration.

## 2. Completed engineering checkpoints

### MCFITUR-31 — Production Stabilization

Completed.

Existing production behavior must be preserved.

### MCFITUR-32 — Engineering Foundation

Completed and integrated.

Established:

- 36 ordered legacy source fragments.
- Reproducible identity build.
- Source extraction tooling.
- Artifact verification tooling.
- Negative-path tooling tests.
- Direct generated-artifact smoke tests.

Canonical MCFITUR-31 artifact:

- Size: 1,362,976 bytes.
- SHA256: 6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0.

Relevant checkpoints:

- Original baseline: 3e86fa3.
- R0: 4e6cf40.
- F0: d8b5970.

### MCFITUR-33 — Quota Measurement

Completed and integrated into development.

Checkpoint commit:

0862037a949135e46d21b769647fca8325b2c62e

Commit subject:

test(mcfitur-33): measure notification fan-out and resource quota consumption

Established:

- Offline resource measurement harness.
- Deterministic synthetic fixtures.
- Counting KV and external API mocks.
- Workload models.
- Quota failure injection.
- Controlled concurrency scenarios.
- Frontend polling simulation.

Read the complete MCFITUR-33 report before proposing implementation.

Reported findings include:

- An ordinary forum message in a 28-member project consumes 28 KV writes.
- Notification fan-out scales linearly with eligible recipients.
- Daily digest mode increases KV writes.
- Default email delivery may produce excessive email volume.
- Partial notification delivery can occur while HTTP returns 200.
- Failed notification reads can overwrite existing notification history.
- Controlled concurrent mutations reproduce lost updates.
- Forum and Hari H polling continue while browser tabs are hidden.

These findings are characterized risks, not fixed behavior.

Production frequency and actual resource quota limits remain unverified.

## 3. Deferred proposals

### MCFITUR-35B — Notification Aggregation / Coalescing

Status:

DEFERRED — PENDING OWNER APPROVAL.

Do not implement, prepare, or enable notification aggregation.

Do not change notification frequency, recipients, unread counts, badges, history, preferences, email delivery, or push delivery.

Do not introduce feature flags for this proposal.

Preserve the existing proposal and its supporting measurements.

### MCFITUR-37 — Email Notification Business Rules

Status:

PROPOSED — REQUIRES OWNER APPROVAL.

Do not change existing email delivery business rules.

Neither proposal blocks MCFITUR-34.

## 4. Primary objectives

Establish a regression testing architecture that:

1. Tests the generated Worker artifact.
2. Preserves historical regression coverage.
3. Preserves existing variant-specific tests.
4. Detects functional regressions.
5. Detects authorization regressions.
6. Detects resource consumption regressions.
7. Characterizes existing data integrity failures.
8. Characterizes existing concurrency risks.
9. Supports future source changes without requiring permanent equality to the historical artifact hash.
10. Runs reproducibly without production credentials or production network access.
11. Supports automated CI verification.
12. Prepares the application for an explicitly approved source-of-truth transition.

Do not implement the source-of-truth transition in this ticket.

## 5. Phase 0 — Read-only preflight

Execute this phase first.

Read:

- CLAUDE.md
- README.md
- docs/PROGRESS.md
- docs/POST_STABILIZATION_ASSESSMENT.md
- docs/RELEASE_NOTES_MCFITUR31.md
- docs/MCFITUR-33-QUOTA-MEASUREMENT.md
- Existing MCFITUR-32 and MCFITUR-33 engineering prompts.
- Applicable repository collaboration instructions.

Inspect:

- Current branch and HEAD.
- Working-tree status.
- Remote-tracking branch status.
- R0, F0, and MCFITUR-33 integration.
- src/legacy/ and its manifest.
- scripts/build.mjs.
- scripts/extract-artifact.mjs.
- scripts/verify-artifact.mjs.
- scripts/tests/identity-build.test.mjs.
- All existing regression suites in alat-uji/mcfitur31/.
- alat-uji/mcfitur31/test-dist.mjs.
- alat-uji/mcfitur33/fixtures.mjs.
- alat-uji/mcfitur33/measure-quota.mjs.
- alat-uji/mcfitur33/workload-model.mjs.
- Existing package configuration, if any.
- Existing CI workflows, if any.
- Existing Git ignore rules.
- Existing test output directories.

Determine:

- Which tests execute historical artifacts.
- Which tests execute patched historical variants.
- Which tests execute the generated artifact directly.
- Which tests require test-only exports or instrumentation.
- Which tests depend on historical function names or source anchors.
- Which tests depend on historical artifact checksums.
- Which tests rely on mock KV, Cache API, Notion, Google, Zoom, or Web Push.
- Which tests can be reused without duplication.
- Which tests cannot be migrated safely.
- Which existing skip conditions must be preserved.
- Which known failure scenarios require characterization coverage.
- Which commands and Node.js versions are required.
- Which tests can run independently in CI.

Expected branch:

test/mcfitur-34-generated-artifact-regression

Verify MCFITUR-33 integration through commit ancestry or equivalent reviewed content if squash merging was used.

Do not assume remote-tracking references are current without evidence.

Do not access production systems.

Do not modify repository files during Phase 0.

Use isolated temporary directories for any permitted verification that generates output.

Respect all privacy plugin restrictions.

If a command is blocked, report the limitation rather than bypassing it.

### Phase 0 deliverable

Provide:

1. Repository and branch status.
2. Baseline verification.
3. Existing test architecture.
4. Test inventory and coverage matrix.
5. Historical versus generated-artifact test classification.
6. Proposed regression architecture.
7. Proposed test migration strategy.
8. Proposed CI architecture.
9. Proposed file changes.
10. Risks and limitations.
11. Implementation sequence.
12. Acceptance criteria.

Stop after the Phase 0 report.

Wait for explicit approval before implementing subsequent phases.

## 6. Phase 1 — Test inventory and regression architecture

After approval, establish a complete test inventory.

For each existing test suite, document:

- File path.
- Test purpose.
- Artifact under test.
- Required fixtures.
- Required mocks.
- Test-only instrumentation.
- Variant dependencies.
- Expected assertions.
- Existing skips.
- Historical baseline dependencies.
- Generated-artifact compatibility.
- Migration strategy.
- CI suitability.

Preserve the reported historical baseline of 666 passing checks, zero failed checks, and 23 skipped checks, subject to verification against the actual repository.

Do not count historical-only or variant-only tests as generated-artifact coverage.

Distinguish:

A. Historical release regression tests.

B. Historical variant regression tests.

C. Exact generated-artifact tests.

D. Generated-artifact-derived tests with isolated test-only instrumentation.

E. Resource consumption regression tests.

F. Known-issue characterization tests.

G. Frontend static or simulated behavior tests.

H. Tests not yet supported.

Create a coverage matrix showing which categories protect each major application feature.

Avoid duplicating existing assertions unnecessarily.

## 7. Phase 2 — Generated-artifact regression runner

Establish a regression runner that tests the output of:

node scripts/build.mjs

The generated artifact is:

dist/worker.js

Requirements:

- Prefer testing the actual exported Worker handlers.
- Reuse existing mocks and fixtures where safe.
- Preserve historical regression suites.
- Preserve historical variant coverage.
- Avoid introducing application changes solely to make tests easier.
- Do not edit application source fragments.
- Do not modify historical release artifacts.
- Do not silently replace existing assertions with weaker assertions.

If internal functions require test-only exports:

- Derive an isolated temporary copy from the actual generated artifact.
- Clearly identify all instrumentation.
- Verify that the temporary derivative originates from the generated artifact.
- Never write instrumentation into dist/worker.js or src/legacy/.
- Fail if instrumentation anchors are missing, duplicated, or ambiguous.
- Do not describe instrumented tests as exact-artifact tests.

Where appropriate, introduce narrowly scoped test adapters or runner configuration.

Prefer Node.js built-in modules.

Do not install dependencies without explicit approval.

### Historical baseline versus future development

Establish separate verification modes.

#### Historical identity mode

Verify the canonical MCFITUR-31 artifact and historical hash bridge.

This mode must continue to protect historical reproducibility.

#### Generated-artifact development mode

Build and test the current source fragments.

This mode must support future intentional source changes after the source-of-truth transition is approved.

It must not permanently require the current development artifact to equal the historical MCFITUR-31 checksum.

However, do not weaken the current canonical identity gate.

During MCFITUR-34, application source remains unchanged and the canonical hash must still match.

Any future change to the active CI identity policy requires explicit engineering-gate approval.

### Regression coverage

Prioritize existing coverage for:

- Public and static routes.
- Authentication.
- Session handling.
- Authorization.
- Role and permission boundaries.
- Dashboard.
- Projects.
- Project membership.
- Task management.
- Forum.
- Notifications.
- Admin and control center.
- Survey and meeting behavior.
- Scheduled handlers.
- Existing presence-disabled behavior.

Preserve existing coverage limitations.

Do not claim complete Google OAuth, Google Drive, Calendar, Gmail, or Zoom integration coverage unless the relevant behavior is actually tested.

## 8. Phase 3 — Resource consumption and known-issue characterization

Reuse the MCFITUR-33 measurement infrastructure.

Read the ten proposed MCFITUR-34 regression coverage items in Section 13 of the MCFITUR-33 report.

Map each item to a test or a documented coverage limitation.

### Resource consumption regression

Establish deterministic resource assertions for representative scenarios.

Include, where supported:

- Worker handler invocations.
- KV reads.
- KV writes.
- KV deletes.
- KV list operations.
- Cache operations.
- Notion API calls.
- Google API calls.
- Google token requests.
- Zoom API calls.
- Zoom token requests.
- External push requests.
- Notification fan-out.
- Scheduled operations.

Use the actual measured MCFITUR-33 results as the initial reference.

Do not invent baseline counts.

Do not use model-based daily workload estimates as exact per-action regression assertions.

For resource assertions, distinguish:

- Exact deterministic operation counts.
- Maximum acceptable resource budgets.
- Characterization of current inefficient behavior.

Record the rationale for each assertion.

Future approved optimizations should be able to reduce resource consumption without being incorrectly classified as functional regressions.

Do not automatically update resource baselines to hide regressions.

### Notification fan-out coverage

Preserve the existing notification behavior.

Cover:

- Representative membership sizes.
- Sender exclusion.
- Recipient deduplication.
- Ordinary forum messages.
- Mentions and replies.
- Task-related notifications.
- Existing email preference variations.
- Existing daily digest behavior.
- Notification history size limits.

Use measured fixtures and existing assertions where possible.

Do not implement notification aggregation.

### Data integrity characterization

Preserve deterministic coverage for:

- Failed notification reads.
- Notification history overwrite risk.
- Partial notification delivery.
- Primary project mutation failures.
- KV quota exhaustion.
- Existing retry behavior.

Separate:

- Successful primary business operations.
- Notification delivery success.
- Partial side effects.
- Data preservation.
- User-visible responses.

Do not treat HTTP 200 alone as proof of complete business success.

### Concurrency characterization

Preserve the four controlled lost-update scenarios identified by MCFITUR-33.

Use deterministic interleaving and barrier-based tests.

Do not rely solely on Promise.all to reproduce race conditions.

Document:

- Initial state.
- Expected business outcome.
- Observed existing behavior.
- Lost updates.
- Mock consistency limitations.
- Production behavior that remains unverified.

### Known-issue test policy

Known bugs must not be silently treated as acceptable business behavior.

Use an explicit known-issue registry or equivalent documented mechanism.

Each known issue should have:

- Unique identifier.
- Related future ticket.
- Reproduction scenario.
- Expected correct behavior.
- Observed current behavior.
- Current test classification.
- Conditions for removing the known-issue classification.

Separate passing characterization checks from passing correctness checks.

If a test reproduces a known bug, report that bug as reproduced.

Do not describe it as a successful correctness test.

Unexpected new failures must fail CI.

Unexpected changes to known-issue behavior must be reported and reviewed rather than automatically accepted.

When a future ticket fixes a known issue, update the associated correctness assertion through an explicitly reviewed change.

Do not fix known application bugs in MCFITUR-34.

## 9. Phase 4 — Unified test commands and CI

Establish a simple, reproducible verification workflow.

Prefer the existing Node.js built-in tooling.

Evaluate whether a small root package.json is beneficial for unified commands.

If proposed, it must not introduce runtime dependencies or modify the deployment architecture.

Do not create unnecessary tooling.

### Required verification categories

Provide documented commands for:

- Build.
- Historical identity verification.
- Tooling negative-path tests.
- Direct generated-artifact smoke tests.
- Historical regression tests.
- Generated-artifact regression tests.
- Resource regression tests.
- Known-issue characterization tests.
- Full local verification.

Provide a unified command that returns a nonzero exit code when a mandatory verification fails.

Do not allow individual test failures to be swallowed.

### GitHub Actions

Propose a minimal CI workflow that:

- Runs on relevant pull requests.
- Runs on approved target branch events where appropriate.
- Uses a documented supported Node.js version.
- Builds the generated artifact from source fragments.
- Runs required verification categories.
- Reports failures clearly.
- Requires no production credentials.
- Requires no Cloudflare API token.
- Requires no Notion credentials.
- Requires no Google or Zoom credentials.
- Uses synthetic fixtures only.
- Does not deploy.
- Does not publish sensitive test output.
- Does not commit generated artifacts.
- Uses minimal GitHub token permissions.
- Uses trusted, appropriately pinned GitHub Actions.
- Avoids executing untrusted pull request code with privileged credentials.
- Uses bounded timeouts.
- Avoids unnecessary duplicate CI runs.

Do not introduce a paid CI dependency.

Verify repository plan and runner limitations where relevant, or document them as unverified.

Do not configure GitHub branch protection or required status checks without separate owner approval.

Creating a workflow file is not proof that GitHub-hosted CI has successfully executed.

Distinguish local workflow verification from an actual GitHub Actions run.

### Network isolation

Application-level external network calls must be mocked.

Unexpected application network access must be detected and fail verification.

Do not access production APIs.

Distinguish GitHub Actions infrastructure activity, such as repository checkout and Node.js setup, from application network access.

## 10. Phase 5 — Final verification

Verify:

- Canonical artifact size and SHA256.
- Historical hash bridge.
- Historical artifact preservation.
- Source fragment preservation.
- Existing regression coverage preservation.
- Generated-artifact regression coverage.
- Historical variant coverage.
- Resource regression assertions.
- Known-issue characterization.
- Authorization coverage.
- Deterministic test execution.
- Test isolation.
- Failure exit codes.
- Generated output exclusion.
- No unexpected application network access.
- No sensitive data or machine-specific paths.
- No production configuration changes.
- No application behavior changes.
- Deferred proposal preservation.

Run a clean-environment verification where feasible.

Verify that the build and tests do not depend on:

- An existing dist/ directory.
- Previous generated test outputs.
- Machine-specific absolute paths.
- Production credentials.
- Untracked local files.
- Undocumented manual setup.

If clean-environment verification cannot be performed, report the limitation.

### Negative-path verification

Demonstrate that the new verification architecture can detect failures.

Use isolated temporary copies or synthetic test cases to verify:

- A failing assertion produces a nonzero exit code.
- A missing required artifact is detected.
- A broken test instrumentation anchor is detected, where applicable.
- An unexpected external network request is detected.
- An unexpected resource budget increase is detected.
- An unexpected change in known-issue behavior is reported.
- Missing required fixtures are detected.

Do not intentionally modify the real application source to demonstrate failure detection.

Restore or remove temporary verification outputs.

## 11. Proposed file organization

Evaluate the following structure during preflight.

alat-uji/
mcfitur31/
Existing historical and smoke tests
mcfitur33/
Existing measurement infrastructure
mcfitur34/
Generated-artifact regression runner
Test adapters
Resource regression assertions
Known-issue characterization
README.md

scripts/
Existing build and verification tooling
Optional unified verification runner

.github/
workflows/
Proposed CI workflow

docs/
MCFITUR-34-GENERATED-ARTIFACT-REGRESSION.md

This structure is a proposal, not a mandatory file list.

Prefer the smallest maintainable implementation.

Reuse existing infrastructure instead of creating duplicate test frameworks.

Any changes to existing test files must be explicitly proposed, justified, and approved.

## 12. Engineering gate readiness

Prepare a separate readiness assessment for the future source-of-truth transition.

Evaluate whether:

- Source fragments can become the development source.
- Generated artifacts can become the future deployment artifact.
- Regression tests protect generated artifacts.
- Historical release artifacts remain immutable.
- Historical rollback artifacts remain available.
- Intentional source changes can be tested without historical hash equality.
- CI detects functional and resource regressions.
- Deployment documentation can be updated safely.
- Known risks and coverage limitations are documented.

Do not perform the transition.

Do not declare dist/worker.js to be the authoritative production deployment artifact.

The transition requires separate explicit owner approval.

## 13. Repository collaboration

Use the existing feature branch:

test/mcfitur-34-generated-artifact-regression

Preserve unrelated untracked files.

In particular, if the following file remains untracked:

docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md

Do not modify, delete, move, stage, or commit it without explicit authorization.

Follow confirmed repository collaboration rules.

Use Conventional Commits for proposed checkpoint messages.

Do not stage, commit, push, merge, or deploy without explicit approval.

## 14. Final deliverables

Provide:

1. Executive summary.
2. Existing and new test architecture.
3. Complete regression coverage matrix.
4. Historical test results.
5. Generated-artifact test results.
6. Exact-artifact versus instrumented test classification.
7. Resource regression results.
8. Known-issue registry and characterization results.
9. CI workflow description.
10. Unified verification commands.
11. Clean-environment verification results.
12. Negative-path verification results.
13. Exact file changes.
14. Remaining coverage limitations.
15. Engineering-gate readiness assessment.
16. Proposed checkpoint commit message.
17. Final acceptance checklist.

Use accurate statuses:

- PASS.
- FAIL.
- KNOWN ISSUE REPRODUCED.
- SKIPPED.
- NOT RUN.
- NOT VERIFIED.
- NOT SUPPORTED.

Do not report a known correctness failure as PASS merely because its characterization test executed successfully.

## 15. Strict constraints

Do not:

- Modify application logic.
- Modify source fragments.
- Modify historical release artifacts.
- Weaken or remove existing regression assertions.
- Silently reduce historical test coverage.
- Change existing user workflows.
- Change notification behavior.
- Implement notification aggregation.
- Implement notification data integrity fixes.
- Implement concurrency fixes.
- Implement polling optimizations.
- Implement email business-rule changes.
- Change Notion schemas.
- Change KV data structures.
- Introduce new databases.
- Introduce paid services.
- Introduce unnecessary dependencies.
- Access production systems.
- Perform production load testing.
- Bypass privacy or security restrictions.
- Switch the source of truth.
- Change deployment configuration.
- Configure branch protection.
- Stage, commit, push, merge, or deploy.
- Start MCFITUR-35A or any subsequent implementation ticket.

## Execution instruction

Begin with Phase 0 only.

Perform a read-only preflight assessment.

Provide the proposed implementation plan, coverage matrix, file changes, risks, and acceptance criteria.

Stop and wait for explicit approval before implementing Phase 1 or any subsequent phase.
