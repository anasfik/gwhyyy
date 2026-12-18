# Revenue analytics event schema (future monetization)

Status: definition only. No billing, checkout, payment SDK, or client payment tracking is added by this ticket. This schema defines the canonical events a future payment system must emit before monetization launches. Validate it only with synthetic samples; never include payment credentials, card data, bank data, or customer message content.

## Event envelope

Every revenue event is a JSON object with:

| Field | Type | Rule |
| --- | --- | --- |
| `event_id` | string | Unique event identifier; idempotency key for ingestion. |
| `event_name` | enum | `payment_captured`, `payment_refunded`, `payment_failed`. |
| `occurred_at` | ISO-8601 UTC string | When the money event occurred in the payment processor. |
| `idempotency_key` | string | Stable key from the payment attempt; replaying the same key must not add a second revenue amount. |
| `product` | string | `gwhyyy` (or the future product key); never mixed across products in totals. |
| `environment` | enum | `production`, `staging`, or `test`; test and staging never count as revenue. |
| `currency` | ISO-4217 string | Three uppercase letters, e.g. `USD`; amounts are not summed across currencies without conversion. |
| `gross_minor` | integer | Amount charged to the customer in the currency's minor unit (cents for USD). Never a float. |
| `fee_minor` | integer | Processor fee for this event, in the same minor unit. |
| `refund_minor` | integer | Amount refunded by this event; zero for a capture with no refund. |
| `net_minor` | integer | `gross_minor - fee_minor - refund_minor` for the event (a refund event may be negative). |
| `payment_id` | string | Processor payment identifier (opaque ID, never a card number). |
| `original_event_id` | string or null | Required for refund events; points at the captured event. |
| `payment_status` | enum | `captured`, `refunded`, or `failed`. |

`refund_minor` and `net_minor` may be zero or negative; `gross_minor` and `fee_minor` are non-negative. A partial refund references the original capture and its own `event_id`, so one capture can have multiple refunds. Gross revenue and net revenue are always separate fields; refunds are their own events and never overwrite the original capture.

## Privacy and idempotency

- Forbidden fields: `card_number`, `cvc`, `iban`, `email`, `description`, `access_token`, `secret`. Also reject any key matching card/CVC/IBAN/token/secret/password patterns.
- Payment processor secrets and customer PII stay out of analytics. Use opaque `payment_id`/`customer_id` only if a separate approved process needs them.
- The payment integration must send at most one event per `idempotency_key`; a retried webhook is the same event, not a second payment. Refunds use a new event ID but keep the original capture's `payment_id` and `original_event_id`.
- `environment = 'test'` is for synthetic validation; test events are excluded from production revenue totals.

## Files

- `revenue-events.schema.json` — machine-readable required fields, enums, and forbidden fields.
- `revenue-events.synthetic.json` — synthetic-only examples used by `tests/analytics-issues.test.ts`; every amount is fabricated and no real customer exists.

The test checks required fields, currency format, integer amounts, capture net arithmetic, presence of a refund sample, and absence of forbidden fields. No client or server revenue tracking is enabled by this ticket.
