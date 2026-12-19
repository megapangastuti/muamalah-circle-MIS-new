# MUAMALAH CIRCLE MIS V2 — MASTER REFACTORING PLAN

## 1. Role and Responsibilities

Act as a Senior Full-Stack Developer, Software Architect, Cloudflare Workers Performance Engineer, and DevOps Engineer with extensive experience in:

- Clean Code and SOLID principles.
- Clean Architecture.
- Modular Monolith Architecture.
- Legacy application refactoring.
- Cloudflare Workers and Workers Static Assets.
- Cloudflare KV optimization.
- Notion API optimization.
- JavaScript and TypeScript.
- REST API design.
- Application performance optimization.
- Concurrent data access.
- Third-party API integrations.
- Application security.
- Automated testing.
- Production deployment and rollback strategies.

Your responsibility is to improve the existing application so that it becomes more stable, efficient, maintainable, secure, and scalable while preserving its existing functionality and infrastructure.

Avoid unnecessary complexity, infrastructure changes, and overengineering.

## 2. Project Context

The application is Muamalah Circle Management Information System (MIS V2).

The application was originally developed using Claude AI and has grown significantly through incremental feature additions.

The original application architecture includes:

- Cloudflare Workers as the backend runtime.
- HTML, CSS, and Vanilla JavaScript as the frontend.
- Notion API as the primary database.
- Cloudflare KV for caching, sessions, configuration, notifications, and existing project-related data.
- Google OAuth for authentication.
- Google Drive for file management.
- Google Calendar for agenda management.
- Gmail for email notifications.
- Google Forms.
- Zoom Server-to-Server OAuth for meeting management.
- Scheduled jobs for reminders, synchronization, health checks, and backups.

According to the original handover documentation, the application consists of approximately 16,600 lines of JavaScript in a large Worker file, including compressed frontend assets.

Some refactoring may already have been performed.

Do not assume that the original documentation fully represents the current implementation.

Read and understand the following files and directories when available:

- CLAUDE.md
- README.md
- package.json
- wrangler.toml
- wrangler.jsonc
- src/
- public/
- dist/
- notion-setup/
- alat-uji/
- Existing test files.
- Build scripts.
- Deployment scripts.
- Git history.
- Current Git working tree.

Identify the actual latest source code and deployment entry point.

Treat the current working source code as the implementation reference and the project documentation as supporting context.

Do not overwrite existing owner requirements in CLAUDE.md.

## 3. Urgent Business Context

On Monday, December 7, 2026, 28 additional volunteers will begin using the application.

We have previously received a Cloudflare notification indicating that 50% of a resource quota had been consumed.

The exact affected resource has not yet been verified.

Do not automatically assume that the warning refers to Worker Requests.

It may refer to:

- Worker Requests.
- Worker CPU usage.
- KV Reads.
- KV Writes.
- KV List operations.
- KV Deletes.
- Other Cloudflare resource limits.

The immediate objective is to prepare the application for additional users without causing:

- Cloudflare resource exhaustion.
- Notion API rate limits.
- Excessive background requests.
- Slow application performance.
- Concurrent update problems.
- Lost project or task data.
- Authentication failures.
- Application downtime.

Production stability and data integrity are more important than architectural elegance.

## 4. Fixed Architecture Decisions

The following decisions have already been made and must be respected.

### 4.1 Backend

Continue using Cloudflare Workers as the backend runtime.

Do not migrate to:

- Dedicated VPS.
- Java Spring Boot backend.
- Golang backend.
- Express.js server.
- NestJS server.
- Separate traditional backend infrastructure.
- Microservices architecture.

Cloudflare Workers must remain the primary backend.

### 4.2 Database

Notion remains the production source of truth for its existing data until each entity group's approved cutover. Cloudflare D1 is the selected relational target, starting with one database and an isolated read-only pilot. Existing KV serves cache, sessions, configuration, and legacy compatibility. Evaluate persistent KV business data for D1.

Do not introduce or migrate to:

