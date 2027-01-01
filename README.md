# gwhyyy.com

Business solutions and commercial intake website for [Mohamed Anas Fikhi](https://github.com/anasfik), an independent product & AI execution partner based in Morocco, working worldwide.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- SQLite via `better-sqlite3` for inquiries, first-party analytics, and the content document
- NextAuth for protected admin routes
- Docker and nginx for self-hosted deployment

First-party analytics definitions, privacy, reporting, and alert ownership are documented in [docs/analytics/README.md](docs/analytics/README.md).

## Routes

- `/` — positioning, seven services, selected work, process, FAQ, inquiry CTA
- `/services` and `/services/[slug]` — seven service categories
- `/work` and `/work/[slug]` — selected case studies
- `/partners`, `/about`, `/contact`, `/resume`, `/privacy`
- `/privacy/sandouk` — separate app policy
- `/llms.txt`, `/llms-full.txt`, `/llms.md`, `/profile.json` — machine-readable profile
- `/documents/*.pdf` — two engineering CVs and the commercial capabilities brochure
- `/dashboard` — authenticated lead inbox and content editor

Legacy `/projects/*` and `/hire` links redirect permanently.

## Content

`config/site.ts` is the typed default content: identity, seven services, selected projects, experience, metrics with sources, FAQ, form options, SEO, and machine-readable profiles.

At runtime the dashboard-edited SQLite document wins. Schema version 6 migrates v4 positioning and services while retaining dashboard-managed evidence; from v5 it adds Freedom Tech without replacing existing content. Back up and test a production database copy before deploying; older version handling follows the existing fallback.

## Development

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Inquiry email

Inquiries are stored in SQLite first. Optional Resend delivery is configured with:

```bash
RESEND_API_KEY=
CONTACT_FROM_EMAIL=portfolio@gwhyyy.com
CONTACT_TO_EMAIL=work@gwhyyy.com
```

See `docs/rebuild/FORM-SETUP.md` for validation, idempotency, rate limits, and the production verification checklist.

## Deployment

```bash
./deploy.sh
```

Docker Compose exposes nginx on port `8080`; production TLS can terminate at an external proxy or be configured separately.

## Documentation

Rebuild audit and decisions: `docs/rebuild/`.

## GWHYYY business operating system

Start at [docs/business/README.md](docs/business/README.md) for the offer catalog, acquisition and market radar, product specs, delivery playbook, CV and profile drafts, and the 90-day execution backlog. This is a public repository: keep private commercial records, credentials, customer data and contracts elsewhere.

Freedom Tech specialization: [service and implementation plan](docs/business/FREEDOM-TECH.md) · [public opportunities](docs/business/FREEDOM-TECH-OPPORTUNITIES.md). Canonical route: /services/freedom-tech, with /freedom-tech as a redirect.
