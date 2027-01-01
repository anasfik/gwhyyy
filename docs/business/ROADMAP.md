# 90-day execution backlog — starting 2027-01-01

Status labels: [x] implemented on the branch or in the separate profile repository; [ ] not completed. Use the issue table to distinguish local proof, live deployment and commercial outcomes. Prioritize client conversations and paid work over building.

## Week 1 — reposition and sell
- [x] Update GitHub profile README.
- [x] Implement new positioning, six offers, service-specific acceptance copy and partner page on a website branch.
- [x] Update sitemap and design content migration preserving evidence.
- [x] Add Freedom Tech service, intake, canonical service metadata and short redirect; document public opportunity list and specialized offers.
- [x] Verify v4, v5 and v6 upgrades to schema 7 in fixtures and replay the production v5 backup in private staging. Check the two service pillars, Freedom Tech specialty, redirects, sitemap and contact selection.
- [x] Reconcile newer live content, back up the database, run tests/lint/typecheck/build, rehearse rollback and deploy the approved image.
- [x] Verify website links, service CTA, mobile navigation, form submission, email notification, dashboard and analytics; one clearly labeled live release inquiry was stored and its email notification was marked sent.
- [x] Correct stale Replicate package status on the website and public CV.
- [ ] Recheck all case-study metrics and dates.
- [x] Update the GitHub bio and add live profile links while preserving existing proof.
- [x] Update LinkedIn headline/About, GitHub pinned repositories and the pub.dev publisher description through owner accounts.
- [x] Use the existing public résumé as the factual basis; produce two ATS one-page PDFs and a two-page capabilities PDF.
- [x] Verify the existing private dashboard locally as the prospect tracker of record.
- [x] Confirm proposal terms and payment setup privately; the owner signalled availability with one week's notice and flexible invoicing.
- [ ] Research 25 qualified opportunities using ACQUISITION.md; approach first 10 with verified evidence.

### Evidence checkpoint — 2027-01-01
- **Release ([#56](https://github.com/anasfik/gwhyyy/issues/56)):** The approved release is live at [gwhyyy.com](https://gwhyyy.com). The reconciled candidate passed 72 tests, lint, typecheck and the release build. Private staging replayed the production v5 backup, accepted three synthetic inquiries without duplicates, and kept them during rollback to the previous image. After cutover, the app was healthy; public routes, seven redirects, contact preselection, all three PDFs, sitemap, social metadata and the dashboard access guard passed. The live database reports schema 7 and retains the exact pre-release content archive. A controlled live inquiry returned stored with a sent notification, and the stored record shows `email_status = sent` with a notification timestamp; the test row was deleted after verification. [PR #55](https://github.com/anasfik/gwhyyy/pull/55) was squash-merged into `feat/rebuild-freelance-site` at `4bbea6c`.
- **Acquisition ([#58](https://github.com/anasfik/gwhyyy/issues/58)):** Checked two current buyer briefs for unfinished Flutter apps. One was a poor scope/rate fit; the other is worth testing only as a separately funded release assessment, not a commitment to finish the app at the listed budget. Owner confirmed one week's notice; buyer willingness and private contact history are unverified. One qualified public LinkedIn approach was posted and verified on a live Flutter/Firebase booking-app buyer request, offering a paid code review from $149; no reply, pilot, partnership or revenue evidenced yet. Keep identifying info in the authorized private tracker. Prioritize the paid assessment and verified agency overflow over new tool development.

### Issue handoff

| Issue | Verified status | Next action or gate |
| --- | --- | --- |
| [#56 Release](https://github.com/anasfik/gwhyyy/issues/56) | Production verified after the image switch. Kept the Flutter and AI pillars and legacy redirects; added the Freedom Tech specialty and partner page. Reconciled release source was squash-merged via PR #55 at `4bbea6c`. Controlled live inquiry stored and Resend notification marked sent; QA row deleted after verification. | Monitor the deployed release and keep the private release record. |
| [#57 Public identity](https://github.com/anasfik/gwhyyy/issues/57) | Live résumé, two CVs and capabilities PDF verified. The [GitHub bio](https://github.com/anasfik) and [profile link row](https://github.com/anasfik/anasfik/commit/7694f325089e6a5906e6d67a6cd401402823469d) are live. LinkedIn headline and About are live, the pub.dev description is updated, and the six pins were reviewed and kept. | Recheck public proof periodically. |
| [#58 Acquisition](https://github.com/anasfik/gwhyyy/issues/58) | Existing `/dashboard/prospects` verified locally: anonymous API denied, signed-in dashboard created a synthetic row and preserved its source after reload. Owner confirmed availability with one week's notice; confirm the actual start date per scope. One qualified public LinkedIn comment approach sent on a live Flutter/Firebase booking-app buyer request; no reply yet. | Monitor for a buyer reply, log outreach in the private tracker, follow up only if requested, and continue the remaining approaches. |
| [#59 Production Rescue](https://github.com/anasfik/gwhyyy/issues/59) | Tool deferred. [Bounded paid assessment](DELIVERY.md) is ready for review. | Validate the manual assessment with a paying buyer before building an additional tool. |
| [#60 Agent Ready](https://github.com/anasfik/gwhyyy/issues/60) | Tool deferred. Reqistry remains the public evidence asset. | Confirm a specific buyer's API, SDK or MCP coverage gap before scoping a tool. |
| [#61 Workflow Lab](https://github.com/anasfik/gwhyyy/issues/61) | Deferred; no funded workflow identified. | Start with one authorized workflow and synthetic fixtures after demand is confirmed. |
| [#62 Delivery operations](https://github.com/anasfik/gwhyyy/issues/62) | Reusable delivery terms and a first-pilot draft in [DELIVERY.md](DELIVERY.md); private proposal terms and payment setup were created outside the repository. Owner confirmed invoicing flexibility. | Verify Moroccan legal, tax and receiving-account details privately before the first invoice; track milestones and collected cash privately. |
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