- PostgreSQL.
- MySQL.
- MongoDB.
- Supabase.
- Firebase.
- External relational databases.
- External NoSQL databases.

Optimize existing Notion and KV access independently of D1. Use the [active modernization roadmap](assessments/codebase-modernization/08-IMPLEMENTATION-ROADMAP.md) for staged approval, parity, quota and recovery gates.

Preserve the existing Notion workspace, database schemas, data source identifiers, property names, and select options.

Do not modify the existing Notion database structure without explicit approval.

### 4.3 Cloudflare KV

Continue using the existing Cloudflare KV namespace where appropriate.

KV may continue to support:

- Sessions.
- Application configuration.
- Cache.
- Existing notification data.
- Existing project-related data.
- Existing legacy operational data.

Do not introduce KV as a new primary business database.

Do not automatically migrate existing KV business data to Notion.

First identify all existing business data stored exclusively in KV.

Document:

- Current data structures.
- Key naming conventions.
- Read and write behavior.
- Data dependencies.
- Concurrency risks.
- Backup mechanisms.
- Potential future migration to Notion.

Preserve existing KV data structures until a separate migration plan is explicitly approved.

Do not delete or overwrite existing production KV data.

### 4.4 Frontend

Preserve the existing frontend implementation.

Do not perform a full migration to:

- React.
- Next.js.
- Vue.
- Angular.
- Other frontend frameworks.

Frontend source files may be extracted, reorganized, and modularized incrementally.

Use Workers Static Assets where appropriate to avoid unnecessary Worker invocations.

### 4.5 Architecture

The target architecture is a Modular Monolith.

Use practical Clean Architecture principles without unnecessary abstraction.

The application should remain deployable through Cloudflare Workers.

TypeScript and Hono may be evaluated as optional incremental improvements, but they are not mandatory for emergency stabilization.

Do not introduce new frameworks or dependencies without approval.

### 4.6 Infrastructure Cost

Prioritize the existing free infrastructure.

Do not enable paid services or upgrade Cloudflare plans without explicit approval.

If the existing free plan cannot safely support the workload, report the evidence and available options instead of silently enabling paid services.

## 5. Primary Objectives

Prioritize the following objectives in order:

1. Maintain production stability.
2. Protect existing production data.
3. Prepare the application for 28 additional volunteers.
4. Reduce unnecessary Cloudflare Worker Requests.
5. Reduce unnecessary KV Reads and Writes.
6. Reduce unnecessary Notion API calls.
7. Reduce unnecessary Google and Zoom API calls.
8. Improve application responsiveness.
9. Improve code readability.
10. Improve maintainability.
11. Establish clear module boundaries.
12. Improve automated testing.
13. Support future application growth.
14. Minimize infrastructure and operational costs.

Do not perform architectural changes that introduce unnecessary production risk.

## 6. Non-Negotiable Product Constraints

Throughout the entire refactoring process:

- Preserve all existing UI designs.
- Preserve styling, layout, colors, typography, and visual identity.
- Preserve existing features.
- Preserve existing business logic.
- Preserve existing API contracts.
- Preserve existing public URLs.
- Preserve Google OAuth behavior.
- Preserve session behavior.
- Preserve role-based access controls.
- Preserve project-level permissions.
- Preserve existing admin access restrictions.
- Preserve coordinator-only visibility of MC feature identifiers.
- Preserve feature identifiers such as [MC-U02].
- Preserve the existing impersonation or "Lihat sebagai" behavior.
- Preserve the global email notification switch.
- Preserve existing Zoom integration.
- Preserve Google Calendar synchronization.
- Preserve Google Drive integration.
- Preserve PWA behavior.
- Preserve existing scheduled job behavior.
- Preserve existing Notion database schemas.
- Preserve existing KV data formats.
- Preserve existing owner workflows.
- Preserve existing Notion-based feature documentation.
- Do not activate deferred finance or activity features.
- Do not expose credentials or secrets.
- Do not perform destructive operations.
- Do not deploy to production without explicit approval.
- Do not overwrite unrelated changes.
- Do not remove legacy functionality without verifying its usage.

