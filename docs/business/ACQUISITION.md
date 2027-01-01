# Acquisition and distribution playbook

Goal: paid conversations, contracts, repeat business and referrals. Never equate contact volume with demand. Start outreach before new products are finished.

## Buyer segments and observable triggers
| Segment | Trigger | Offer | Proof |
|---|---|---|---|
| API/SaaS vendors | Public requests for Dart/Flutter SDK or AI integration; API docs but missing supported client | Scoped integration | Dart OpenAI, Reqistry, Rollee, Replicate |
| Founders with existing products | Public launch blockers, build failures, migration requests, unanswered backlog | Fix & launch | FlutterGuard, Agent Forensics, existing product work |
| Automation / design / dev agencies | Expanded services, public client case studies, overflow request | Paid white-label pilot | Work portfolio and specific workflow demo |
| E-commerce and services SMEs | Repeated manual intake, reporting or reconciliation described by owner | One workflow | Runnable examples |
| Entrepreneurs / consultants | Validated idea, new product or new client requirement | Product sprint / partnership | Reqistry, Gathr, Sandouk |
| Research and sales teams | Recurring market changes or evidence gathering | Sourced report | Reqistry evidence model and public sample report |

## Where to look
GitHub issues and discussions: search open issues for "Flutter SDK", "Dart SDK", "MCP server", "integration request", "deployment failed", "looking for maintainer", "bounty". Verify company ownership and current status, not merely keywords. Product Hunt new launches; YC directory; Hacker News Show HN / Ask HN; Indie Hackers; n8n expert directory; Zapier partner directory; Shopify partner directory; Clutch; official MCP registry; public API docs; LinkedIn founders and agency owners. Review eligibility, current terms and permitted contact channels before use. These are discovery sources, not confirmed job boards or guaranteed buyers.

## Private opportunity engine (spec, not implemented)
Use a new private repository or approved private CRM. Public repo contains only this specification. Start with CSV/SQLite and a CLI; do not build a large platform. Tables: organizations(id, domain, public name, segment); opportunities(id, organization_id, signal, source_url, observed_at, quote_or_summary, confidence, offer, proof_link, score, status, owner, next_action_at); contacts(public business channel, source, opt_out); interactions(date, channel, status, response category); proposals(scope_id, value, currency, expiry, outcome); contracts and collections recorded separately. Deduplicate domains, respect opt-outs, retention, rate limits, platform terms and privacy. No scraped private profiles, sensitive personal data, passwords or automatic bulk sending. Human review before outreach.
Score 0–10: evidence of need 0–3; commercial viability 0–2; fit 0–2; timing 0–2; accessible appropriate channel 0–1. Only contact score >=7 after verifying source and no duplicate. Budget inferred is not confirmed. Use timestamps and revisit unresolved leads.

Pipeline: discovered -> verified -> qualified -> contacted -> replied -> call -> proposal -> accepted -> delivered -> paid -> maintenance/referral; include declined, no fit, no reply, opted out. Record next action. Every outbound message must have a specific verified observation, one offer and one next step. Limit unpaid demos to small reusable examples; no substantial custom implementation without agreed scope.

## Outreach examples (adapt, never send verbatim without verification)
SaaS: "Hey [Name], I noticed [specific documented integration gap] in [product]. I maintain [relevant SDK/project], and I can deliver a scoped integration with authentication, tests and docs. Is this something on your roadmap? Happy to discuss a small paid pilot."
Agency: "Hey [Name], I saw [specific service or case study]. I work independently on integrations, automation, app repair and product delivery. If you have overflow implementation work, I can handle a bounded white-label pilot. Here's relevant work: [link]. Would it be useful to compare delivery requirements?"
Founder: "I saw your public note about [specific issue]. I can help diagnose it and scope a repair. [Relevant proof]. Would a focused assessment be useful?"
Research: "I noticed [specific decision/change]. I can deliver a dated comparison of [defined subject] with sources and uncertainty. Would that support your current decision?"

Follow-up once after 4–7 business days if appropriate, then optionally once more after a further week only when there is a useful new fact. Stop on opt-out or decline. No spam, fake relationship, inflated claims, or mass identical outreach.

## Distribution
Each repo -> README with plain-language problem, install, runnable demo, sample output, limitations, license, issue policy, paid customization CTA -> corresponding service page -> contact.
Each case study -> what problem, actual contribution, dated evidence, what was not done, result, related service. Each new public report -> dataset/methodology + website insights article + concise LinkedIn summary + relevant communities when permitted. Publish useful integrations to eligible registries only after test/auth review; disclose unofficial status and verify trademark/registry rules.

## Weekly market radar
Monday: sample new launches, public integration requests, agency announcements and customer discussion. Record dated links, distinguish evidence of demand from speculation. Wednesday: validate top signals by talking to buyers. Friday: summarize offer conversion, objections, lost deals, pricing friction, costs and newly emerging workflows. Every month compare two or three offers by qualified conversation rate, proposal rate, cash collected, margin and repeatability. Do not chase trend names alone. Update public research quarterly or when material facts change. Sources: primary docs, registry data, real requests, market reports; label survey geography, dates and selection bias.

## Freedom Tech acquisition lane (2027-01-01)
Maintain three parallel channels: specialist jobs/contracting, paid protocol integration or agency subcontracting, and funded open-source development. Use the dated [opportunity list](FREEDOM-TECH-OPPORTUNITIES.md). Prioritize Nostr Dev Team, Freedom Tech Company, ContextVM, Routstr and Btrust, then Lightning Labs, Bitrefill, Mostro, Marmot, Alby, Breez, Wisp and Nogringo. Validate live jobs, grant eligibility, actual integration gaps and budget; a grant recipient is not necessarily a buyer. Do not build a full SDK before a buyer or upstream maintainer confirms demand. Keep actual contact history and commercial proposals private. Research further public Nostr and Lightning announcements, NIP requests, SDK maintenance needs and grant roadmaps as part of the weekly scan.
