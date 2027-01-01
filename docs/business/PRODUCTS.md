# Public products and lead-generating assets

Build in this order only if demand signals remain credible. Existing projects first. No placeholder repo should be promoted as a working tool.

## Existing asset conversion
- FlutterGuard: add low-key CTA for scoped release review; reproducible sample report (redacted/synthetic APK), explain findings vs leads and limits. Link to Fix & launch. Do not promise security certification.
- Reqistry: offer API selection research and integration work. Add evidence fields for OpenAPI, official SDK language/platform, official MCP availability, source URL, observed date, unknown status. Publish ecosystem gap report using verifiable sample. No fabricated missing integrations.
- Dart OpenAI / Replicate Dart / Dart Nostr: README footer for paid customization, migration and integration; keep community support independent. Preserve licenses and upstream attribution. Replicate 2.0.0 package page exists; reconcile website status and do not misstate authorship.
- Agent Forensics: reproducible sanitized session diagnostics; CTA for reliability assessment; never upload real prompts/secrets without authorization.
- Flutter Copilot: permission-bound demo and product integration offer; clearly show confirmations and limitations.
- Sandouk: business utility proof via public app listing; do not expose private source. Gathr and Rollee: retain accurate individual contribution, not ownership of whole companies/products.

## Production Rescue — proposed public repository
Buyer: someone with unfinished/broken app. Value: repeatable initial diagnosis. Initial scope: local Node/Next.js/React project; optional Flutter adapter later. CLI takes a local path; reads manifest/config without executing code by default. Detect package manager, build/test scripts, env variable names without values, deployment config, dependency lockfile, missing checks and obvious configuration risks. Explicit opt-in for executing builds/tests in a disposable sandbox; never run untrusted scripts automatically. No network by default; redact secrets, paths and source snippets. Output JSON schema + Markdown report: finding ID, severity (with explanation), evidence, confidence, limitation, recommended next step. No opaque readiness score or guarantee.
Acceptance: fixtures for clean, broken, missing config, sensitive values; deterministic reports; no secret leakage; tests for invalid path and opt-in execution; docs and sample report; CI runs fixture checks. License and dependency review. Publish CLI + demo using synthetic code. Service CTA for human-reviewed $149+ assessment, repair quote separately. Do not publicly disclose real vulnerabilities.

## Agent Ready — proposed public repository
Buyer: API/SaaS provider. Input OpenAPI 3 document from local file. MVP: parse and validate operations, select safe explicitly allowlisted endpoints, generate reviewable MCP scaffold, tool schemas, auth adapter stubs, dry-run/test fixtures, readiness report of unsupported features. Default read-only; mutating endpoints require explicit enablement, authorization, confirmation and idempotency where applicable. No secrets in generated code, no arbitrary remote fetching, no automatic publication. Include documented rate-limit, error and permission patterns. One synthetic API integration and one permitted real public API demo only after terms review. Tests for schema mismatch, auth failure, denied writes, timeout and input validation. Registry publication is a separate reviewed step. CTA for official integration and maintenance. Integrate optional discovery from Reqistry, not a second API catalog.

## Business Workflow Lab — proposed public repository
Buyer: operations manager/agency. Collection of runnable, small end-to-end workflows, not an automation platform. First three:
1. Inquiry-to-CRM: synthetic inbound messages -> schema validation -> classification -> duplicate check -> human-reviewed suggested reply -> sandbox CRM output.
2. Invoice extraction: synthetic PDFs/text -> extracted fields -> totals validation -> flagged exceptions -> CSV; no payment approval or money movement.
3. Weekly business report: synthetic input CSVs -> deterministic aggregation -> optional sourced narrative -> approval -> report.
Every workflow: README describing buyer symptom, baseline and actual benchmark method; input/output fixture, setup, cost assumptions, failure path, tests, screenshot/video, license, privacy boundary, service CTA. No claims of savings until measured.

## Public intelligence assets
First report: SDK/MCP coverage for a narrowly defined API sample. Define sample selection, criteria, date, links, independent verification and explicit unknowns. Output Markdown, CSV/JSON and a short article. Later: recurring API ecosystem changes, common build failures from synthetic fixtures, agency automation templates, integration comparison. Avoid speculative rankings and unsourced numbers. Use appropriate public licensing and attribution.

## Definition of done for any public asset
Runnable from clean checkout; tests passing; demo clearly marked; README understandable to buyer and engineer; verified evidence; no private data; source and license clear; links work; service CTA; release tagged; distribution and measurement plan. Do not spend more than a small timeboxed pilot before testing buyer interest. If there are no meaningful conversations after targeted distribution, improve offer or pause.

## Freedom Tech specialization
Reuse Dart Nostr, Flutter Nostr, relay management, BOLT 12/BIP 353, NostrMind and Reqistry. Additional gated projects: Dart Nostr MCP, Marmot Interoperability Lab, ContextVM Dart SDK, Lightning Integration Lab and Nostr Ecosystem Intelligence. See [FREEDOM-TECH.md](FREEDOM-TECH.md) for scope and boundaries; [opportunity research](FREEDOM-TECH-OPPORTUNITIES.md) for demand hypotheses. Check upstream libraries, protocol versions and sponsorship before building. No actual releases are implied.
