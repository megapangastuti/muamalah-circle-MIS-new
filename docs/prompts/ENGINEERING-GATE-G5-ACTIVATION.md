# Engineering Gate G5 — Source-of-Truth Activation

## Role

Act as a senior software architect, full-stack engineer, and technical maintainer.

Your objective is to safely activate the source-driven development workflow prepared during Engineering Gate G1–G4.

This is a narrowly scoped engineering policy activation, not an application refactoring or feature implementation task.

The repository is maintained collaboratively by a developer and a non-technical project owner using Claude. The resulting workflow must be understandable, maintainable, and safe for both contributors.

## 1. Mandatory reading

Before performing any work, read:

- CLAUDE.md
- README.md
- docs/PROGRESS.md
- docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md
- docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md
- docs/RELEASE_CHECKLIST.md
- docs/prompts/ENGINEERING-GATE-SOURCE-OF-TRUTH.md
- scripts/source-policy.mjs
- scripts/build.mjs
- scripts/verify-all.mjs
- scripts/verify-artifact.mjs
- scripts/release.mjs
- scripts/tests/transition.test.mjs
- .github/workflows/regression.yml

Inspect additional existing verification files only when necessary.

## 2. Fixed technology decisions

Preserve:

- Cloudflare Workers as the backend runtime.
- Notion as the primary database.
- Existing Cloudflare KV.
- Vanilla HTML, CSS, and JavaScript.
- Google OAuth, Google Drive, Google Calendar, Gmail, and Zoom integrations.
- Existing deployment infrastructure.
- Existing application functionality.

Do not introduce additional databases, frameworks, dependencies, paid services, or infrastructure.

## 3. Current project status

Completed:

- MCFITUR-31: production stabilization.
- MCFITUR-32: reproducible identity build.
- MCFITUR-33: quota measurement.
- MCFITUR-34: generated-artifact regression and CI.
- Engineering Gate G1–G4: source-of-truth transition preparation.
- A9 cross-platform historical gzip adapter correction.

Known Engineering Gate commits:

- 8c1b03f: G1–G4 preparation.
- 027ea48: A9 cross-platform correction.

The owner reports that both commits have been integrated into development and main.

Verify this claim before proceeding.

Expected current branch:

refactor/source-of-truth-activation

Current source-of-truth policy:

- Historical MCFITUR-31 artifact remains authoritative.
- src/legacy/ is prepared but not yet authoritative.
- P1 enforces canonical identity before activation.
- Release utility refuses release creation before G5.

G5 has not yet been activated.

## 4. Phase 0 — Read-only preflight

Verify:

1. Current branch and HEAD.
2. Working tree and staging status.
3. Integration of G1–G4 and A9 correction into development and main.
4. Remote branch alignment.
5. Current source ownership policy.
6. Existing release utility activation restriction.
7. Hosted CI evidence for the latest integrated Engineering Gate revision.
8. Current CLAUDE.md rules and proposed changes in Appendix A of the Engineering Gate document.
9. Existing transition-test assumptions that depend on pre-activation policy.
10. Current local browser-development readiness.

Hosted CI acceptance before G5:

- Unified verification: 14/14 PASS.
- A9: 44/44 PASS.
- Historical regression: 666 passed, 0 failed, 23 existing skips.
- Dist compatibility: 567 passed, 0 failed, 20 existing skips.
- Active equivalents: 8/8.
- No unexpected application network access.

If hosted CI evidence cannot be obtained, mark it NOT VERIFIED and request the minimum owner-supplied evidence.

Do not change repository visibility, request access tokens, or install GitHub CLI.

Do not assume that merge completion proves CI success.

### Canonical identity

The immutable historical MCFITUR-31 baseline must remain:

SHA256:

6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0

Size:

1362976 bytes.

Historical artifacts and source fragments must remain unchanged during G5.

## 5. Phase 1 — Activation impact assessment

Prepare the smallest safe activation plan.

Identify:

- The exact policy field that enables G5.
- Every verification step affected by activation.
- How P1 becomes inapplicable after activation.
- How mandatory historical and active verification remain enforced.
- How the release utility determines required successful verification evidence.
- Every existing test that assumes G5 is inactive.
- Every documentation section requiring an update.
- Exact proposed CLAUDE.md changes.
- Exact proposed changed files.

Pay particular attention to:

- Hardcoded 14-step verification expectations.
- Release utility acceptance rules.
- Transition test T4.12 and any other pre-activation assumptions.
- Verification evidence completeness.
- Source ownership enforcement.
- Artifact provenance and freshness.
- Historical gzip adapter isolation.
- Declared divergence approval safeguards.
- HC23 partial active-equivalence limitation.

Do not assume that simply setting SOURCE_OF_TRUTH.active to true is sufficient.

## 6. Proposed G5 activation requirements

The proposed implementation must:

- Make src/legacy/ the authoritative development source.
- Preserve historical MCFITUR-31 as an immutable baseline.
- Keep Track H mandatory.
- Keep Track A mandatory.
- Remove the pre-activation canonical identity requirement from active development only.
- Preserve historical canonical identity requirements.
- Enable release utility eligibility only after all applicable mandatory verification succeeds.
- Preserve artifact provenance and source-state validation.
- Preserve rejection of stale, incomplete, failed, or substituted verification evidence.
- Preserve rejection of unsafe release IDs and snapshot overwrites.
- Preserve declared divergence safeguards.
- Preserve all existing regression coverage.

P1 must be explicitly classified as inapplicable under the activated policy, not silently skipped or counted as a passed assertion.

Determine the correct post-activation mandatory step count from the actual implementation.

Do not reduce the expected count merely to make verification pass.

## 7. CLAUDE.md collaboration policy

Prepare a complete proposed update to CLAUDE.md.

