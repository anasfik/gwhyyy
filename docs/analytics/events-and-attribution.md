# Events, funnel, filtering, and UTM attribution

## Product and environment properties

Every new `page_views` and `events` row carries `product` and `environment`.

- `product` comes from the request host: `gwhyyy.com` and `www.gwhyyy.com` are `gwhyyy`; any other host is `unknown`. It is never read from a browser field.
- `environment` comes from the server deployment: `ANALYTICS_ENV` when it is one of `production`, `staging`, `development`, or `test`; otherwise `NODE_ENV=production` means `production`, `NODE_ENV=test` means `test`, and everything else is `development`.
- Legacy rows are migrated with defaults `gwhyyy` / `production`. Existing history is treated as production portfolio traffic and is not relabeled after the fact; historical rows have empty UTM columns. If older non-production traffic existed, it cannot be separated retroactively — this is the documented legacy limitation.
- Rollback: the dashboard filter is the single predicate `product = 'gwhyyy' AND environment = 'production'` in `app/api/analytics/route.ts`, `lib/analytics.ts` (`buildFunnel`), and `lib/weekly-report.ts`. Removing that predicate after review restores the old unfiltered view; non-production rows remain available for comparison.

## Event taxonomy

| Name | Where it is emitted | Meaning |
| --- | --- | --- |
| page view (no `event` field) | `PageTracker` on route change | One public page render; admin and login pages are skipped. |
| `cta_contact_click` | `PageTracker` delegated click | Click on a contact link (`/contact`, `/contact?...`, `#contact`). |
| `cta_calendly_click` | `PageTracker` | Click on a Calendly link. |
| `email_click`, `github_click`, `linkedin_click` | `PageTracker` | Click on the corresponding outbound link. |
| `resume_view`, `service_view:<slug>`, `outbound:<hostname>` | `PageTracker` | Navigation to resume, service page, or an external host. |
| explicit `data-track` value | `PageTracker` | Value supplied by a page element (`project_external:<slug>`, `service_cta:<slug>`, etc.). |
| `inquiry_start` | `ContactForm` | First edit in a contact form session. |
| `inquiry_service:mobile-development`, `inquiry_service:ai-solutions`, `inquiry_service:not-sure` | `ContactForm` | Initial preselected service on first edit, or an explicit service change. Only configured service IDs; no form text. |
| `inquiry_submit` | `ContactForm` | A submit attempt; repeated on retry. |
| `inquiry_submitted` | `/api/contact` server | One accepted new inquiry; written once after the contact row is persisted. |
| `inquiry_duplicate` | `/api/contact` server | Retry using an already stored `submissionId`. |
| `inquiry_failed:bad_request`, `inquiry_failed:validation`, `inquiry_failed:persistence` | `/api/contact` server | Normalized failure category; no field values or raw error text. |

## Visitor-to-contact funnel

`GET /api/analytics?days=7|30|90` returns `windowDays` and a `funnel` array. The dashboard renders the same named steps. The steps, in order, are:

1. `portfolio_view` — production `page_views` rows with path `/`.
2. `contact_cta_click` — production `events` rows named `cta_contact_click`.
3. `form_start` — production `events` rows named `inquiry_start`.
4. `confirmed_submission` — production `events` rows named `inquiry_submitted`.

Counts are different units (page views, clicks, events, one event per accepted inquiry), not a deduplicated user cohort. A count below 20 is directional only; the dashboard does not break a funnel down by entry page or source when a group is that small. The window defaults to 30 days and accepts 7, 30, or 90; any other value becomes 30.

Success-event correspondence: `/api/contact` writes `inquiry_submitted` once only on the new-inquiry path, never for a duplicate or failed validation. Duplicate retries write `inquiry_duplicate`, so a single accepted contact cannot produce two success events. Unit tests cover the outcome names and the funnel filters; a local isolated-database request test verifies the route behavior.

## Two-pillar reporting (#35; compatible with #2/#5/#6/#9)

The same API returns `serviceInquiries` for the selected 7/30/90-day window. Each row contains only a canonical service ID, label, accepted inquiry count, and count currently marked `qualified`. Archived inquiries are excluded. Existing legacy service IDs map through `normalizeContactService`; unrecognized historical values join “Not sure yet.” No historical row is rewritten for reporting.

The dashboard shows these counts separately from selection, `case_cta:<slug>`, `project_inquiry:<slug>`, `service_inquiry:<slug>` and `resume_view` intent events. A résumé click is not a client lead. A qualified count requires the owner’s pipeline classification, not a browser event. The existing server-confirmed event remains unchanged, so the new selection event does not double-count accepted inquiries.

These are rolling counts, not a cohort conversion rate. Qualification can happen after submission, selections can repeat, and there is no reliable per-person denominator. Do not infer a niche conversion improvement from small counts. Compare equal closed pre/post windows only after enough real production observations exist; no pre/post lift or search volume is claimed at launch. Synthetic journeys run only against isolated/staging data, never the production contact endpoint.

## Internal and test traffic filtering

The production dashboard excludes rows whose `environment` is not `production` or whose `product` is not `gwhyyy`, while keeping those rows flagged in the database for explicit analysis.

Additional exclusions:

- `/dashboard` and `/login` are ignored by the client tracker and rejected by `/api/track`.
- Do Not Track (`navigator.doNotTrack === "1"`) skips `PageTracker` and `ContactForm` events.
- Honeypot or too-fast contact submissions are absorbed with `201` and are not written to analytics (no false success events).
- Pre-validation bad-request rejections that happen before the contact rate limit (wrong content type, bad origin, too large) are not measured; requests over the contact rate limit are rejected without writing analytics rows, avoiding write amplification from abusers.

The filters are ordinary code predicates, covered by `tests/analytics-issues.test.ts`: test/staging rows and `unknown` products are excluded while production `gwhyyy` rows remain. Rollback is described under "Product and environment properties" and requires review because it changes what the dashboard reports.

## Campaign attribution and UTM conventions

Only three tokens are accepted: `utm_source`, `utm_medium`, `utm_campaign`.

- Allowed `utm_source`: `github`, `linkedin`, `x`, `twitter`, `newsletter`, `email`, `referral`, `community`.
- Allowed `utm_medium`: `profile`, `social`, `email`, `referral`, `campaign`, `community`.
- `utm_campaign`: lowercase `[a-z0-9][a-z0-9_-]{0,39}`; examples: `portfolio`, `case-study`, `launch-2026`.
- An empty value is empty. A non-empty value outside the allowlist or pattern is stored as `unknown`; arbitrary strings never become attribution tokens.
- No other query parameter is read. The tracker reads only these three keys, stores the accepted values in `sessionStorage` (`gwhyyy:attribution`) for in-site navigation, and sends the same tokens on subsequent page views and events. No attribution cookie is used.
- Paths and referrers are normalized to path or origin+pathname, with query strings and fragments removed before storage.

Sample tagged URLs:

- `https://gwhyyy.com/?utm_source=github&utm_medium=profile&utm_campaign=portfolio`
- `https://gwhyyy.com/?utm_source=linkedin&utm_medium=social&utm_campaign=case-study`
- `https://gwhyyy.com/?utm_source=newsletter&utm_medium=email&utm_campaign=launch-2026`

Direct or untagged navigation stores an empty attribution. A visit with an unrecognized value stores `unknown` for that field, so direct traffic and unknown tagged traffic remain distinct. A controlled test parses valid, invalid, and unrelated query parameters (`tests/analytics-issues.test.ts`) and fails if an arbitrary query value is retained.
