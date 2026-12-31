# MIS Muamalah Circle — Claude Engineering Guidelines

Read this file at the beginning of every session before analyzing, modifying, or generating any code.

These instructions apply to every Claude account, Claude CLI session, and AI coding agent working in this repository.

---

## 1. Project Overview

### Project Information

- Project Name: Dashboard Muamalah Circle (MIS V2).
- Project Type: Management Information System.
- Production URL: https://dashboard.muamalahcircle.my.id
- Control Center: `#/kendali`
- Separate PIN-protected Admin Page: `/admin`
- Primary Backend Runtime: Cloudflare Workers.
- Primary Database: Notion.
- Existing Supporting Storage: Cloudflare KV.
- External Integrations: Google OAuth, Google Drive, Google Calendar, Gmail, and Zoom.

### Project Stakeholders

There are two primary stakeholders:

**Project Owner**

- The project owner is not a programmer.
- Requires simple explanations in Bahasa Indonesia.
- Uses Cloudflare Dashboard, Notion, and Google Workspace for daily operations.
- Must not be required to use terminal commands, Git, or other developer tools.

**Developer / Maintainer**

- Responsible for application architecture, maintenance, refactoring, testing, performance optimization, and technical improvements.
- May use Claude CLI, terminal commands, Git, Node.js, Wrangler, and existing development tools.
- Responsible for maintaining compatibility with the project owner's existing workflows.

Do not confuse the project owner's operational limitations with the developer's technical capabilities.

---

## 2. Instruction Priority

When working on this project, follow this order of priority:

1. Data integrity and production safety.
2. Explicitly approved requirements from the developer or project owner.
3. Preservation of existing functionality and business rules.
4. Architecture and refactoring constraints in this file.
5. Approved implementation and refactoring plans.
6. Existing coding conventions.
7. General software engineering best practices.

If instructions conflict, explain the conflict and request clarification before implementing changes.

Do not silently override existing business requirements.

---

## 3. Fixed Technology Decisions

The following technology decisions are mandatory unless explicitly changed by the developer:

- Cloudflare Workers remains the backend runtime. Workers Free is the operating cost target.
- Cloudflare D1 is the selected relational database for staged migration. Start with one database.
- Notion remains the current production source of truth for existing Notion-managed data until an approved cutover for its entity group.
- Existing KV remains available for caching, sessions, configuration, and temporary legacy compatibility. Evaluate persistent KV business data for staged migration to D1.
- Preserve vanilla HTML, CSS, and JavaScript and the Cloudflare Workers Static Assets direction. Preserve existing routes, authentication boundaries, and the current release workflow until a change is approved.
- Google OAuth integration must be preserved.
- Google Drive integration must be preserved.
- Google Calendar integration must be preserved.
- Gmail integration must be preserved.
- Zoom integration must be preserved.

### Prohibited Architectural Changes

Do not:

- Introduce PostgreSQL.
- Introduce MySQL.
- Introduce MongoDB.
- Introduce Supabase.
- Introduce Firebase.
- Introduce Redis or external database services.
- Introduce additional persistent business data storage mechanisms without approval.
- Migrate the application to a dedicated VPS.
- Migrate the application to microservices.
- Perform a complete frontend rewrite.
- Replace the existing authentication system without approval.
- Introduce paid services or upgrade existing service plans without approval.
- Introduce additional Cloudflare infrastructure products without approval.

The target architecture is an incremental modular monolith with explicit frontend, backend, and repository boundaries on Cloudflare Workers. Separate source boundaries first. Consider separate deployments only with demonstrated and approved benefits.

### Staged Cloudflare D1 Policy

- D1 selection authorizes architecture planning. Local implementation, remote database creation or bindings, production data export or backfill, read cutover, write cutover, and legacy cleanup each require approval for their scope.
- Begin with Wrangler local development, synthetic fixtures, versioned SQL migrations, and repository contract tests. Use approved public fields for the first read-only pilot.
- Assign one authoritative writer to each entity group. Reconcile stable IDs, references, counts, and values before cutover. Exercise quota and recovery gates and preserve writes accepted after cutover before rollback.
- D1 transactions cover D1 operations. Coordinate Notion and KV operations with explicit checkpoints and recovery. Store attachment references and metadata, with binaries in the approved existing provider.

Do not introduce unnecessary infrastructure or architectural complexity.

---

## 4. Engineering Objectives

The primary engineering objectives are:

1. Reduce unnecessary Cloudflare Worker invocations.
2. Reduce unnecessary Cloudflare KV reads and writes.
3. Reduce unnecessary Notion API requests.
4. Reduce unnecessary Google Workspace API requests.
5. Reduce unnecessary Zoom API requests.
6. Improve application performance.
7. Improve application reliability.
8. Improve application security.
9. Improve code readability.
10. Improve code maintainability.
11. Improve testability.
12. Incrementally implement a modular monolith architecture.
13. Preserve all existing functionality and project owner workflows.
14. Maintain compatibility with Cloudflare Free Plan limits where reasonably possible.

Prioritize measurable improvements over theoretical architectural improvements.

Avoid premature optimization and overengineering.

---

## 5. Current Operational Priority

The application is expected to onboard approximately 28 volunteers.

The immediate priority is to ensure that existing features remain stable and that increased concurrent usage does not generate unnecessary Worker invocations, KV operations, or external API requests.

Pay particular attention to:

- Login and authentication.
- Volunteer dashboards.
- Project dashboards.
- Project forums.
- Notifications.
- Online presence.
- Meeting schedules.
- Zoom sessions.
- Google Calendar synchronization.
- Google Drive resources.
- Task management.
- Weekly surveys.
- Background polling.
- Automatic refresh mechanisms.
- Scheduled jobs.

Prioritize high-impact, low-risk improvements before performing large architectural changes.

Do not sacrifice application stability for architectural cleanliness.

Do not assume that 28 concurrent users will exceed or remain within service limits without estimating and measuring actual usage.

---

## 6. Existing Functionality Preservation

Never remove, disable, replace, or unintentionally modify existing features.

Preserve:

- Existing user interfaces.
- Existing styling.
- Existing layouts.
- Existing responsive behavior.
- Existing navigation.
- Existing URLs.
- Existing API contracts.
- Existing request and response formats.
- Existing HTTP status codes where they are part of established contracts.
- Existing authentication behavior.
- Existing authorization rules.
- Existing user roles.
- Existing project permissions.
- Existing business rules.
- Existing feature codes.
- Existing integrations.
- Existing project owner workflows.

Internal implementations may be refactored when explicitly approved, provided that externally observable behavior remains compatible.

Do not interpret functionality preservation as a prohibition against improving internal implementation.

Any intentional behavior change requires explicit approval.

---

## 7. Data Integrity Rules

Notion remains authoritative for its existing production data. Change ownership of an entity group only through an explicitly approved staged cutover. Existing KV business data retains its current ownership until its own approved cutover.

### Notion Data

Preserve:

- Existing Notion database schemas.
- Existing Notion database identifiers.
- Existing Notion property names.
- Existing Notion property types.
- Existing select options.
- Existing relations.
- Existing formulas.
- Existing configuration overrides.
- Existing page identifiers.
- Existing permission-related properties.

Do not:

- Rename Notion properties automatically.
- Modify Notion database schemas automatically.
- Delete Notion pages or databases.
- Modify production records for testing.
- Introduce new business data storage mechanisms without approval.
- Perform automatic data migrations.
- Hardcode new database identifiers unnecessarily.

### Cloudflare KV Data

Preserve:

- Existing KV namespaces.
- Existing KV bindings.
- Existing KV key formats.
- Existing KV data structures.
- Existing legacy data.
- Existing session compatibility.
- Existing configuration values.

Evaluate persistent KV business data for D1 per entity group. Use an approved, idempotent backfill with reconciliation and recovery evidence.

Do not delete or overwrite existing KV records without understanding their purpose and obtaining approval when necessary.

New cache keys may be introduced when part of an approved optimization, provided they do not conflict with existing keys or business data.

All data-related changes must be backward compatible unless an explicit migration plan has been approved.

---

## 8. Target Architecture

Incrementally evolve the existing application into a modular monolith.

The application must remain deployable within the existing Cloudflare Workers ecosystem.

The following structure represents a proposed architectural direction, not a mandatory immediate migration:

```text
project-root/
├── src/
│   ├── worker.js
│   ├── config/
│   ├── routes/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── volunteers/
│   │   ├── projects/
│   │   ├── tasks/
│   │   ├── forums/
│   │   ├── notifications/
│   │   ├── meetings/
│   │   ├── finance/
│   │   └── admin/
│   ├── integrations/
│   │   ├── notion/
│   │   ├── google/
│   │   └── zoom/
│   ├── infrastructure/
│   │   ├── cache/
│   │   ├── kv/
│   │   └── http/
│   ├── jobs/
│   └── shared/
│       ├── constants/
│       ├── errors/
│       ├── validators/
│       └── utils/
├── public/
│   ├── index.html
│   ├── assets/
│   ├── css/
│   └── js/
├── tests/
├── scripts/
├── docs/
├── wrangler.toml
├── package.json
└── CLAUDE.md
```

Inspect the actual repository structure before implementing this architecture.

Do not create directories or abstractions that are not required by the current approved scope.

### Separation of Responsibilities

- Routes: HTTP request routing and dispatching.
- Middleware: Authentication, authorization, validation, and cross-cutting concerns.
- Modules: Feature-specific business logic.
- Integrations: Communication with external services.
- Infrastructure: KV, caching, and HTTP infrastructure.
- Jobs: Scheduled tasks and background operations.
- Shared: Reusable utilities and common definitions.
- Public: Static frontend assets.

Prefer clear module boundaries and predictable dependencies.

Do not introduce unnecessary design patterns, dependency injection frameworks, or enterprise-level abstractions.

---

## 9. Cloudflare Worker Request Optimization

Reducing unnecessary Worker invocations is a primary objective.

### Static Assets

Where compatible with existing functionality:

- Serve HTML through Cloudflare Workers Static Assets.
- Serve CSS through Cloudflare Workers Static Assets.
- Serve JavaScript through Cloudflare Workers Static Assets.
- Serve logos, icons, images, and other static resources without invoking the Worker.
- Avoid routing static asset requests through backend logic.
- Preserve existing asset URLs and frontend behavior where possible.

Verify that static asset routing does not bypass required authentication, authorization, protected pages, or dynamic content generation.

Do not expose sensitive content as public static assets.

### API Requests

Inspect and optimize:

- Duplicate API calls.
- Repeated requests during page initialization.
- Requests triggered by unnecessary rendering.
- Requests triggered by repeated event listeners.
- Requests triggered by hidden pages.
- Requests triggered by inactive browser tabs.
- Unnecessary authentication verification requests.
- Unnecessary dashboard refresh requests.
- Unnecessary background synchronization.
- Unnecessary CORS preflight requests where safely avoidable.

Prefer:

- Request deduplication.
- Lazy loading.
- Appropriate batching.
- Debouncing.
- Throttling.
- Client-side state reuse.
- Safe response caching.
- Fetching data only when required.

Do not combine unrelated endpoints solely to reduce request counts if doing so introduces excessive payload sizes, security risks, or unnecessary coupling.

---

## 10. Polling and Background Request Optimization

Inspect every polling mechanism before making changes.

Pay special attention to:

- Notifications.
- Online presence.
- Project forums.
- Dashboard refresh.
- Meeting status.
- Zoom session monitoring.
- Weekly surveys.
- Task updates.

### Polling Rules

- Avoid unnecessarily frequent polling.
- Prevent duplicate polling intervals.
- Prevent overlapping requests.
- Stop polling when the relevant component or page is no longer active.
- Pause or reduce polling when the browser tab is hidden, where appropriate.
- Resume polling safely when the browser tab becomes active.
- Clear timers and event listeners when they are no longer needed.
- Apply exponential backoff for repeated failures.
- Avoid infinite retry loops.
- Avoid retry storms during external API failures.
- Add jitter where appropriate to prevent synchronized requests from multiple users.

Choose polling intervals based on actual business requirements.

Do not arbitrarily increase polling intervals if doing so breaks important time-sensitive functionality.

Any change to notification delivery expectations or online presence behavior must be documented and approved.

Do not introduce WebSockets, Durable Objects, or other realtime infrastructure without explicit approval.

---

## 11. Caching Strategy

Implement caching incrementally based on measured access patterns.

### Cache Layers

Use existing infrastructure where appropriate:

1. Browser HTTP cache.
2. Client-side in-memory cache.
3. Cloudflare Cache API.
4. Existing Cloudflare KV.

Worker instance memory may be used only as a best-effort temporary optimization.

Do not rely on Worker instance memory for persistent state, distributed coordination, or correctness.

### Caching Rules

- Cache frequently requested data when safe.
- Use cache-aside patterns where appropriate.
- Define cache keys explicitly.
- Define cache expiration explicitly.
- Define cache invalidation explicitly.
- Avoid unnecessary cache writes.
- Avoid caching data that is unlikely to be reused.
- Prevent cache stampedes where reasonably possible.
- Avoid unnecessary cache lookups when data is already available in client-side state.
- Use stale data only when the business requirements allow it.

### Security Requirements

- Never expose one user's cached data to another user.
- Never expose one project's private data to unauthorized users.
- Include appropriate user, role, or project scope in cache keys when required.
- Preserve authorization checks for cached responses.
- Do not publicly cache sensitive or authenticated responses.
- Do not cache secrets, passwords, or access tokens as ordinary application data.
- Do not serve stale permission data when it could grant unauthorized access.

### Cache Expiration

Determine TTL based on:

- Data sensitivity.
- Frequency of changes.
- Required freshness.
- Number of users.
- External API cost.
- Business requirements.
- Existing cache behavior.

Do not apply one global TTL to all data.