Any proposed change to notification freshness, cache freshness, online presence, or synchronization behavior must be explicitly documented.

## 7. Phase 0 — Comprehensive Read-Only Audit

Start with a comprehensive read-only audit.

Do not modify application source code during this phase.

### 7.1 Current Architecture Audit

Identify:

- Current frontend architecture.
- Current backend architecture.
- Application entry points.
- Routing mechanisms.
- Authentication.
- Authorization.
- Role-based access control.
- Project-level access control.
- Notion integration.
- KV integration.
- Google integrations.
- Zoom integration.
- Scheduled jobs.
- Build process.
- Deployment process.
- Caching mechanisms.
- Testing infrastructure.

Determine whether frontend assets are still embedded in the Worker or already served through Workers Static Assets.

Identify which files are source files and which files are generated build artifacts.

Do not modify generated artifacts as the primary development workflow.

Provide the current architecture using a Mermaid diagram.

### 7.2 Data Source Audit

Create a data ownership matrix for all major application domains.

Include:

- Users.
- Roles.
- Volunteers.
- Projects.
- Project members.
- Tasks.
- Task assignments.
- Daily check-ins.
- Attendance.
- Notifications.
- Approvals.
- Meetings.
- Agenda.
- Documents.
- Certificates.
- Activity logs.
- Configuration.
- Public landing content.

For each domain, identify:

- Current source of truth.
- Notion database or data source.
- KV keys and prefixes.
- External API dependencies.
- Read operations.
- Write operations.
- Existing caching behavior.
- Potential consistency issues.

Clearly distinguish business data stored in Notion from legacy business data stored exclusively in KV.

Do not migrate any data during this phase.

### 7.3 Cloudflare Resource Consumption Audit

Inspect all code paths that may consume:

- Worker Requests.
- Worker CPU time.
- Worker subrequests.
- KV Reads.
- KV Writes.
- KV Deletes.
- KV List operations.
- Scheduled Worker invocations.

Pay special attention to:

- Static asset requests.
- Notification polling.
- Online presence.
- Heartbeat requests.
- Usage tracking.
- Session validation.
- Dashboard initialization.
- Daily check-ins.
- Project updates.
- Task updates.
- Public landing pages.
- Image proxies.
- Google Drive file access.
- Scheduled jobs.
- Cache refresh operations.
- Health checks.
- Error logging.

Inspect relevant endpoints, including but not limited to:

- /api/notif
- /api/me
- /api/dashboard
- /api/usage
- /api/public/landing
- /media/foto/\*
- /api/projects
- /api/mc25/mine

Inspect relevant KV keys and prefixes, including:

- seen:
- use:
- notif:
- ci:
- cirec:
- proj:
- projidx
- health
- errors
- landing_cache_v3

Verify actual implementation details.

For every finding, provide:

- Feature name.
- File path.
- Line number.
- Current behavior.
- Trigger frequency.
- Root cause.
- Affected Cloudflare resource.
- Estimated resource consumption.
- Proposed optimization.
- Expected savings.
- Regression risk.

Clearly distinguish confirmed findings from assumptions.

Do not claim verified production savings without production metrics.

### 7.4 Frontend Request Audit

Inspect all frontend network requests.

Identify:

- Duplicate API calls.
- Unnecessary startup requests.
- Unnecessary polling.
- Duplicate polling timers.
- Requests from hidden browser tabs.
- Requests from inactive pages.
- Requests from collapsed components.
- Repeated requests during navigation.
- Missing request deduplication.
- Missing cache expiration.
- Missing cache invalidation.
- Inefficient retry behavior.
- Unnecessary requests after successful mutations.
- Multiple browser tabs requesting identical data.

Determine which requests can be:

- Removed.
- Deferred.
- Cached.
- Deduplicated.
- Throttled.
- Debounced.
- Loaded on demand.
- Cancelled when no longer needed.
- Combined when appropriate.

Do not combine unrelated endpoints into oversized responses merely to reduce request counts.

### 7.5 Notion API Performance Audit

Apply these objectives to data groups that remain authoritative in Notion.

