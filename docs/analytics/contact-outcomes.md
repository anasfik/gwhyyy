# Contact form outcomes

`POST /api/contact` is instrumented on the server so the recorded outcome reflects what happened, not just a click. All outcome rows are written to `events` with path `/contact`, the page's product/environment, and an optional internal referring case-study path. They never contain names, email addresses, company names, project descriptions, form fields, IP addresses, or raw server error text.

## Outcomes

| Event | Outcome | Written when |
| --- | --- | --- |
| `inquiry_submit` | Client attempt | `ContactForm` submits; repeated on a retry. |
| `inquiry_submitted` | Accepted (confirmed) | One new contact row was persisted by `/api/contact`. |
| `inquiry_duplicate` | Retry | The same `submissionId` was submitted again after the first accepted request. |
| `inquiry_failed:bad_request` | Failed | The body was not valid JSON or not an object. |
| `inquiry_failed:validation` | Failed | Required field, description length, email, website, or contact-method validation failed. |
| `inquiry_failed:persistence` | Failed | The database insert threw; the client receives a 500 and no success event. |

A blocked rate-limit response, wrong content type, invalid origin, oversized body, honeypot hit, or too-fast bot submission is not recorded as a form outcome. Those are filtered before the measurable form path to avoid noise and write amplification.

## Retries and idempotency

`ContactForm` keeps one `submissionId` for a given form state and reuses it on retries of the same submission. `contacts.submission_id` has a unique index. A retry after the first request was accepted therefore lands on the duplicate path and emits `inquiry_duplicate` instead of a second `inquiry_submitted`; a retry after a validation/persistence failure can succeed and then emits `inquiry_submitted` once. This distinguishes attempts from accepted contacts without storing contact details in analytics.

## Verification

- `tests/analytics-issues.test.ts` asserts the exact outcome event names, path, referring source, and absence of contact-like values.
- The local route check uses an isolated temporary SQLite database and a dummy email configuration: a valid inquiry produces one contact row and one `inquiry_submitted`; repeating the same `submissionId` produces `inquiry_duplicate` and no extra contact; an invalid inquiry produces `inquiry_failed:validation` and no contact.
- Email delivery failure is not a form failure: the inquiry is still stored and accepted, and `contacts.email_status` records the delivery state. Raw provider responses are never copied into analytics.
