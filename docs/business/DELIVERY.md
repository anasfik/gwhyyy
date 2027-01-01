# Delivery and business operations

## Standard engagement sequence
1. Intake: problem, outcome, owner, current tools, timeframe, budget range (optional), existing constraints and preferred contact.
2. Qualification: fit, authority, access, legal/permission boundaries, capacity, viability. Use a short call or email; reject unclear/unsafe requests or propose paid discovery.
3. Proposal: exact scope, exclusions, milestones, acceptance, price/currency, payment schedule, third-party costs, IP/license, confidentiality, data handling, support window, change process and expiry. No work until scope and payment terms agreed.
4. Kickoff: designated owner, sandbox or least-privilege access, backups, test data, success baseline, communication cadence. Never request passwords in plain email or commit secrets.
5. Execution: plan, small increments, daily evidence, risks and decisions; use AI-assisted tools only within approved data and access boundaries. Review generated code/data and dependencies. Human approval for irreversible actions and customer commitments.
6. Verify: agreed functional tests, negative paths, authorization, performance where applicable, cost/latency, recovery, regression and acceptance evidence. Don't claim production readiness or compliance without appropriate scope/testing.
7. Handover: source or contracted artifact, setup/operations docs, deployment instructions, test evidence, known limitations, access revocation, remaining backlog and accepted milestones.
8. Billing: invoice against contract, track due and received amounts separately, reconcile currency/fees; verify local business registration, invoicing, tax and foreign-payment obligations with qualified Moroccan advice before scaling. No fabricated invoices or tax promises.
9. Follow-through: agreed warranty/maintenance only, review after delivery, request permission for testimonial or anonymized case study, offer repeat work when appropriate.

## Templates
### Proposal
Client/project: [ ] | Decision-maker: [ ] | Problem: [ ] | Proposed outcome: [ ] | In scope: [ ] | Excluded: [ ] | Customer dependencies: [ ] | Milestones and dates: [ ] | Acceptance tests: [ ] | Quote/currency: [ ] | Payment milestones: [ ] | Third-party fees: [ ] | IP/license/data/confidentiality: [ ] | Support: [ ] | Changes: [ ] | Valid until: [ ] | Signature/approval: [ ].
This is a scoping template, not a jurisdiction-specific legal contract.

### Assessment report
Executive summary; authorized scope and inputs; observations with IDs, evidence and confidence; impact; prioritized actions; reproduction; missing evidence; limitations; proposed implementation options; acceptance checklist. No invented scores or client outcomes.

### Weekly status
Delivered and verified; next milestone; blockers and owner; decisions required; scope changes; budget/capacity status; risks; links to approved evidence.

### Handover
Deliverables; repository/artifact references; environment and config names (never values); deployment/runbook; tests; acceptance; dependencies; license; rollback; known limitations; access revocation; maintenance options.

## Flutter release assessment — draft for owner approval
**For a partially complete Flutter app:** a separately paid, bounded assessment to identify evidenced release blockers and help the owner decide what to address next. It does not commit to finishing or releasing the app.

- **Inputs and bounds:** agree the target platform, release goal, specific flows and assessment timebox; obtain authorized least-privilege access, build instructions and reproducible symptoms. Use approved test data and a safe environment. If access or a build is unavailable, report the limitation rather than assuming a result.
- **Included:** inspect the agreed build and release path; attempt the agreed representative checks; document observed blockers, evidence and a prioritized next-step plan using the assessment report template above.
- **Excluded:** fixes, new features, complete app audit, production changes, store submission, security certification and guaranteed approval. Any implementation is separately scoped and agreed.
- **Acceptance checklist:** report identifies the agreed scope and inputs; each finding has reproducible steps or other evidence and confidence; attempted checks and their results are recorded; untested areas and missing access are explicit; next steps are prioritized. Deliver the report through the agreed private channel; acceptance does not imply release readiness.
- **Commercial terms:** use the existing proposal template to agree scope, timebox, fee, payment and acceptance before work. The catalog's assessment price is a test anchor, not a standing quote; confirm complexity, capacity and costs first.

**Private operations gates:** (1) Owner revalidates the buyer's need, appropriate channel, authority and available capacity before any outreach; record only in an authorized private workspace. (2) Owner approves the tailored scope and terms; begin only after the buyer agrees and required permissions and access are confirmed. (3) Record evidence and acceptance privately, revoke temporary access at handover, and track invoiced and received amounts separately. No buyer records or credentials belong in this public repository.

## AI operating model
Use OpenCode or equivalent agents for research, scaffolding, implementation, tests, docs and data processing; use source verification, review diffs, run checks and inspect outputs. Separate research, builder and reviewer roles logically; independent review is still required. Keep reusable instructions and templates versioned. Client data never goes to unapproved AI services. Store private notes separately. No agent may send commitments, spend money, publish private data or change production without authorized scope. Avoid running arbitrary downloaded scripts. Keep secrets in approved secret stores.

## Commercial accounting
Private tracker: revenue invoiced, cash received, refunds, direct tool/API/hosting costs, hours, estimated and actual margin, pipeline value, capacity. Track maintenance separately. Monthly check: which offer creates real collected revenue with sustainable effort? Adjust price and scope, not quality.

## Freedom Tech delivery safeguards
Confirm protocol/version, permissions and supported clients; work with synthetic fixtures and sandbox/test networks; document signing/key-custody boundaries, interoperability and payment authorization. Never request customer private keys, custody real funds or run automatic payments in tests. Do not promise audited encryption or compliance. Verify local legal/tax/foreign-payment requirements before accepting BTC-denominated compensation. See [FREEDOM-TECH.md](FREEDOM-TECH.md).