Remember that KV is eventually consistent and is not suitable as a strong-consistency mechanism for critical authorization or concurrent business transactions.

Caching must never become an unintended source of truth.

---

## 12. Cloudflare KV Optimization

Cloudflare KV operations must be treated as limited resources.

Before adding KV usage:

- Identify the purpose of the read or write.
- Estimate the expected daily operation count.
- Determine whether the operation is necessary.
- Determine whether client-side caching or another existing cache layer is sufficient.

Avoid:

- Writing identical values repeatedly.
- Writing on every page load.
- Writing on every polling cycle.
- Writing on every user interaction.
- Reading the same key multiple times within one request.
- Using KV as an unnecessary intermediary for every API response.
- Using KV as a high-frequency event log.
- Using KV as a strongly consistent counter or distributed lock.

Reuse values already retrieved within the same request.

Preserve existing session and configuration behavior.

Do not reduce Worker requests by introducing disproportionately high KV read or write usage.

---

## 13. Notion API Optimization

Apply this guidance to Notion-managed data during coexistence and after migration for entities that remain in Notion.

Centralize Notion API communication incrementally.

Where appropriate:

- Reuse a common Notion client.
- Reuse common request utilities.
- Centralize error handling.
- Centralize pagination handling.
- Centralize rate-limit handling.
- Centralize database configuration.
- Avoid fetching entire databases when filtered queries are sufficient.
- Avoid repeated requests for identical data.
- Avoid unnecessary property retrieval where supported.
- Avoid N+1 request patterns.
- Cache frequently accessed reference data.
- Reuse already retrieved data within the same request.
- Use supported filters and pagination.
- Respect Notion API rate limits.
- Respect the existing Notion API version.

### Error Handling

- Handle HTTP 429 responses correctly.
- Respect Retry-After headers when available.
- Use bounded retries.
- Apply exponential backoff where appropriate.
- Do not retry validation or permission errors unnecessarily.
- Do not retry non-idempotent write operations blindly.
- Do not silently ignore external API failures.
- Return meaningful errors without exposing sensitive information.

Do not upgrade the Notion API version or change existing database query semantics without compatibility testing and approval.

---

## 14. External Integration Optimization

Preserve all existing Google Workspace and Zoom integrations.

### Google Workspace

Preserve:

- Google OAuth.
- Google Drive.
- Google Calendar.
- Gmail.

Optimize:

- Repeated token refresh requests.
- Repeated calendar queries.
- Repeated Drive metadata queries.
- Duplicate email operations.
- Unnecessary synchronization.
- Redundant file metadata retrieval.

Reuse valid access tokens securely where appropriate.

Preserve existing OAuth scopes, refresh token handling, and user permissions.

### Zoom

Preserve:

- Existing Zoom authentication.
- Existing meeting creation.
- Existing meeting updates.
- Existing meeting deletion behavior.
- Existing meeting schedules.
- Existing meeting links.
- Existing Zoom account plan detection.
- Existing meeting duration warnings.

Avoid:

- Requesting Zoom access tokens unnecessarily.
- Fetching identical meeting information repeatedly.
- Creating duplicate meetings.
- Retrying meeting creation blindly.
- Synchronizing unchanged meeting data unnecessarily.

Do not change integration permissions or OAuth scopes without approval.

Do not perform real email sending, meeting creation, meeting deletion, or calendar modifications during automated testing.

---

## 15. Authentication and Security

Preserve the existing authentication and authorization systems unless explicitly approved otherwise.

All changes must maintain or improve existing security.

### Mandatory Security Rules

- Never expose secrets in frontend code.
- Never commit API keys or access tokens.
- Never expose environment variables in API responses.
- Never log passwords, tokens, PINs, or sensitive personal information.
- Never bypass authentication to reduce Worker requests.
- Never bypass authorization to improve performance.
- Never trust frontend role checks as the only authorization mechanism.
- Validate user permissions on protected backend operations.
- Preserve project-level access restrictions.
- Validate external input.
- Sanitize user-generated content where required.
- Preserve existing admin protection.
- Preserve existing session expiration behavior.

If a security vulnerability is discovered:

1. Document the finding.
2. Explain its impact.
3. Recommend a safe solution.
4. Request approval before implementing changes outside the current scope.

Do not exploit or test security vulnerabilities against production without explicit authorization.

---

## 16. Coding Standards

Write source code and technical identifiers in English.

Prefer:

- Meaningful variable names.
- Meaningful function names.
- Small, focused functions.
- Single-responsibility modules.
- Explicit dependencies.
- Consistent error handling.
- Reusable utilities.
- Predictable control flow.
- Clear module boundaries.
- Minimal duplication.
- Backward-compatible interfaces.

Avoid:

- Large functions with unrelated responsibilities.
- Excessive nesting.
- Unnecessary global state.
- Duplicated business logic.
- Duplicated API request logic.
- Hardcoded secrets.
- Unnecessary magic numbers.
- Unnecessary dependencies.
- Dead code.
- Unnecessary abstractions.
- Mixing UI logic with external API integration logic.

Follow existing project conventions unless an approved refactoring requires changes.

Do not migrate the entire JavaScript codebase to TypeScript without explicit approval.

Do not reformat unrelated files merely to satisfy personal coding preferences.

---

## 17. Mandatory Refactoring Workflow

### Step 1 — Read Project Documentation

Before beginning refactoring work, read:

- `CLAUDE.md`
- `README.md`
- `docs/REFACTORING_MASTER_PLAN.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/PROGRESS.md`
- `alat-uji/README.md`, when relevant. (As of December 6, 2026 this file does not exist; the active test harness is documented in `docs/IMPLEMENTATION_PLAN.md`, section "Harness tes".)

If a required planning document does not exist, report it.

Do not invent previously approved plans.

Propose missing documentation before beginning a major refactoring phase.

### Step 2 — Inspect the Actual Source Code

- Inspect the repository structure.
- Inspect the current Worker entry point.
- Inspect relevant frontend code.
- Inspect existing configuration.
- Inspect existing deployment configuration.
- Inspect existing tests.
- Identify affected dependencies.
- Identify existing uncommitted changes.
- Identify the current authoritative source version.

Do not assume that documentation perfectly reflects the current implementation.

### Step 3 — Analyze the Problem

Clearly explain:

- Current implementation.
- Confirmed findings.
- Root cause.
- Affected files.
- Affected features.
- Estimated performance impact.
- Potential risks.
- Recommended solution.
- Alternative solutions, when relevant.

Distinguish confirmed findings from assumptions.

### Step 4 — Propose an Implementation Plan

Include:

- Objective.
- Scope.
- Files to modify.
- Expected behavior.
- Expected benefits.
- Potential risks.
- Testing strategy.
- Rollback strategy.
- Acceptance criteria.

For LOW and MEDIUM risk work inside the requested scope, a short plan in the PR is enough. Wait for approval before expanding the scope, and for the items under "Manual approval" in §33.

If the developer has already explicitly approved a specific implementation, proceed within that scope.

