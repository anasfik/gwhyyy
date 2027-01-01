# 90-day execution backlog — starting 2027-01-01

Status labels: [x] implemented on the branch or in the separate profile repository; [ ] not completed. Use the issue table to distinguish local proof, live deployment and commercial outcomes. Prioritize client conversations and paid work over building.

## Week 1 — reposition and sell
- [x] Update GitHub profile README.
- [x] Implement new positioning, six offers, service-specific acceptance copy and partner page on a website branch.
- [x] Update sitemap and design content migration preserving evidence.
- [x] Add Freedom Tech service, intake, canonical service metadata and short redirect; document public opportunity list and specialized offers.
- [ ] Verify v4→v6 and v5→v6 migrations on backed-up data; check seven service pages, /freedom-tech redirect, sitemap and contact selection.
- [ ] Review branch diff, reconcile newer live content, back up database, test v4 migration including custom projects, run lint/typecheck/build and staging smoke tests, deploy after approval.
- [ ] Verify website links, service CTA, mobile navigation, form submission, email notification, dashboard and analytics.
- [ ] Fix stale Replicate release status on website; verify all case study metrics and dates.
- [ ] Update LinkedIn headline/About, GitHub bio/pins, pub.dev publisher description. Do not remove existing proof.
- [ ] Confirm employment/education facts, produce two ATS one-page PDFs and two-page capabilities PDF.
- [ ] Confirm the existing private dashboard is the prospect tracker of record. Confirm availability, proposal terms and payment setup.
- [ ] Research 25 qualified opportunities using ACQUISITION.md; approach first 10 with verified evidence.

