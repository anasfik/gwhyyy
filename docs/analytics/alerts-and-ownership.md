# Shared backend exception alerts and ownership

Status: policy and routing definition. PostHog alert rules are account configuration and are not applied by application code; this repository has no PostHog or alerting credentials. The alert procedure below is the required configuration once account access is available. Do not paste stack traces, tokens, production values, or customer data into public issues.

## Ownership

| Surface | Service / group | Primary owner | Contact / escalation | Runbook |
| --- | --- | --- | --- | --- |
| gwhyyy.com | Static site, `/api/*`, admin dashboard | Mohamed Anas Fikhi | work@gwhyyy.com | This folder; container logs on the gwhyyy host |
| reqistry.dev / api.reqistry.dev / docs / MCP | Reqistry API, admin, worker, MCP | Mohamed Anas Fikhi | work@gwhyyy.com | Reqistry backend `AGENTS.md` and handoff ledger |
| flutterguard.dev | FlutterGuard website and API routes present on the site | Mohamed Anas Fikhi | work@gwhyyy.com | FlutterGuard repo README and docs |
| FlutterGuard app / CLI / engine | Shared JVM engine and Android app | Mohamed Anas Fikhi | work@gwhyyy.com | FlutterGuard repo README / methodology docs |

If a second owner is added, record the name here and in the relevant repo; until then the single owner is the routing contact. For any alert, the first action is to acknowledge ownership and state which surface/service is affected in the private tracker.

## What is an actionable exception

- Alert on uncaught server exceptions, failed background jobs, and HTTP 5xx responses from production services.
- Do not alert on expected 4xx validation responses or rate-limit 429 responses. They belong to product metrics, not error alerts. The Reqistry API error handler only reports 5xx to PostHog; keep that boundary in any new service.
- Group by `product + service + environment + fingerprint` so one root cause is one group. Keep environments separate; a staging group never pages as production.
- Never use stack traces or raw production values as notification or public-issue content. The private error event holds the stack; the alert and issue carry the group ID, service, first/last seen, and event count.

## Thresholds and severity

| Severity | Rule | Route |
| --- | --- | --- |
| P1 — page owner | New production 5xx group with at least 5 error events in 15 minutes, or any production 5xx group at 25+ events in 15 minutes | Notify primary owner (email/chat available to the team). |
| P2 — digest | Production group with any events below P1, or a first-seen staging group | Daily/weekly review; no page. |
| Suppressed | Same group already notified in the last 60 minutes | Count continues; no new notification. A single recovery notice is allowed when the group stops. |

Counts in an alert are exception events, not users. Never write "N users affected" unless a verified distinct-person count exists; use "N error events from the service" and state the observation window. The two units are different and must stay separate in every alert and report.

## Synthetic verification procedure

Before relying on the rules, test the notification path with a synthetic group in staging (never production customer data):

1. Define a synthetic group `synthetic-<surface>-alert-test` and set it as actionable in staging.
2. Emit the synthetic event once; confirm exactly one notification reaches the owner route and shows the group ID and an event count of 1.
3. Emit the same group again within 60 minutes; confirm the second notification is suppressed while the count increases.
4. Emit after the suppression window; confirm a new notification appears. Mark the synthetic events resolved and record the notification screenshots/IDs in the private tracker.

The gwhyyy static site currently has no exception-reporting SDK; its Next.js server logs to stdout/stderr. If an exception reporter is added, it must follow the same grouping, 5xx-only, ownership, and privacy rules. The alert configuration itself (thresholds above) must be created in PostHog by the account owner; it is not executed by this repository's code.