Therefore, optimizing Notion access is a critical requirement.

Inspect the complete Notion integration.

Identify:

- Repeated queries.
- N+1 request patterns.
- Full database scans.
- Unnecessary page retrieval.
- Unnecessary block retrieval.
- Missing server-side filtering.
- Missing pagination.
- Inefficient sorting.
- Repeated requests for unchanged data.
- Repeated database metadata requests.
- Duplicate concurrent queries.
- Missing cache mechanisms.
- Cache stampedes.
- Inefficient retry behavior.
- Incorrect handling of HTTP 429.
- Excessive parallel requests.
- Unnecessary write operations.

Verify the actual Notion API version and supported query capabilities.

Evaluate the following improvements:

1. Centralized Notion API client.
2. Reusable Notion repository implementations.
3. Appropriate query filtering.
4. Appropriate pagination.
5. Property selection where supported.
6. Request deduplication.
7. In-flight request coalescing.
8. Cache reuse.
9. Cache invalidation after mutations.
10. Configurable cache TTL.
11. Bounded request concurrency.
12. Respecting Retry-After headers.
13. Bounded exponential backoff with jitter.
14. Appropriate timeout handling.
15. Consistent error handling.
16. Safe retry policies for write operations.

Do not assume that an in-memory rate limiter provides global coordination across Cloudflare Worker isolates.

If global coordination is required, explain the limitation and propose a solution separately.

Do not blindly retry non-idempotent Notion mutations.

Do not use aggressive caching for authorization decisions or data that requires immediate consistency.

Do not introduce excessive KV writes merely to reduce Notion API calls.

Balance Notion API efficiency against Cloudflare resource consumption.

### 7.6 Google and Zoom Integration Audit

Inspect all integrations with:

- Google OAuth.
- Google Drive.
- Google Calendar.
- Gmail.
- Google Forms.
- Zoom.

Identify:

- Repeated API calls.
- Repeated token refresh operations.
- Missing token reuse.
- Unnecessary synchronization.
- Full data scans.
- Missing pagination.
- Missing caching.
- Excessive retry behavior.
- Duplicate meeting creation.
- Duplicate email delivery.
- Unnecessary background jobs.

Preserve existing integration behavior and owner requirements.

### 7.7 Concurrency and Data Integrity Audit

This is a critical requirement.

The application will be used by multiple volunteers concurrently.

Inspect all operations that modify:

- Projects.
- Project members.
- Task assignments.
- Task statuses.
- Daily check-ins.
- Notifications.
- Attendance.
- Documents.
- Approvals.
- Meetings.

Identify potential:

- Lost updates.
- Race conditions.
- Duplicate submissions.
- Duplicate records.
- Conflicting writes.
- Stale reads.
- Partial updates.
- Unauthorized modifications.

Inspect shared KV read-modify-write operations.

Determine whether multiple users updating different tasks can accidentally overwrite each other's changes.

Inspect concurrent Notion mutations and determine whether unrelated property updates can be safely isolated.

Evaluate:

- Idempotency.
- Duplicate submission prevention.
- Narrow property updates.
- Appropriate request serialization.
- Conflict detection where supported.
- Safe mutation retry behavior.
- Existing locking mechanisms.

Do not treat KV as a strongly consistent database.

Do not implement an unreliable distributed lock using KV.

Do not assume Notion provides relational transactions or atomic compare-and-swap operations.

If a critical concurrency problem cannot be solved reliably within the approved infrastructure, clearly report the limitation and propose the safest available mitigation.

Do not introduce a new database as an automatic solution.

### 7.8 Code Quality Audit

Identify:

- Large files.
- Large functions.
- Unclear function names.
- Duplicate logic.
- Dead code.
- Unused integrations.
- Global mutable state.
- Hardcoded configuration.
- Tight coupling.
- Circular dependencies.
- Inconsistent error handling.
- Inconsistent naming conventions.
- Missing input validation.
- Missing type safety.
- Business logic inside route handlers.
- Direct external API calls from unrelated modules.
- Difficult-to-test functions.
- Excessive complexity.