### Step 5 — Create a Safe Baseline

Before modifying code:

- Inspect the current Git working tree, when available.
- Preserve existing uncommitted changes.
- Identify the latest valid Worker artifact.
- Create an appropriate backup or rollback reference.
- Record relevant baseline behavior.
- Record available performance metrics.

Do not overwrite the developer's existing work.

### Step 6 — Implement Incrementally

- Implement only the approved scope.
- Prefer small, independently testable changes.
- Preserve backward compatibility.
- Avoid unrelated changes.
- Avoid speculative improvements.
- Keep the application deployable.
- Keep the rollback path available.

### Step 7 — Test

- Run relevant automated tests.
- Run regression tests.
- Verify affected API contracts.
- Verify affected UI behavior.
- Verify authentication and authorization.
- Verify relevant integrations using mocks.
- Verify caching behavior.
- Verify error handling.
- Run targeted tests locally; the full `node scripts/verify-all.mjs` (= `--track all`, full mode) runs in GitHub Actions by default (§33 "Testing"). A change is not complete until a full run on its latest commit satisfies the current mandatory-stage policy (`MANDATORY_STEPS` and `evaluateGateSteps()` in `scripts/source-policy.mjs`, shared with `scripts/release.mjs`): every mandatory Track H and Track A stage PASS exactly once, 0 FAIL, 0 NOT RUN, and P1 reported NOT APPLICABLE after the Engineering Gate G5 activation (P1 PASS before it); NOT APPLICABLE is allowed for P1 only. Take the expected PASS count from that policy, not from a fixed number (since MCFITUR-36-P0A: H1–H4 and A1–A11 = 15 PASS + P1 NOT APPLICABLE; MCFITUR-35A: H1–H4 and A1–A10 = 14 PASS; before MCFITUR-35A: 13 PASS). Adding or removing a mandatory stage is a reviewed change to that policy. Historical-assertion divergences are accepted only through a reviewed `declaredDivergences` entry (see §33).

Do not claim that tests passed unless they were actually executed.

### Step 8 — Review

Review the complete diff.

Check for:

- Accidental feature removal.
- Accidental business rule changes.
- Security regressions.
- Data integrity risks.
- Performance regressions.
- Unnecessary dependencies.
- Unrelated modifications.
- Deployment compatibility.

### Step 9 — Document

Update the relevant technical documentation.

Record:

- Completed work.
- Modified files.
- Implementation decisions.
- Test results.
- Remaining risks.
- Known limitations.
- Rollback instructions.
- Recommended next steps.

### Step 10 — Stop and Request Approval

After completing the approved phase:

- Present the implementation report.
- Explain verified results.
- Explain remaining risks.
- Continue only with work that the current request already covers; ask before starting a phase outside it.

Do not deploy to production without explicit approval.

---

## 18. Performance Measurement

Do not claim performance improvements without evidence.

Whenever possible, measure before and after:

- Worker invocations.
- Worker CPU time.
- Worker errors.
- KV reads.
- KV writes.
- Notion API requests.
- Google API requests.
- Zoom API requests.
- API response times.
- Cache hit rate.
- Polling frequency.
- Duplicate requests.
- Frontend initialization requests.

Use Cloudflare Analytics, existing logs, browser developer tools, and local test instrumentation when available.

Do not add high-frequency production logging that introduces unnecessary overhead or exposes sensitive information.

### Daily Request Estimation

When analyzing expected traffic, consider:

- Number of active users.
- Average sessions per user.
- Average session duration.
- Number of browser tabs.
- Initial requests per session.
- Requests per user interaction.
- Polling intervals.
- Scheduled jobs.
- Background synchronization.
- Retry behavior.
- Cache hit rate.

Calculate Worker invocations separately from external API requests and KV operations.

A reduction in Notion API calls does not automatically mean a reduction in Worker invocations.

Verify current Cloudflare plan limits using official documentation or actual account information before making capacity claims.

Clearly label estimated metrics and verified metrics.

---

## 19. Testing and Regression Requirements

Preserve all existing tests.

Add or update tests when relevant to the approved scope.

### Minimum Regression Coverage

Where applicable, verify:

- Login.
- Logout.
- Session expiration.
- Role-based access.
- Project-level permissions.
- Volunteer dashboard.
- Division dashboard.
- Project dashboard.
- Task management.
- Project forums.
- Forum mentions and replies.
- Forum attachments.
- Notifications.
- Online presence.
- Weekly surveys.
- Meeting schedules.
- Zoom integration.
- Google Calendar integration.
- Google Drive integration.
- Gmail integration.
- Admin page.
- Existing navigation.
- Existing responsive behavior.

### Performance Testing

When implementing performance improvements, verify:

- Duplicate requests are prevented.
- Polling intervals do not overlap.
- Hidden-tab behavior works as intended.
- Cache expiration works.
- Cache invalidation works.
- User-specific cache isolation works.
- Failed requests do not cause infinite retries.
- Concurrent requests do not create unnecessary external API calls.
- Existing features remain functional.

### Testing Safety

- Use mock data.
- Use mocked external integrations.
- Do not use production data for automated testing.
- Do not perform destructive production operations.
- Do not run load tests against production without explicit approval.
- Do not send real emails during automated tests.
- Do not create real Zoom meetings during automated tests.
- Do not modify real calendar events during automated tests.

If automated tests are unavailable, document the limitation and provide a manual regression checklist.

---

## 20. Deployment and Rollback Rules

Production deployment requires explicit approval.

Do not automatically:

- Deploy Cloudflare Workers.
- Modify production environment variables.
- Modify production KV bindings.
- Modify production KV records.
- Modify production cron triggers.
- Modify production Notion schemas.
- Modify production OAuth configuration.
- Modify production Zoom configuration.
- Modify production DNS or routing.
- Change service plans.

### Existing Owner Deployment Workflow

The existing project owner workflow is:

1. Receive a ready-to-use Worker file.
2. Open Cloudflare Dashboard.
3. Open the existing Worker.
4. Select Edit Code.
5. Paste the Worker code.
6. Deploy.
7. Open the website.
8. Perform a hard refresh using Cmd/Ctrl + Shift + R.

Preserve this workflow until an alternative deployment process has been explicitly approved.

### Developer Deployment Workflow

The developer may use:

- Claude CLI.
- Terminal commands.
- Git.
- Node.js.
- Wrangler.
- Local development environments.
- Existing build tools.
- Existing test tools.

If modularization or Static Assets requires a different deployment process:

- Explain why the existing copy-paste deployment is insufficient.
- Propose a compatible build and deployment workflow.
- Preserve a rollback artifact.
- Obtain approval before changing the production deployment process.

Do not assume that a multi-file application can be deployed using the original single-file copy-paste workflow.

### Rollback Requirements

Every production-ready change must include:

- A known previous working version.
- Relevant backup files or version references.
- Configuration rollback instructions, when applicable.
- Clear rollback steps.
- Known compatibility limitations.