### Evidence checkpoint — 2027-01-01
- **Release ([#56](https://github.com/anasfik/gwhyyy/issues/56)):** [PR #55](https://github.com/anasfik/gwhyyy/pull/55) is open, draft and unmerged. Local changes make the content upgrade and revision archive atomic. On synthetic SQLite data, v4→v6 and v5→v6 preserved edited projects, media, contact and metrics; a forced v5 update failure left the active row and revision history intact. `npm test` passed 57/57; lint, typecheck and production build passed. Local HTTP checks passed for the seven service routes and their canonicals and CTAs, eight redirects, sitemap, partners, health and the dashboard login guard. Browser and SQLite checks confirmed Freedom Tech intake selection, one saved synthetic inquiry, duplicate handling and removal of analytics query strings. Email was disabled. Still required: reconcile live content, verify a backed-up production copy in staging, exercise authenticated dashboard and email, and rehearse rollback before requesting deployment approval.
- **Acquisition ([#58](https://github.com/anasfik/gwhyyy/issues/58)):** Checked two current buyer briefs for unfinished Flutter apps. One was a poor scope/rate fit; the other is worth testing only as a separately funded release assessment, not a commitment to finish the app at the listed budget. Buyer willingness, owner availability and private contact history are unverified. No qualified approaches sent, pilots accepted, partnerships confirmed or revenue evidenced in this pass. Keep identifying info in the authorized private tracker. Prioritize the paid assessment and verified agency overflow over new tool development.

### Issue handoff

| Issue | Local status | Next action or gate |
| --- | --- | --- |
| [#56 Release](https://github.com/anasfik/gwhyyy/issues/56) | 59 tests, lint, typecheck and production build passed. Synthetic v4/v5 migration coverage protects dashboard data. Live `/resume` still serves the old copy, and `/partners` and `/services/freedom-tech` returned 404. | Owner approved the update. Verify the deployment target, reconcile live copy, stage a private backup, verify content and email delivery, and rehearse rollback before production. |
| [#57 Public identity](https://github.com/anasfik/gwhyyy/issues/57) | Owner confirmed the résumé facts. Updated web résumé and three PDFs are ready for release. [GitHub bio](https://github.com/anasfik) was updated and read back; the existing website link was preserved. | Release and check live downloads before adding the profile README links. Check pins, LinkedIn and pub.dev through the owner accounts using [IDENTITY.md](IDENTITY.md). |
| [#58 Acquisition](https://github.com/anasfik/gwhyyy/issues/58) | Existing `/dashboard/prospects` verified locally: anonymous API denied, signed-in dashboard created a synthetic row and preserved its source after reload. No qualified outreach sent. | Confirm owner access, deduplicate against private history, confirm assessment capacity and approve the first buyer-specific approach. |
| [#59 Production Rescue](https://github.com/anasfik/gwhyyy/issues/59) | Tool deferred. [Bounded paid assessment](DELIVERY.md) is ready for review. | Validate the manual assessment with a paying buyer before building an additional tool. |
| [#60 Agent Ready](https://github.com/anasfik/gwhyyy/issues/60) | Tool deferred. Reqistry remains the public evidence asset. | Confirm a specific buyer's API, SDK or MCP coverage gap before scoping a tool. |
| [#61 Workflow Lab](https://github.com/anasfik/gwhyyy/issues/61) | Deferred; no funded workflow identified. | Start with one authorized workflow and synthetic fixtures after demand is confirmed. |
| [#62 Delivery operations](https://github.com/anasfik/gwhyyy/issues/62) | Reusable delivery terms and a first-pilot draft in [DELIVERY.md](DELIVERY.md). | Confirm entity, invoicing, payment, tax and contract terms privately. Track milestones and collected cash there. |
| [#63 Freedom Tech opportunities](https://github.com/anasfik/gwhyyy/issues/63) | Partial public recheck in [opportunity research](FREEDOM-TECH-OPPORTUNITIES.md); no partnership or funding confirmed. | Verify current openings and grant windows, then approve one qualified partner pitch or eligible application. |
| [#64 Freedom Tech products](https://github.com/anasfik/gwhyyy/issues/64) | Deferred. No paid pilot or upstream sponsorship verified. | Pick one scope only after a buyer or maintainer commits to it. Use synthetic or test environments; no real funds or private keys. |

## Week 2 — use existing distribution
- [ ] Add restrained paid-service CTA to FlutterGuard, Reqistry, Dart OpenAI, Replicate and relevant repos.
- [ ] Publish one synthetic sample release assessment and one integration demo.
- [ ] Prepare five case studies emphasizing buyer problem, personal contribution, verified outcome, service and contact.
- [ ] Record three short real demos; no fabricated results.
- [ ] Approach 20 qualified API/SaaS buyers and 15 agencies; offer small paid pilots.
- [ ] Record reply, objection and conversion data.

## Weeks 3–4 — test acquisition assets
- [ ] Production Rescue MVP per PRODUCTS.md, only after paid assessment demand and verification.
- [ ] Agent Ready MVP and one properly authorized integration demo, only after a verified buyer gap.
- [ ] Workflow Lab with three runnable fixtures, only after buyer demand; publish only passing examples.
- [ ] First public API/SDK/MCP coverage report, dated sources and methodology.
- [ ] /tools and /insights pages, public links and relevant CTAs.
- [ ] Measure prospect tracking in the existing private dashboard before adding any acquisition automation.
- [ ] 50 additional qualified prospects, timeboxed; prioritize existing buyer requests over new code.
- [ ] Evaluate which assets generated actual inquiries; cut irrelevant features.

## February — validate and convert
- [ ] Review objections and pricing weekly; deliver accepted paid pilots.
- [ ] Request consent for case studies/referrals.
- [ ] Follow up selectively, stop on opt-out.
- [ ] Offer scoped ongoing maintenance or monthly capacity to satisfied clients.
- [ ] Establish agency relationships; clarify white-label and direct-client contact rules.
- [ ] Improve only highest-converting offer/tools.

## March — scale evidence
- [ ] Narrow to top 2–3 validated customer segments; preserve career lane.
- [ ] Publish second research asset and update first report when material.
- [ ] Standardize delivery, testing and handover; automate private reporting where appropriate.
- [ ] Review revenue collected, costs, margin, capacity, repeat work and legal/accounting setup.
- [ ] Set next quarterly goals based on actual data.

## Weekly cadence
Suggested starting allocation: 40% acquisition, 30% paid delivery, 20% public assets, 10% operations. Increase paid delivery allocation as contracts arrive. Monday market scan, daily qualified outreach and follow-ups, delivery blocks, Friday pipeline and cash review. Do not spend 90% of time on portfolio coding.

## Metrics (test targets, not forecasts)
Monthly 100–150 verified prospects, 60–100 personalized approaches, 20–30 agency approaches (subset where applicable), 8–15 positive business conversations, 4–8 proposals, 2–4 new clients, 1–2 recurring clients, 2 public useful assets. Measure separately: response rate = positive replies / delivered outreach; proposal conversion = accepted / proposals; cash collected; gross margin; repeat revenue; inbound source. Do not count duplicates, automated acknowledgments or synthetic tests. Record denominators. Starting scenario: 100 approaches x 15% positive x 20% close x $750 = $2,250 gross illustrative, not guaranteed.

## Stop / change rules
After 20–30 highly qualified approaches per offer without substantive interest, inspect selection and message before building more. If interest but no payments, inspect scope, credibility, budget and pricing. If paid but low margin, constrain deliverables or raise price. If repeat work is strong, reserve capacity. Review competitor offerings and fresh market evidence monthly; do not rebrand for every trend.

## Release checklist
Existing source branch is feat/rebuild-freelance-site, not main. Create PR against it, review against live deployed source and database content. Backup and validate migration on a copy; check all existing project routes, legacy redirects, service routes, partner page, metadata/sitemap, contact form/server validation, no PII analytics and profile JSON/llms files. Run npm ci (or npm install if no lock), npm run lint, npm run typecheck, npm run build. Test staging and rollback procedure. Merge only after passing verification; deploy using existing approved deploy process. Verify live routes and actual content. Keep private business records outside this public repository.

## Freedom Tech parallel workstream (added 2027-01-01)
- [ ] Revalidate public job listings, grant eligibility, protocol project needs and public channels using [FREEDOM-TECH-OPPORTUNITIES.md](FREEDOM-TECH-OPPORTUNITIES.md).
- [ ] Approach qualified agencies and maintainers with scoped paid pilots; tailor specialist applications where appropriate.
- [ ] Prepare a credible Btrust/OpenSats/HRF funding proposal for existing SDK maintenance/interoperability, subject to eligibility and open funding.
- [ ] Add verified protocol evidence and commercial CTAs to existing SDKs and CV/brochure.
- [ ] Validate buyer demand for five specialized tool ideas in [FREEDOM-TECH.md](FREEDOM-TECH.md); build only approved, scoped priorities.
- [ ] Track actual replies, contracts, grants and payments privately; compare with broader acquisition performance.