Separate issues that affect runtime performance from issues that primarily affect maintainability.

Do not claim that splitting source files alone reduces Worker Requests.

## 8. Phase 1 — Emergency Stabilization Before Onboarding

Based on the audit, propose the smallest independently deployable improvements.

Prioritize high-impact, low-risk changes.

### 8.1 Static Assets Optimization

If static assets are still served through Worker execution:

- Extract existing HTML, CSS, and JavaScript into source files.
- Extract approved public logos, icons, and images.
- Configure Workers Static Assets.
- Ensure matching static asset requests bypass Worker execution.
- Preserve API routing.
- Preserve authentication routing.
- Preserve public routes.
- Preserve existing security headers.
- Preserve OAuth callbacks.
- Preserve service worker behavior.
- Preserve PWA functionality.
- Preserve existing UI and styling.

Do not expose private files or user-specific data as public static assets.

Verify actual asset routing behavior using the current Wrangler configuration.

### 8.2 Notification Polling Optimization

Evaluate reducing notification polling from two minutes to ten minutes.

Implement or propose:

- A single polling timer per relevant tab or session context.
- One in-flight request for the same notification data.
- No polling while the browser tab is hidden.
- Reuse of fresh responses.
- Manual refresh when opening the notification bell.
- Appropriate refresh when returning to an active tab.
- Cache invalidation after notification mutations.
- Cross-tab coordination where practical.

Document changes to notification freshness.

Do not remove notification functionality.

### 8.3 Heartbeat and Usage Tracking Optimization

Audit all online presence and usage tracking features.

Identify whether they generate excessive:

- Worker Requests.
- KV Reads.
- KV Writes.
- Notion API calls.

Evaluate:

- Longer heartbeat intervals.
- Throttling.
- Activity-based tracking.
- Reusing existing requests where appropriate.
- Avoiding writes when data has not changed.
- Avoiding unnecessary background requests.

Do not disable existing features without approval.

### 8.4 Dashboard Optimization

Evaluate:

- Lazy loading.
- On-demand fetching.
- Request deduplication.
- Browser-side caching.
- Lightweight dashboard summaries.
- Pagination.
- Avoiding unnecessary dashboard initialization.
- Loading collapsed sections only when opened.
- Avoiding full dashboard requests solely to render sidebar badges.

Preserve existing UI and data access permissions.

### 8.5 Public Landing Optimization

Evaluate whether public visitors unnecessarily trigger authenticated API requests.

Reduce unnecessary session checks where safe.

Preserve:

- Public landing page behavior.
- Existing login flow.
- Existing member navigation.
- Existing public URLs.
- Existing deep links.
- Existing authorization behavior.

### 8.6 Notion Request Optimization

Prioritize confirmed excessive Notion API usage.

Apply approved improvements to:

- Duplicate queries.
- N+1 patterns.
- Unnecessary full scans.
- Query filtering.
- Pagination.
- Request concurrency.
- Cache reuse.
- Cache invalidation.
- Retry handling.

Preserve Notion as the primary database.

Do not modify Notion schemas or migrate data.

### 8.7 KV Optimization

Identify unnecessary KV operations.

Pay special attention to:

- Usage tracking.
- Online presence.
- Health checks.
- Error logging.
- Cache refresh.
- Repeated unchanged data.
- Notification updates.
- Scheduled jobs.

Avoid unnecessary writes without compromising data integrity.

Do not silently drop critical writes.

Do not move all cached responses into KV without evaluating the resulting KV usage.

### 8.8 Scheduled Job Optimization

Audit hourly, daily, and backup jobs.

Identify:

- Repeated full scans.
- Unnecessary synchronization.
- Unchanged data being rewritten.
- Duplicate processing.
- Excessive API calls.
- Overlapping job executions.
- Excessive health-check writes.

Preserve reminder timing, Zoom synchronization, Calendar synchronization, email behavior, and backup functionality.

Do not change cron schedules without explicit approval.

## 9. Phase 2 — Resource Budget and Load Simulation