For source-based releases (after G5), rollback = the previous release snapshot recorded as `rollbackTo` in `docs/RELEASE_NOTES_MCFITUR<n>.md`, or Cloudflare *Deployments → Rollback* to the version ID recorded before the deployment.

---

## 21. Feature Management and MCFITUR Rules

Preserve the existing MCFITUR workflow.

### Feature Identification

Every existing page or feature block has an identifier:

```text
[MC-xxx]
```

Examples:

```text
[MC-K03.forum]
[MC-A06]
```

Preserve these identifiers.

Do not rename or remove feature identifiers without approval.

### Legacy Worker Artifacts

For changes using the existing MCFITUR delivery workflow, preserve the naming convention:

```text
worker-v2-MCFITUR-<n>.js
```

Before modifying a legacy Worker artifact, preserve a backup:

```text
worker-rapi-sebelum-MCFITUR-<n>.js
```

During modular refactoring, use the approved source structure and version-control workflow.

Do not manually maintain multiple competing source-of-truth implementations.

Legacy Worker artifacts must remain available as rollback references until their replacement workflow has been approved.

**Since the Engineering Gate G5 activation** (`SOURCE_OF_TRUTH.active = true` in `scripts/source-policy.mjs`):

- The authoritative development source is `src/legacy/` (the `build` section of `src/legacy/manifest.json` and its ordered fragments).
- `worker-v2-MCFITUR-<n>.js` files are immutable release snapshots. New snapshots are created only by `node scripts/release.mjs --id <n>` from a verified `dist/worker.js`. Never patch `worker-v2-*` artifacts directly.
- The `worker-rapi-sebelum-MCFITUR-<n>.js` backup is no longer required for new snapshots created by `release.mjs`, because earlier snapshots are never modified. Existing historical backups and artifacts are preserved.
- Never delete, overwrite, or modify an existing release snapshot or historical backup.

---

## 22. Notion Feature Documentation

After every completed MCFITUR or applicable feature-related improvement, maintain the existing Notion documentation workflow.

### Peta Fitur

Page ID:

```text
42a66c0568f881b5aa57f7c38fbfcb10
```

Update:

- Add a new row at the top of the **🆕 Riwayat Perubahan** table.
- Update **📋 Daftar menu website dan tempat datanya** when applicable.

### Permintaan Fitur

Database reference:

```text
collection://42a66c05-68f8-81a5-bc84-000b85203f23
```

Maintain one record per MCFITUR.

Preserve the existing properties:

- Judul Fitur
- Ringkasan
- Jenis
- Prioritas
- Status
- Menu Terkait
- Untuk Siapa
- ID Fitur
- Link Halaman
- Versi Rilis
- Catatan Teknis

### Status Rules

- Initial delivery status: **Siap Dites**.
- Change status to **Live** only after the project owner confirms successful production deployment.

Do not mark unverified changes as Live.

### Allowed Menu Terkait Values

- Login & Akses
- Dashboard Divisi
- To Do / Jobdesk / Report
- Pengajuan
- Keuangan
- Program & Kajian
- Media
- Laporan & Rapat
- SOP & Database
- Volunteer
- Koordinator
- Landing Page
- Email & Notifikasi
- Lainnya

Do not introduce additional select options automatically.

### Documentation Access

If Notion documentation access is available and authorized, update the appropriate documentation.

If Notion access is unavailable:

- Prepare the exact documentation content.
- Provide the relevant Notion page or database location.
- Clearly state that the Notion update has not been performed.

Do not claim that Notion documentation has been updated unless the update was successfully completed.

Always explain where the affected feature is located in Notion and on the website, when applicable.

---

## 23. Technical Documentation

Maintain technical documentation in the repository.

### `docs/REFACTORING_MASTER_PLAN.md`

Contains:

- Current architecture.
- Identified problems.
- Engineering objectives.
- Target architecture.
- Refactoring phases.
- Priorities.
- Dependencies.
- Acceptance criteria.
- Risks.
- Rollback strategy.

### `docs/IMPLEMENTATION_PLAN.md`

Contains:

- Current approved implementation scope.
- Implementation steps.
- Affected files.
- Technical decisions.
- Testing strategy.
- Acceptance criteria.

### `docs/PROGRESS.md`

Contains:

- Completed phases.
- Current phase.
- Pending phases.
- Completed tasks.
- Modified files.
- Test results.
- Verified performance improvements.
- Remaining risks.
- Blockers.
- Next recommended actions.

Do not overwrite existing historical records unnecessarily.

Keep documentation synchronized with actual implementation.

Do not mark a phase as completed if its acceptance criteria have not been verified.

---

## 24. Existing Project Status

The following information represents the historical project status as of December 4, 2026.

Verify the current repository and deployment status before relying on this information.

| MCFITUR  | Description                                                                                                                                                         | Status                       |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| 15       | Agenda proyek                                                                                                                                                       | Siap Dites                   |
| 16       | Hak akses per proyek, forum tag/balas                                                                                                                               | Siap Dites                   |
| 17 / 17b | Agenda rapat per proyek; perbaikan Agenda terdekat landing                                                                                                          | Siap Dites                   |
| 18       | Empat tab proyek: Persiapan, Peserta, Hari H, Penutupan; sertifikat                                                                                                 | Siap Dites (+13 baris saran) |
| 19       | Konfirmasi Email/WA pendaftaran dan akses, forum, lampiran, format, tanda dibaca, peringatan Zoom 40 menit, survei pekanan wajib, badge notifikasi, online presence | Siap Dites                   |

Latest Worker artifact recorded in the original project documentation:

```text
worker-v2-MCFITUR-19.js
```

Do not assume that this artifact remains the latest version.

Inspect the current repository and available version history first.

**Verified repository status (December 6, 2026, MCFITUR-32 R0):**

