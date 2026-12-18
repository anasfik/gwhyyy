# Weekly analytics reporting by product

`GET /api/analytics/weekly` returns a JSON weekly summary for the `gwhyyy` product, production environment only. It uses the same admin authorization as `/api/analytics` (dashboard session or `Authorization: Bearer $DASHBOARD_API_TOKEN`).

## Report definition

- `asOf`: UTC timestamp the report was generated.
- `window`: current window = the 7 days ending at `asOf`; previous window = the immediately preceding 7 days. Both windows use the same length and boundary rule (`created_at >= start AND created_at < end`), so comparisons are equivalent.
- `current` and `previous` metrics:
  - `pageViews`: production `page_views` rows.
  - `contactCtas`: events `cta_contact_click`.
  - `formStarts`: events `inquiry_start`.
  - `acceptedInquiries`: events `inquiry_submitted`.
  - `failedInquiries`: events named `inquiry_failed:*`.
  - `duplicateRetries`: events `inquiry_duplicate`.
- `lowSignal`: true when the current window has fewer than 20 page views. The caveat is included; low-signal or unchanged weeks do not generate alerts.
- `caveat`: reminder that counts are events, not unique people, and that small samples are directional only.
- `dashboardPath`: `/dashboard/analytics` for authorized humans to open the private dashboard.

The query is fixed to `product = 'gwhyyy' AND environment = 'production'`; staging, development, test, and unknown-host rows are never mixed into the report. Raw telemetry, inquiry content, email addresses, and IP data are never included.

## Delivery and scheduling

No outbound email or chat message is sent by this repository. The endpoint is read-only and JSON-only; an approved scheduler or operator can call it weekly and archive the JSON or post a link to the private dashboard. Example (with a secret token supplied through the environment, never in a URL):

```sh
curl -sS -H "Authorization: Bearer $DASHBOARD_API_TOKEN" https://gwhyyy.com/api/analytics/weekly
```

`buildWeeklyReport` in `lib/weekly-report.ts` is unit-tested with fixed timestamps to prove the two windows do not overlap, production/test rows stay separate, and low-signal flags and caveats are present.