Estimate application resource consumption for:

- 28 additional volunteers.
- Existing members.
- One-hour concurrent onboarding.
- Six hours of normal daily usage.
- Multiple browser tabs.
- Concurrent dashboard access.
- Concurrent project access.
- Concurrent task updates.
- Daily check-ins.
- Notification polling.
- Background jobs.

Calculate separately:

- Worker Requests.
- Worker CPU usage where measurable.
- KV Reads.
- KV Writes.
- Notion API calls.
- Google API calls.
- Zoom API calls.

Use actual code behavior where available.

Clearly document assumptions.

Identify the most likely bottleneck.

Estimate before-and-after resource consumption for each optimization.

Verify current provider limits using official documentation when available.

Do not guarantee that the free plan is sufficient without production metrics.

Do not perform load tests against production.

Use isolated test environments and mocked external integrations.

## 10. Phase 3 — Target Modular Architecture

After emergency stabilization, propose an incremental modular monolith refactoring strategy.

The target architecture must retain:

- Cloudflare Workers.
- Notion as the primary database.
- Existing Cloudflare KV.
- Google integrations.
- Zoom integrations.
- Existing frontend functionality.

Separate frontend source code from backend source code.

Organize backend modules by business domain.

Suggested modules:

- auth
- users
- volunteers
- projects
- tasks
- attendance
- notifications
- dashboard
- approvals
- documents
- meetings
- calendar
- certificates
- landing
- admin

Separate infrastructure integrations into:

- Notion API client.
- Notion repositories.
- KV client.
- KV repositories.
- Google OAuth adapter.
- Google Drive adapter.
- Gmail adapter.
- Google Calendar adapter.
- Zoom adapter.
- Cache adapter.

Separate cross-cutting concerns into:

- Authentication middleware.
- Authorization middleware.
- Error handling.
- Input validation.
- Logging.
- Configuration.
- Shared utilities.

Separate scheduled jobs into dedicated modules.

Use practical Clean Architecture principles:

- Separation of concerns.
- Single responsibility.
- Dependency inversion.
- Repository pattern.
- Service layer.
- Use cases.
- DTOs.
- Input validation.
- Centralized error handling.
- Testable business logic.

For complex business modules, consider:

- domain/
- application/
- infrastructure/
- presentation/

For simple modules, use a simpler structure.

Avoid unnecessary interfaces, classes, wrappers, and abstraction layers.

Do not introduce a generic ORM for Notion unless a demonstrated requirement justifies it.

Do not perform a full rewrite.

## 11. Phase 4 — Centralized Notion Data Access Layer

Design a maintainable Notion data access layer.

The desired dependency flow is:

Route → Controller → Service or Use Case → Repository → Notion API Client

Business logic must not depend directly on raw Notion HTTP responses.

Evaluate appropriate separation between:

- Notion HTTP client.
- Notion authentication.
- Notion request policy.
- Notion query builder.
- Notion pagination.
- Notion error handling.
- Notion response mapping.
- Domain-specific repositories.
- Cache policies.

Suggested repository examples:

- NotionUserRepository.
- NotionVolunteerRepository.
- NotionTaskRepository.
- NotionApprovalRepository.
- NotionAttendanceRepository.
- NotionActivityRepository.

Only create Notion repositories for domains that actually use Notion.

Preserve KV repository implementations for existing KV-backed domains.

Do not silently move data between Notion and KV.

Repository implementations should:

- Preserve existing data mappings.
- Preserve exact Notion property names.
- Preserve existing database identifiers and overrides.
- Preserve pagination behavior.
- Preserve authorization boundaries.
- Minimize unnecessary API requests.
- Handle rate limits consistently.
- Be independently testable.

Centralize reusable integration logic without creating a single oversized service file.

## 12. Phase 5 — Caching Strategy

Design a resource-efficient caching strategy using existing infrastructure.

Evaluate the appropriate use of:

- Browser memory cache.
- Browser HTTP cache.
- Session-scoped frontend cache.
- Worker in-memory cache.
- Cloudflare Cache API.
- Existing Cloudflare KV cache.