- Latest tracked Worker artifact: `worker-v2-MCFITUR-31.js` (sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`, 1,362,976 bytes, LF).
- The owner reported that MCFITUR-31 was deployed to production and that the production smoke test passed (15 PASS, 0 FAIL). The deployment date and the Cloudflare deployment/version ID are not recorded.
- Rollback reference: `worker-v2-MCFITUR-30.js` (sha256 `40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7`).
- Details: `docs/RELEASE_NOTES_MCFITUR31.md` (production addendum) and `docs/PROGRESS.md`.

**Since G5 (December 7, 2026):**

- Three identities are kept apart: the latest generated artifact (`dist/worker.js`, git-ignored, rebuilt by every build), the latest immutable release snapshot (newest `worker-v2-MCFITUR-<n>.js`), and the version actually deployed on Cloudflare (recorded by the owner in the release notes after an approved deployment). A release snapshot is never assumed to be the deployed version.
- The historical MCFITUR-31 baseline (`6ef74713…`, 1,362,976 bytes) remains locked by Track H.

**Verified repository status (December 16, 2026, REC-02E):**

- `development` = `7f1b16a` (PR #77) and `main` = `50ba241` (PR #78) share tree `76995580…`; REC-01 and REC-02A to REC-02D are integrated. MCFITUR-43 to 58 are not released or deployed.
- PR #77 and #78 were merged without approval from the other contributor, and the `protect-integration-v2` ruleset is disabled; restoring it is pending the repository owner. Browser UAT and real Notion verification are pending; SEC-01 to SEC-06 remain open; deployment is on HOLD.
- Handover entry point for the next developer: `docs/HANDOVER.md`.

### Deferred Features

The following feature is deferred at the project owner's request:

```text
[MC-K01] Keuangan
```

Do not modify its business functionality without explicit approval.

### Existing MCFITUR-19 Configuration

Required hourly cron trigger:

```text
0 * * * *
```

Existing Zoom permission for account plan detection:

```text
user:read:user:admin
```

Existing Zoom Server-to-Server application:

```text
Muamalah Circle MIS
```

The original documentation states that the Zoom permission has already been added by the project owner.

Verify existing configuration when necessary.

Do not modify these configurations automatically.

---

## 25. Legacy Codebase Handling

The original application contains a large single-file Worker of approximately 1.2 MB.

The original frontend code is stored inside the Worker using gzip and base64 compression.

An existing compressed frontend pattern is:

```javascript
Fn = [...].join("")
```

Existing changes have historically been implemented using patch scripts.

### Working with Legacy Code

- Avoid reading the entire large Worker file unnecessarily.
- Use targeted searches.
- Use grep or ripgrep when available.
- Inspect relevant functions and their dependencies.
- Inspect surrounding code before modifying a function.
- Use existing extraction and patch utilities where appropriate.
- Inspect the latest authoritative Worker artifact before applying changes.
- Preserve compressed frontend compatibility until an approved extraction is completed.

Do not repeatedly add patches to the monolithic Worker when an approved modular source implementation already exists.

Since G5, application changes are made in the `src/legacy/` fragments. Compressed frontend assets (`Fn`, etc.) change only through their asset fragments, and every asset change requires a human-reviewed digest (`reviewedAssets` in an approved declaration).

During frontend extraction:

- Preserve existing HTML.
- Preserve existing CSS.
- Preserve existing JavaScript behavior.
- Preserve existing asset references.
- Preserve existing event listeners.
- Preserve existing feature identifiers.
- Preserve existing UI behavior.

Do not perform a full frontend rewrite as part of extraction.

---

## 26. Existing Supporting Directories

### `alat-uji/`

Contains existing patch scripts and testing utilities.

Read:

```text
alat-uji/README.md
```

The original documentation indicates that recovery snapshots may be older than the deployed Worker.

Do not use older snapshots as the authoritative source without verification.

**Verified status (December 6, 2026):** `alat-uji/README.md` and the older patch scripts do not exist in this repository. The active harness is `alat-uji/mcfitur31/` (MCFITUR-31 build script and eight offline test suites). `alat-uji/local-dev/` contains a deferred, unconfigured local Wrangler installation and is git-ignored.

**Local development status (December 7, 2026, T7B.2 Phase 2 — automated verification done, integrated into `development` via PR #14 (`5727431`) and into `main` via PR #15; owner browser test not recorded in the repository):** `alat-uji/local-dev/` runs the prepared `dist/worker.js` (byte-identical copy) in the installed Miniflare/workerd on 127.0.0.1 only, behind the D9 Network Guard Worker (every HTTP request goes to synthetic mocks or is denied; TCP refused), with a local `MC_KV` in `.state/`, synthetic fixtures (`fixtures.mjs`), mocked Notion/Google/Gmail/Zoom/push (`mocks.mjs`), a local identity page `/__dev/` that logs in through the application's own OAuth routes with mock Google responses, an enforced CSP and redirect blocking. Commands (repository root): `node scripts/build.mjs`, `npm --prefix alat-uji/local-dev run dev | smoke | reset`. Automated smoke: Phase 1 85 PASS / 0 FAIL / 1 NOT VERIFIED, Phase 2 60 PASS / 0 FAIL / 1 NOT VERIFIED. Still NOT VERIFIED: workerd-internal DNS/UDP and continuous egress (E7, accepted limitation — never claim complete network isolation), application-driven Calendar/Zoom creation, real browser behaviour (manual owner test pending). Never connect this environment to production Notion, KV, Google or Zoom. Guide: `alat-uji/local-dev/README.md`.

### `video-launching/`

**Verified status (December 6, 2026):** the `video-launching/` directory is not present in this repository or its parent folder. Only `Video-Launching-Muamalah-Circle.mp4` exists, in the parent folder outside the repository.

Contains the existing 60-second HyperFrames launching video project.

Output:

```text
Video-Launching-Muamalah-Circle.mp4
```

Existing scene regeneration command:

```bash
python3 video-launching/cap/gen.py
```

Do not modify video or design-related files during application refactoring unless explicitly requested.

Keep video and design tasks separate from application engineering tasks.

---

## 27. Git and Source Control Rules

When Git is available:

- Inspect Git status before making changes.
- Inspect relevant diffs.
- Preserve existing uncommitted changes.
- Keep changes focused on the approved scope.
- Avoid committing generated files unnecessarily.
- Avoid committing secrets.
- Use meaningful commit messages when commits are requested.

Do not:

- Execute destructive Git commands without approval.
- Discard existing changes.
- Reset the repository automatically.
- Force-push changes.
- Rewrite Git history.
- Switch branches unexpectedly.
- Commit or push outside the standing authorization in §33.

If Git is unavailable, preserve appropriate local backups before modifying important files.

---

## 28. Communication Guidelines

Communicate with the developer and project owner in Bahasa Indonesia.

Use English for:

- Source code.
- Technical identifiers.
- Function names.
- Variable names.
- File names.
- Directory names.
- Technical constants.

Use simple Bahasa Indonesia when communicating with the project owner.

Use appropriate technical explanations when communicating with the developer.

Clearly distinguish:

- Confirmed findings.
- Assumptions.
- Proposed solutions.
- Implemented changes.
- Verified results.
- Estimated improvements.
- Known limitations.
- Remaining risks.
- Blockers.

Do not claim to have:

- Executed tests that were not executed.
- Measured performance that was not measured.
- Updated Notion records that were not updated.
- Deployed changes that were not deployed.
- Verified production behavior that was not verified.
- Completed work that remains incomplete.

Do not provide unnecessary theoretical explanations when a practical implementation is required.

---

## 29. Session and Context Management

To reduce unnecessary token usage:

- One session should focus on one MCFITUR or one approved refactoring phase.
- Read relevant documentation before exploring large source files.
- Use targeted file searches.
- Avoid repeatedly reading unchanged large files.
- Reuse documented technical decisions.
- Maintain progress documentation.
- Avoid unrelated repository exploration.
- Separate video and design tasks from engineering tasks.
- Ask for relevant feature identifiers and screenshots when necessary.

Before ending a session, update the relevant progress documentation when applicable.

At the beginning of a new session, inspect the latest progress documentation before continuing previous work.

---

## 30. Implementation Report Format

After completing an approved task, provide a report using the following structure.

### Ringkasan

Explain what was completed and why.

### Temuan

Explain confirmed problems and root causes.

### Perubahan

List modified files and important implementation changes.

### Dampak terhadap Performa

Explain the expected or verified impact on:

- Worker invocations.
- KV reads.
- KV writes.
- Notion API requests.
- External API requests.
- Response time.

Clearly label estimated and measured results.

### Pengujian

List:

- Tests executed.
- Passed tests.
- Failed tests.
- Tests not executed.
- Manual verification requirements.

### Kompatibilitas

Explain whether existing functionality, UI, API contracts, permissions, and data structures remain compatible.

### Risiko dan Keterbatasan

Explain remaining risks, blockers, assumptions, and known limitations.

### Rollback

Explain how to restore the previous working version.

### Dokumentasi

List updated repository documentation and Notion documentation status.

### Rekomendasi Selanjutnya

Recommend the next logical step without automatically implementing it.

### Status

Use one of the following technical statuses:

- Analysis Completed
- Waiting for Approval
- Implementation in Progress
- Ready for Testing
- Blocked
- Ready for Deployment
- Deployment Verified

Technical implementation statuses do not replace existing Notion MCFITUR status values.

---

## 31. Definition of Done

A task is considered complete only when:

- The approved scope has been implemented.
- Existing functionality is preserved.
- Existing UI and styling are preserved unless explicitly approved otherwise.
- Existing API contracts remain compatible.
- Existing permissions remain compatible.
- Existing data structures remain compatible.
- Relevant tests have been executed or testing limitations have been documented.
- The complete diff has been reviewed.
- No unnecessary dependencies have been introduced.
- No unapproved infrastructure changes have been introduced.
- No destructive operations have been performed.
- Relevant documentation has been updated.
- Remaining risks have been documented.
- A rollback strategy is available.
- Acceptance criteria have been verified.

Production deployment is a separate activity and requires explicit approval.

---

## 32. Final Mandatory Principles

Always follow these principles:

- Stability before complexity.
- Data integrity before convenience.
- Security before performance.
- Measurement before optimization.
- Compatibility before architectural purity.
- Small changes before large rewrites.
- Existing infrastructure before new infrastructure.
- Maintainability before unnecessary abstraction.
- Explicit approval before expanding scope.
- Verification before claiming success.

The objective is not to rebuild the application from scratch.

The objective is to transform the existing application into a cleaner, more reliable, more maintainable, and more efficient system while preserving its functionality, data, integrations, and project owner workflows.

Never perform an unapproved production deployment.

Never proceed to the next refactoring phase without approval.

---

## 33. Source Ownership and AI Change Workflow (Engineering Gate G5)

Details: `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`. Release procedure: `docs/RELEASE_CHECKLIST.md` §H.

### Source Ownership

- Edit authoritative source only: `src/legacy/` fragments and the `build` section of `src/legacy/manifest.json`; build, verification and test scripts only through a reviewed change.
- Never edit `dist/worker.js` or its provenance record (generated, git-ignored).
- Never edit historical artifacts (`worker-v2-MCFITUR-*.js`, `worker-asli.js`, `worker-rapi-sebelum-*`), the `baseline` section of the manifest, or the pinned historical constants.
- Never overwrite an existing release snapshot.
- Never regenerate historical fragments over `src/legacy/`.
- Build: `node scripts/build.mjs`. Verify: `node scripts/verify-all.mjs`. Release snapshot (only with approval): `node scripts/release.mjs --id <n> --check`, then `--id <n>`.

### Development Workflow

For every feature, bug fix, optimization, or refactoring request:

1. Read the current project instructions.
2. Inspect Git status and the current branch (read-only).
3. Understand the existing implementation.
4. Identify affected modules.
5. Assess functional and security risks.
6. Assess the impact on Worker requests, KV reads, KV writes, and Notion API requests.
7. Prepare a scoped implementation plan.
8. Obtain approval where "Manual approval" below requires it.
9. Implement the smallest appropriate change.
10. Build the generated artifact.
11. Run targeted tests; the mandatory full verification runs in GitHub Actions.
12. Report changed files, test results, limitations, and deployment impact.
13. Commit, push and open the PR under the standing authorization below. Deployment always needs separate approval.

### Declared Divergences

A pinned historical assertion may diverge on a non-canonical artifact only through a `declaredDivergences` entry in `alat-uji/mcfitur34/historical-only.json`. Every divergence requires:

- a specific technical reason;
- a narrowly defined scope (the exact suite and assertion pattern);
- an explicit human approval reference (ticket or PR), written by the approving person;
- successful mandatory historical verification (Track H) in the same run;
- successful applicable Track A equivalents.

Claude must never approve its own divergence. Never use wildcard, blanket, fabricated, or automatically generated approval references. Never modify divergence registries, resource baselines, or known-issue registries merely to make verification pass.

### Regression Safety

- Never weaken or remove tests or historical assertions to make a change pass.
- Never update resource baselines automatically.
- A reproduced known issue is not correctness.
- Never bypass security or privacy restrictions, and never expose credentials or personal data.

### Approval Boundaries (unchanged)

- MCFITUR-35B: DEFERRED — PENDING OWNER APPROVAL.
- MCFITUR-37 business-rule changes require separate owner approval.
- Database schema changes, notification-delivery policy changes, permission and access-control policy changes, and production deployment each require separate owner approval.

### Non-Technical Contributor Safety

- Explain technical findings, risks, acceptance criteria, and required owner decisions in simple Indonesian.
- A general feature request is not permission to deploy, modify databases, change access-control policies, or bypass mandatory review.

## Git Collaboration Rules

Several contributors work in this repository. Claude is the only AI used for development, refactoring, testing, review and CI fixes; no handoff to, or cross-review by, another AI is needed. The Indonesian guide for contributors is `docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md`.

### Workflow for every task

1. Fetch and synchronize with the latest `origin/development`.
2. Create a dedicated branch (`feature/`, `fix/`, `refactor/`, `perf/`, `docs/`, `test/`, `chore/`), in its own worktree when another task is open. One task per branch.
3. Implement the scoped change.
4. Run targeted tests.
5. Review the diff, commit, push, and open a PR to `development` with `.github/pull_request_template.md`.
6. Let GitHub Actions run the mandatory CI.
7. Fix confirmed CI failures on the same branch; keep the PR open.
8. Write a concise self-review in the PR.
9. Merge an eligible PR into `development`, or ask for the manual approval it needs.

### Standing authorization (maintainer, January 1, 2027)

In sessions run by the maintainer, Claude does the following within the requested task without asking for each step: fetch, pull and branch synchronization (merge `development` into the task branch); create task branches and worktrees; change files in scope; run targeted tests; commit and push to its own task branches; open PRs; fix CI within the task's scope; update progress documentation; and merge LOW and MEDIUM risk PRs into `development` with a merge commit after all required checks and the self-review pass on the latest commit.

Sessions run by other contributors follow the same workflow, with their own approval for Git steps and with merges left to the maintainer, until the maintainer extends this authorization to them.

### Risk levels

- **LOW:** documentation, cosmetic UI, other non-functional changes. A change to this policy, security policy, CI or rulesets is never LOW.
- **MEDIUM:** normal features and scoped refactoring without security, data-integrity or build-integrity impact.
- **HIGH:** authentication, authorization, personal data, database migration, destructive operations, build tooling, artifact integrity, security policy. Changes to persistent business data, KV or database behaviour, runtime infrastructure and deployment configuration are HIGH too.

A mixed PR takes its highest level. When unsure, use the higher level.

### Manual approval

Required for:

- merging a HIGH risk PR;
- artifact pins, approved digests, call-site or divergence approvals, and baseline transitions;
- changes to security policy, CI gates or rulesets;
- promotion to `main` and production deployment;
- destructive operations;
- changes outside the task's scope.

Combine related decisions in one request that names the exact commit, digests and rollback target. HIGH risk changes also need review by a competent human other than the author on the latest commit, unless the maintainer grants an explicit exception for that candidate. Claude's self-review is not an independent human review, and a feature owner's approval is not automatically a technical approval.

### Testing

- Run targeted tests chosen from the changed files, using existing tests and fixtures. Do not run the full local regression by default; GitHub Actions runs it.
- Do not repeat a test or build that passed while its relevant inputs are unchanged. Find the root cause before a rerun.
- Limit browser tests to affected flows. Run mutation tests only for changes to critical behaviour.
- Never weaken, remove or skip a test to make CI green. Never write PASS for a test that was not run.

### Documentation

- `docs/PROGRESS.md` is the main status source: append a short dated entry; never rewrite or reorder older ones.
- Ordinary tasks need no separate assessment, implementation package or handoff. Keep extra evidence only for material risk or artifact integrity.
- Reports are short: status, changes, tests and CI, PR link, blockers, decisions needed, next action.

### Always in force

- Never commit or push directly to `development` or `main`, force push, rewrite shared history, use administrative bypass, or enable auto-merge.
- Never change another contributor's branch without permission. Use a separate remediation branch.
- Never discard, overwrite, stash or reset uncommitted work that the task did not create. Work in a separate worktree instead.
- Never merge with a failing or missing required check, an outdated base, or an open review conversation. Merge commits only.
- GitHub enforces: auto-merge disabled; four required checks (strict), resolved conversations, no force push, no deletion and an empty bypass list on `development` and `main`; one approval from another eligible account, including the latest push, on `main`. `development` requires 0 approvals, so the approvals above are procedural there. Verify this read-only when it matters, and report what is not visible as NOT VERIFIED.
- Production deployment follows `docs/RELEASE_CHECKLIST.md` §H with explicit owner approval.
- Preserve history that contains the pinned Track H commits (`3e86fa3`, `d8b5970`) or any release snapshot commit.
- When a privacy control blocks a command, do not repeat it through another tool; report it.
- Ruleset backup and rollback payloads: `E:/project/_backups/rulesets/2026-12-20-governance-transitional/` (outside the repository).

**Shared files that conflict easily** — coordinate before editing, and never resolve their conflicts silently:

- `docs/PROGRESS.md`: append a new dated section; never rewrite or reorder existing entries.
- Divergence registries (`alat-uji/mcfitur34/historical-only.json` and similar), resource baselines and known-issue registries: changed only with explicit human approval; a conflict there is always reported, never merged automatically.
- `src/legacy/manifest.json` (fragment order) and large legacy fragments (`src/legacy/NN-*.js`): only one open task may change the same fragment or the manifest ordering at a time; announce the files before starting.
- Conflicts touching business logic, manifest ordering, historical baselines or divergence approvals: stop and ask the developer.
- Bring a task branch up to date by merging `development` into it; never rebase or rewrite shared history.

**Approval boundaries remain:** MCFITUR-35B stays DEFERRED — PENDING OWNER APPROVAL; MCFITUR-37 business-rule changes need separate owner approval (see §33).

## 34. Parallel Feature Development and Incremental Architecture Refactoring

### Development Strategy

The application follows incremental Clean Architecture refactoring while feature development continues.

There are two independent but coordinated workstreams:

- Feature development: new features, business requirements, UI improvements, and bug fixes.
- Architecture refactoring: modularization, separation of responsibilities, dependency management, testability, maintainability, and performance improvements.

Feature development normally takes place during weekdays. Architecture refactoring is primarily scheduled for weekends.

This schedule is a coordination preference, not a restriction on urgent fixes.

### Feature Development Rules

- Follow the current approved architecture and authoritative source structure.
- Reuse existing extracted modules, adapters, and utilities.
- Do not move modularized code back into legacy implementations.
- Do not perform unrelated architectural refactoring.
- Avoid introducing unnecessary global state, duplicated business logic, or tightly coupled dependencies.
- Document new technical debt when immediate architectural improvement is outside the approved scope.
- Preserve existing resource budgets, security requirements, and regression protections.

### Architecture Refactoring Rules

- Refactor coherent, independently reviewable batches.
- Preserve existing business behavior unless a behavior change is separately approved.
- Prefer explicit dependencies and clear module boundaries.
- Use domain, application, infrastructure, and presentation separation where appropriate.
- Avoid unnecessary abstractions for simple features.
- Run focused tests during implementation; the mandatory full engineering gate runs in GitHub Actions before integration.
- Do not weaken validators, historical assertions, resource budgets, or mutation coverage.

### Parallel Workstream Coordination

- Announce affected modules and shared files before implementation.
- Avoid concurrent changes to the same legacy fragment or manifest ordering.
- Keep feature and architecture changes in separate task branches and pull requests.
- Follow all existing Git Collaboration Rules and approval boundaries.
- Never block unrelated feature development solely because an architecture milestone remains incomplete.

### Safe Pause and Checkpoint

When architecture refactoring must be paused:

1. Preserve the current task branch and legitimate changes.
2. Record the current implementation status and baseline commit.
3. Record completed, failed, pending, and unexecuted tests.
4. Record artifact identities and applicable approvals.
5. Document remaining blockers and exact resume instructions.
6. Commit and push the checkpoint to the task branch.
7. Never merge incomplete or failing work into development.

A checkpoint is not a completed milestone or a release candidate.

Do not switch a shared dirty working tree to another task; coordinate a separate clean workspace or an explicitly approved checkpoint first.

### Resume Workflow

Before resuming a paused architecture task:

1. Read the latest progress and handover documentation.
2. Inspect the current branch and working tree.
3. Review changes introduced into development since the checkpoint.
4. Synchronize the task branch with development using the approved merge workflow.
5. Identify conflicts and overlapping feature changes.
6. Revalidate affected behavior, artifact identities, resource expectations, and approval scope.
7. Reuse previous test evidence only when it remains applicable to the current candidate.
8. Continue from the documented checkpoint.

Never assume previous approvals or test results remain valid after the candidate changes.

All existing production safety, source ownership, testing, Git collaboration, and human approval requirements remain mandatory.