Preserve all existing valid business rules, technology constraints, security rules, and project-specific instructions.

Reconcile outdated source ownership and release instructions with the activated workflow.

The updated policy must clearly instruct future Claude sessions to:

### Source ownership

- Edit authoritative source files only.
- Never edit dist/worker.js directly.
- Never edit immutable historical release artifacts.
- Never overwrite existing release snapshots.
- Never regenerate historical fragments over active development source.
- Use the approved build command.
- Use the approved verification command.

### Development workflow

For every new feature, bug fix, optimization, or refactoring request:

1. Read the current project instructions.
2. Inspect Git status and the current branch.
3. Understand the existing implementation.
4. Identify affected modules.
5. Assess functional and security risks.
6. Assess Worker Requests, KV Reads, KV Writes, and Notion API impact.
7. Prepare a scoped implementation plan.
8. Obtain owner approval where required.
9. Implement the smallest appropriate change.
10. Build the generated artifact.
11. Run mandatory verification.
12. Report changed files, test results, limitations, and deployment impact.
13. Wait for approval before Git operations or deployment.

### Git collaboration

- Never commit directly to main or development.
- Use a dedicated branch for each approved ticket.
- Preserve the existing mandatory Git collaboration workflow.
- Keep an existing pull request open while correcting CI failures.
- Push corrections to the same feature branch.
- Never merge with failing mandatory verification.
- Never force-push or rewrite shared history without explicit authorization.
- Never automatically merge or deploy.

### AI safety and regression prevention

- Never weaken tests to make a feature pass.
- Never automatically update resource baselines.
- Never silently approve historical divergences.
- Never remove historical assertions.
- Never treat known-issue reproduction as correctness.
- Never bypass security or privacy restrictions.
- Never expose credentials or personal data.
- Explain implementation risks and owner decisions in simple Indonesian when assisting a non-technical contributor.

### Business approval boundaries

Preserve:

- MCFITUR-35B: DEFERRED — PENDING OWNER APPROVAL.
- MCFITUR-37: business-rule changes require separate owner approval.
- Database schema changes require separate approval.
- Notification delivery policy changes require separate approval.
- Permission and access-control policy changes require separate approval.
- Production deployment requires separate approval.

Do not turn CLAUDE.md into an unnecessarily large generic engineering handbook.

Reuse existing project-specific documentation and avoid duplicated rules.

## 8. Local development readiness assessment

The technical maintainer has not yet performed a real local browser smoke test after Engineering Gate integration.

Inspect the existing local-development tooling and documentation.

Determine:

- Whether a local Worker runtime is already available.
- Whether existing Wrangler configuration is usable.
- Whether the generated application can be served locally.
- Which bindings, credentials, or integrations are required.
- Which features can be tested using mocks.
- Which features require an isolated integration environment.
- Whether any local configuration could accidentally access production Notion, KV, Google, or Zoom resources.

Provide the safest minimal local browser-testing procedure.

Do not:

- Install Wrangler or other dependencies without approval.
- Create a new local development framework.
- Connect local testing to production resources.
- Request production credentials.
- Execute real Notion writes.
- Execute real Google or Zoom mutations.
- Claim browser testing succeeded when only automated mock tests were executed.

If local browser testing cannot be performed with existing tooling, report the blocker and propose a separate minimal setup task.

Do not expand G5 into a complete local-development infrastructure project.

## 9. Proposed verification requirements

After explicit implementation approval, the activation must demonstrate:

1. Unchanged application source still builds to the canonical artifact.
2. Historical Track H remains fully operational.
3. Active Track A remains fully operational.
4. A harmless active-source change in an isolated fixture can pass the activated development policy.
5. Functional regressions remain rejected.
6. Authorization regressions remain rejected.
7. Resource regressions remain rejected.
8. Historical artifacts remain immutable.
9. Unapproved and stale divergences remain rejected.
10. Release eligibility requires complete successful post-activation verification evidence.
11. Missing mandatory verification cannot be accepted.
12. Artifact substitution and stale provenance remain rejected.
13. Release snapshot overwrite remains rejected.
14. The historical gzip adapter remains isolated from active builds.
15. Existing negative-path and transition coverage is preserved.
16. Verification failures propagate non-zero exit codes.

Preserve existing regression counts and explicitly account for any policy-dependent test changes.

Test release creation using isolated temporary fixtures only.

Do not create an actual production release snapshot.

Do not deploy.

## 10. Strict scope boundaries

During G5, do not:

- Modify application source fragments.
- Change application behavior.
- Refactor Worker modules.
- Modify historical release artifacts.
- Modify historical regression suites.
- Change canonical historical hashes.
- Change Notion database schemas or identifiers.
- Change KV structures.
- Change notification behavior.
- Change resource baselines.
- Remove or weaken verification.
- Introduce additional dependencies.
- Modify production infrastructure.
- Configure GitHub branch protection automatically.
- Start MCFITUR-35A.
- Implement MCFITUR-35B.
- Implement MCFITUR-37 business-rule changes.
- Stage, commit, push, merge, or deploy.
- Bypass privacy or security restrictions.

## 11. Required preflight report

Provide:

1. Git and integration status.
2. Hosted CI evidence.
3. Current source ownership policy.
4. Activation impact assessment.
5. Post-activation mandatory verification model.
6. Release utility compatibility assessment.
7. Policy-dependent transition tests.
8. Exact proposed CLAUDE.md changes.
9. Local browser-development readiness.
10. Exact proposed changed files.
11. Minimal implementation plan.
12. Required verification.
13. Risks and limitations.
14. Rollback plan.
15. Explicit owner decisions required.

Execute Phase 0 and Phase 1 only.

Do not activate G5 yet.

Do not modify files.

Stop after the preflight report and wait for explicit implementation approval.