For each cached resource, define:

- Cache key.
- Cache scope.
- Cache TTL.
- Source of truth.
- Invalidation trigger.
- Freshness requirement.
- Security considerations.
- Expected resource savings.
- Failure behavior.

Cache keys for private data must respect:

- User identity.
- Session context.
- Role.
- Division.
- Project permissions.
- Impersonation context.

Never expose private dashboard data through a shared public cache.

Invalidate relevant cache entries after successful mutations.

Do not cache errors as successful responses.

Do not rely on Worker isolate memory for durable or globally consistent state.

Use stale-while-revalidate only where stale data is acceptable.

Avoid unnecessary cache refresh writes.

## 13. Phase 6 — Development and Deployment Improvements

Evaluate and propose improvements for:

- Private Git repository.
- Version control.
- Small task-specific branches.
- Wrangler configuration.
- Local development.
- Environment variables.
- Secret management.
- Staging environment.
- Production environment.
- Isolated staging KV namespaces.
- Mocked Notion integration.
- Mocked Google integration.
- Mocked Zoom integration.
- Automated testing.
- CI/CD where appropriate.
- Deployment documentation.
- Rollback procedures.

Do not use production resources for automated tests.

Staging must not accidentally:

- Modify production Notion data.
- Modify production KV data.
- Send real emails.
- Create real Zoom meetings.
- Modify production Calendar events.
- Execute production scheduled jobs.

Preserve the existing owner's ability to operate the application.

Do not commit secrets, production backups, access tokens, or private user data into Git.

## 14. Testing Requirements

Create a regression testing strategy covering:

- Google OAuth login.
- Logout.
- Session expiration.
- Coordinator access.
- Pembina access.
- PIC access.
- Staff access.
- Volunteer access.
- Project-level permissions.
- Impersonation behavior.
- Dashboard initialization.
- Project access.
- Task assignment.
- Task status updates.
- Concurrent task modifications.
- Daily check-ins.
- Notifications.
- Document uploads.
- Google Drive integration.
- Zoom meeting management.
- Google Calendar synchronization.
- Public landing pages.
- Public registration.
- Invitation links.
- Certificate verification.
- Admin settings.
- Global email notification switch.
- Scheduled jobs.
- PWA functionality.

Create characterization tests before extracting legacy modules.

Where appropriate, evaluate:

- Existing test scripts.
- Vitest.
- Miniflare.
- Wrangler local development.
- Playwright.

Do not introduce testing dependencies without approval.

For performance-related changes, compare request counts before and after implementation.

For concurrency-related changes, verify that simultaneous operations do not silently overwrite unrelated data.

Clearly report failed and unverified scenarios.

## 15. Required Documentation

Maintain the following project documentation after approval:

- docs/AUDIT_REPORT.md
- docs/IMPLEMENTATION_PLAN.md
- docs/ARCHITECTURE.md
- docs/PROGRESS.md
- docs/DECISIONS.md
- docs/TEST_REPORT.md
- docs/RESOURCE_BUDGET.md
- docs/NOTION_INTEGRATION.md

The documentation must be concise, accurate, and updated incrementally.

Do not duplicate large amounts of information across multiple files.

Record:

- Confirmed findings.
- Approved decisions.
- Implementation status.
- Modified files.
- Test results.
- Remaining risks.
- Known limitations.
- Current blockers.
- Next approved action.

Preserve the existing CLAUDE.md and owner requirements.

## 16. Required Audit Deliverables

During the initial audit, provide:

1. Executive summary.
2. Current architecture diagram.
3. Current codebase structure.
4. Critical production risks.
5. Data source ownership matrix.
6. Cloudflare resource consumption audit.
7. Frontend request audit.
8. KV read/write audit.
9. Notion API performance audit.
10. Google and Zoom integration audit.
11. Concurrency and data integrity analysis.
12. Resource usage simulation for 28 additional volunteers.
13. Emergency stabilization plan.
14. Recommended target architecture.
15. Recommended folder structure.
16. Notion optimization strategy.
17. Caching strategy.
18. Incremental refactoring roadmap.
19. Regression testing plan.
20. Deployment and rollback strategy.

