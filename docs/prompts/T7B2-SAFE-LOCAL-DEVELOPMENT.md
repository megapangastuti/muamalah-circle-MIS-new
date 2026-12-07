# T7B.2 — Phase 1 Implementation Approval

I have reviewed your complete T7B.2 preflight report.

The proposed architecture is approved with the following decisions and additional safety requirements.

## 1. Owner decisions

D1 — Launcher:
APPROVED: Option A2, using the existing Miniflare installation and workerd runtime.

Do not implement Option A1 in parallel.

D2 — Version control:
APPROVED.

Local development tooling must be reproducible and available to other contributors through Git.

Prefer a narrowly scoped allowlist for approved local-dev source files, package.json, package-lock.json, and documentation.

Keep the following excluded:

- node_modules/
- .build/
- .state/
- Runtime caches.
- Wrangler account configuration.
- Logs.
- Temporary files.
- Environment files.
- Credentials.
- Tokens.
- Private account information.

Inspect the existing package.json and lockfile for suitability before proposing them for version control.

Do not expose private values in your report.

D3 — Compatibility configuration:
Prefer the actual production compatibility_date and compatibility flags if the owner supplies them.

If unavailable, propose a fixed local compatibility date and document the difference.

Do not access the Cloudflare account or production configuration automatically.

Do not silently enable nodejs_compat or other compatibility flags.

D4 — Browser CSP:
APPROVED: enforced CSP, not report-only.

Document expected differences caused by blocked external resources.

D5 — Verification:
APPROVED: keep local-dev smoke testing separate from verify-all.

Do not modify the existing unified verification counts or CI workflow.

D6 — Branch:
APPROVED.

Continue on:
chore/t7b2-local-development

D7 — Prompt:
The owner will populate docs/prompts/T7B2-SAFE-LOCAL-DEVELOPMENT.md manually.

Verify that the file is no longer empty before proceeding.

Preserve its content.

D8 — LAN access:
NOT APPROVED.

Loopback access only.

Do not expose the server through 0.0.0.0, LAN, tunnels, or public endpoints.

## 2. Approved implementation scope

Implement Phase 1 only.

Approved files:

- .gitignore
- alat-uji/local-dev/package.json
- alat-uji/local-dev/prepare.mjs
- alat-uji/local-dev/dev.mjs
- alat-uji/local-dev/entry.mjs
- alat-uji/local-dev/mocks.mjs, only if required for the isolation proof
- alat-uji/local-dev/smoke.mjs

The existing package-lock.json may be reviewed and proposed for tracking, but must not be regenerated without approval.

The existing owner-created T7B.2 prompt may be included in the final proposed file scope.

If another source file is necessary, explain why and request approval before creating it.

Do not implement the full application mock environment yet.

## 3. Runtime availability

Verify that the existing installed Miniflare, workerd, and required binaries can start successfully.

Use existing dependencies only.

Do not install, update, download, or replace packages.

Do not execute unapproved postinstall scripts.

Do not log in to Cloudflare.

If the installed runtime cannot start, stop and report the blocker.

## 4. Artifact preparation

Implement prepare.mjs using existing source-policy helpers.

Requirements:

- Require active source-of-truth policy.
- Validate current artifact provenance.
- Validate artifact freshness.
- Validate SHA256 and byte size.
- Reject missing or malformed provenance.
- Reject stale source identity.
- Reject substituted artifacts.
- Copy the artifact byte-identically into the isolated .build directory.
- Verify the copied artifact.
- Produce a preparation record.
- Preserve authoritative source, dist, and historical artifacts.

Validate negative cases using temporary fixtures.

Do not corrupt the actual generated artifact during testing.

Ensure failed preparation cannot leave an old prepared artifact eligible for startup.

Do not use historical artifacts as the active development source.

## 5. Runtime network safety

Use Miniflare outboundService as the proposed runtime-level network boundary.

The outbound handler must:

- Deny unknown destinations by default.
- Have no real network fallback.
- Reject unsupported protocols.
- Reject unapproved ports.
- Reject unapproved IP literals.
- Reject malformed URLs.
- Handle redirects safely.
- Use exact destination matching, not substring matching.
- Record sanitized rejection diagnostics.

Do not log credentials, Authorization headers, cookies, tokens, request bodies, or sensitive query parameters.

Do not forward requests to real Notion, Google, Zoom, Repliz, Gmail, or other production services.

Dummy credentials alone are not an isolation mechanism.

Do not enable application traffic before isolation is verified.

## 6. Isolation proof

First start a minimal synthetic probe Worker, not the full application.

Test:

1. Allowed synthetic mock request.
2. Unknown destination rejection.
3. IP-literal rejection.
4. Unsupported protocol rejection.
5. Unapproved port rejection.
6. Hostname lookalike rejection.
7. Redirect to a denied destination.
8. Missing outbound handler rejection.
9. Mock handler failure without network fallback.
10. Loopback-only server binding.
11. No remote bindings.
12. No production cron.
13. No production credentials or KV identifiers.
14. TCP socket behavior.
15. Miniflare startup metadata, update checks, and other tooling-originated traffic.

Use synthetic destinations and controlled local canary endpoints.

Do not intentionally send live requests to production services as an isolation test.

Run probes only under an authorized network-isolated or egress-restricted environment where necessary.

If a network path cannot be tested safely, mark it NOT VERIFIED.

Do not treat an unverified network path as PASS.

Do not claim zero external network traffic based solely on outboundService logs. Distinguish handler observations from independent network isolation evidence.

If TCP sockets, runtime metadata requests, or another relevant path can bypass the guard, stop and propose a mitigation.

Do not automatically modify operating-system firewall rules or security settings.

## 7. Startup safety

The local launcher must fail closed.

Before exposing application routes, require:

- Valid artifact preparation.
- Verified artifact identity.
- Valid runtime configuration.
- Installed outbound guard.
- Successful mandatory isolation preflight.
- Loopback-only binding.
- No remote bindings.
- No production configuration.

For Phase 1, expose only minimal synthetic probe routes.

Do not enable the full application, local login, or seed data yet.

## 8. Browser isolation planning

Preserve enforced CSP as the intended browser policy.

Document limitations involving:

- Top-level external navigation.
- Web Push.
- Service workers.
- Browser-side requests.
- External scripts and styles.
- Redirects.
- Browser extensions and browser-originated traffic.

Do not claim complete browser isolation.

The full browser environment will be implemented and tested during Phase 2.

Do not repeat the previously blocked asset decoding operation through another tool.

Do not bypass the privacy plugin.

If the incomplete HTML/CSS host inventory prevents a safe implementation, report the blocker and propose an authorized review procedure.

## 9. Version-control safety

Implement narrowly scoped Git ignore rules.

Verify that approved local-dev source files can be tracked while runtime artifacts, credentials, logs, and private configuration remain ignored.

Do not stage files.

Do not commit or push.

Do not change branch protection.

Do not modify historical regression suites.

## 10. Strict restrictions

Do not:

- Modify src/legacy/.
- Modify dist/worker.js.
- Modify historical artifacts.
- Modify existing regression fixtures.
- Modify production business logic.
- Modify production authentication.
- Modify Notion or KV schemas.
- Modify existing resource baselines.
- Modify divergence registries.
- Introduce dependencies.
- Install packages.
- Start the full application.
- Access production services.
- Create production release snapshots.
- Deploy.
- Start MCFITUR-35A or other application tickets.
- Perform Git state-changing operations.
- Bypass privacy or security restrictions.

## 11. Phase 1 acceptance criteria

Phase 1 is successful only when:

- Existing Miniflare/workerd runtime starts.
- Artifact preparation succeeds.
- All mandatory artifact negative tests pass.
- Prepared artifact remains byte-identical.
- Network guard rejects unknown destinations.
- Mock failures cannot trigger real network fallback.
- Redirect behavior is verified.
- Loopback-only binding is verified.
- Relevant TCP and tooling network paths are safely addressed.
- No production credentials or bindings are used.
- Git tracking rules are safe.
- Application source and historical artifacts remain unchanged.

Do not mark Phase 1 complete if mandatory isolation requirements remain unresolved.

## 12. Required final report

Provide the report in simple Indonesian.

Include:

1. Implementation summary.
2. Runtime startup results.
3. Exact Miniflare and workerd versions.
4. Compatibility configuration.
5. Artifact preparation results.
6. Artifact negative-test results.
7. Artifact SHA256 and byte size.
8. Network guard architecture.
9. Isolation test results, individually.
10. Independent network isolation evidence and its limitations.
11. TCP socket findings.
12. Runtime metadata and tooling network findings.
13. Loopback binding evidence.
14. Git ignore and tracking validation.
15. Exact changed files.
16. Confirmation that application source remains unchanged.
17. Privacy or security blockers.
18. Remaining risks.
19. Recommended Phase 2 implementation plan.
20. Owner acceptance checklist.

Distinguish PASS, FAIL, and NOT VERIFIED.

Do not claim browser smoke testing has passed.

Stop after Phase 1.

Wait for explicit Phase 2 approval.

Proceed with the approved Phase 1 implementation now.
