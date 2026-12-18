# Analytics and measurement for gwhyyy.com

This folder defines how the portfolio measures traffic and inquiries, what it stores, and how the weekly report and shared exception alerts are operated. The public site uses its own SQLite store (`page_views`, `events`, `contacts`). It does not load a third-party browser analytics SDK, session replay, heatmap, or error-reporting SDK.

## Issue map

| Issue | Topic | Source / definition |
| --- | --- | --- |
| #1 | Separate analytics by product and environment | [events-and-attribution.md](events-and-attribution.md), `lib/analytics.ts`, `lib/db.ts` |
| #2 | Portfolio visitor-to-contact funnel | [events-and-attribution.md](events-and-attribution.md), `/api/analytics?days=`, dashboard funnel |
| #3 | Internal and test traffic filtering | [events-and-attribution.md](events-and-attribution.md), `recordPageView`, production filter |
| #4 | Shared backend exception alerts and ownership | [alerts-and-ownership.md](alerts-and-ownership.md) |
| #5 | Contact form success and failure outcomes | [contact-outcomes.md](contact-outcomes.md), `app/api/contact/route.ts` |
| #6 | Campaign attribution and UTM conventions | [events-and-attribution.md](events-and-attribution.md), `lib/attribution.ts`, `PageTracker` |
| #7 | Weekly analytics report by product | [weekly-report.md](weekly-report.md), `lib/weekly-report.ts`, `/api/analytics/weekly` |
| #8 | Revenue analytics for a future monetization launch | [revenue-events.md](revenue-events.md), schema and synthetic samples |
| #9 | Analytics privacy and sensitive-data audit | [privacy-and-retention.md](privacy-and-retention.md) |

## Operating rules

- Keep event names stable. Add new names instead of renaming existing ones; consumers rely on `inquiry_start`, `cta_contact_click`, `inquiry_submitted`, and the `inquiry_failed:*` family.
- Counts are events or page views, not unique people. Never label an event count as users or affected customers.
- The production dashboard reads only rows where `product = 'gwhyyy' AND environment = 'production'`. Do not remove that predicate without an explicit review; tests pin the filter behavior.
- No credentials, form fields, email addresses, message bodies, or raw server errors belong in analytics rows, reports, or public issues.
- New analytics environment variables: set `ANALYTICS_ENV` only in deployment configuration when a non-production deployment needs an explicit label (`staging`, `development`, or `test`); browsers cannot set it.