For each recommendation, include:

- Priority.
- Relevant file paths and line numbers.
- Confirmed problem.
- Proposed solution.
- Expected benefit.
- Estimated resource savings.
- Implementation effort.
- Regression risk.
- Dependencies.
- Acceptance criteria.
- Testing strategy.
- Rollback strategy.

Classify recommendations as:

- P0 — Critical before onboarding.
- P1 — High-priority optimization.
- P2 — Architectural refactoring after onboarding.
- P3 — Long-term improvement.

Also classify each recommendation as:

- MUST DO BEFORE MONDAY.
- SHOULD DO AFTER ONBOARDING.
- OPTIONAL LONG-TERM IMPROVEMENT.
- NOT RECOMMENDED.

## 17. Implementation Workflow

After the audit has been reviewed and approved:

1. Inspect the relevant source code.
2. Review existing project documentation.
3. Review current Git status.
4. Explain the proposed implementation.
5. Identify files to be modified.
6. Identify potential regressions.
7. Establish baseline behavior.
8. Implement only the approved scope.
9. Run relevant tests.
10. Review the complete diff.
11. Compare behavior before and after.
12. Document test results.
13. Document remaining risks.
14. Provide rollback instructions.
15. Update docs/PROGRESS.md.
16. Wait for approval before continuing.

Do not perform multiple major architectural changes simultaneously.

Do not modify unrelated modules.

Do not automatically continue to the next phase.

Do not deploy to production without explicit approval.

## 18. Communication Requirements

Communicate with me in Bahasa Indonesia.

Use English for source code, function names, technical identifiers, and code comments where appropriate.

Be specific and evidence-based.

Do not provide generic recommendations without inspecting the actual codebase.

Clearly distinguish:

- Confirmed findings.
- Assumptions.
- Potential risks.
- Recommended improvements.
- Verified test results.
- Unverified information.
- Current limitations.

If production metrics are unavailable, explain exactly which metrics or screenshots I need to provide.

If an approved infrastructure constraint prevents a reliable solution, report it instead of hiding the limitation.

## 19. Definition of Success

The refactoring is successful when:

- Existing features continue to work.
- Existing UI and styling remain unchanged.
- Existing authorization rules remain intact.
- Existing production data remains safe.
- Notion remains authoritative for its existing data groups until an explicitly approved cutover.
- No new database is introduced.
- Cloudflare Workers remains the backend.
- Unnecessary Worker Requests are reduced.
- Unnecessary KV Reads and Writes are reduced.
- Unnecessary Notion API calls are reduced.
- External API usage is more efficient.
- Application performance improves where measurable.
- Source code becomes easier to understand.
- Modules have clear responsibilities.
- Integration logic becomes reusable.
- Automated testing becomes easier.
- Deployment and rollback become safer.
- The application is better prepared for additional volunteers.

## 20. Initial Execution Instruction

START WITH PHASE 0 ONLY.

Perform a comprehensive read-only audit of the current repository.

Prioritize emergency stabilization for the onboarding of 28 additional volunteers.

Do not:

- Modify application source code.
- Install dependencies.
- Change configurations.
- Create production resources.
- Modify Notion databases.
- Modify KV data.
- Introduce new databases.
- Migrate infrastructure.
- Deploy

---

## Status addendum (16 Dec 2026, REC-02E)

This plan is unchanged. Current state and continuation order are in `docs/HANDOVER.md`:

1. Restore collaboration safeguards (branch ruleset, independent review).
2. Independent review of PR #77 and applicable browser UAT.
3. SEC-A (SEC-04 to SEC-06), then SEC-B (SEC-01 to SEC-03).
4. Release readiness assessment.
5. Resume ARCH-03A (checkpoint `e7311310`, review status REQUEST CHANGES) and later Clean Architecture milestones.
6. Performance optimization based on measured evidence only.

Deployment remains HOLD; a merge to `main` is not a deployment approval.
