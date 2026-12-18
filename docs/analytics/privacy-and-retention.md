# Analytics privacy and retention audit

Audited surfaces in this repository: public site pages, `PageTracker`, `ContactForm`, `/api/track`, `/api/contact`, and the admin analytics dashboard. The site does not include PostHog, GA4, session replay, heatmaps, or an error-tracking SDK in the page bundle; only the first-party endpoints below receive events.

## What is stored

`page_views` (public page views):

| Column | Stored value |
| --- | --- |
| `path` | Public path only; query string and fragment removed; max 500 chars. |
| `referrer` | External origin + pathname only (query/fragment removed); internal paths for inquiry outcomes; max 500 chars. |
| `product` | `gwhyyy` or `unknown`, derived from the request host. |
| `environment` | `production`, `staging`, `development`, or `test`, derived on the server. |
| `utm_source`, `utm_medium`, `utm_campaign` | Allowlisted tokens or `unknown`; never arbitrary query strings. |
| `created_at` | SQLite timestamp. |
| `country` | Legacy column; not written by current tracking code. |

`events` stores only a name (validated `^[a-z0-9_:-]{1,100}$`), the same path/referrer/product/environment/UTM fields, and `created_at`.

`rate_limits` stores a SHA-256 hash of the client IP as the rate-limit key plus counters; it is not joined to analytics. `contacts` is the separate inquiry store with its own notice at `/privacy`; its IP hash is truncated and only used for rate limiting/duplicate protection.

## What is not collected

- No form values, names, email addresses, company names, project descriptions, or message bodies in analytics.
- No raw IP addresses or user agents in `page_views`/`events`; no cookies for analytics.
- No raw server error text or stack traces. `inquiry_failed:*` uses only three normalized categories.
- No arbitrary `data-track` metadata beyond the event name; unknown extra body fields are ignored.
- No admin dashboard or login traffic: the client skips those paths and the server rejects them.

## Consent and minimization

- Do Not Track (`navigator.doNotTrack === "1"`) stops `PageTracker` and `ContactForm` from sending client events.
- Attribution lives in `sessionStorage` for the tab session only, and only for the three allowlisted UTM fields.
- The contact form sends field values only to `/api/contact` where they are needed to answer the inquiry; analytics outcomes use a separate fixed event name and never include those values.
- Bot/honeypot submissions are absorbed without analytics or contact writes.

## Masking and privacy validation

`tests/analytics-issues.test.ts` exercises the sanitizers with hostile examples: an email in a page query string, a token in a referrer query, an out-of-allowlist UTM source/medium, and an invalid campaign value. Expected results: paths and referrers lose query/fragment, invalid tokens become `unknown` or empty, and no contact-like text reaches an outcome event. A local isolated-database request check covers successful, duplicate, and validation-failed contact outcomes without touching production.

## Retention settings

- Dashboard reporting windows are 7, 30, and 90 days (`/api/analytics`); daily view chart and popular pages use 14/30 days.
- `page_views` and `events` are retained in the SQLite database until an operator deletes them; there is no automatic expiry job configured in this repository. `rate_limits` rows are replaced as their one-hour windows roll over.
- `contacts` retention and deletion requests are handled under the privacy notice at `/privacy`.

## Known gaps and owners

- Account-level confirmation of third-party consent/retention settings is outside this repository; this audit verifies the site code only. Owner for follow-up: Mohamed Anas Fikhi (work@gwhyyy.com).
- If an analytics SDK, replay tool, or error reporter is added later, this document and the privacy page must be updated before launch.
