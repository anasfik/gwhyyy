# gwhyyy.com

Portfolio for [Mohamed Anas Fikhi](https://github.com/anasfik), an **Independent Product & AI Execution Partner** based in Casablanca, Morocco, working remotely worldwide.

The site presents two service pillars — **Mobile Development** and **AI Solutions** — and the standalone **Freedom Tech** specialty, with labelled case studies for live products, published SDKs, team contributions, and prototypes. GWHYYY is the independent engineering practice of Mohamed Anas Fikhi, not an agency.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- SQLite via `better-sqlite3` for inquiries, first-party analytics, and the dashboard-editable content document
- NextAuth for protected admin routes
- Docker and nginx for self-hosted deployment

First-party analytics definitions, privacy, reporting, and alert ownership are documented in [docs/analytics/README.md](docs/analytics/README.md).

## Routes

- `/` — hero, two service pillars, selected mobile and AI proof, process, FAQ, inquiry CTA
- `/services`, `/services/mobile-development`, `/services/ai-solutions` — two service pillars with outcomes, fit checks, engagement shapes, and proof links
- `/services/freedom-tech` — Freedom Tech specialty
- `/work` — filterable mobile and AI case studies (`?focus=mobile-development` or `?focus=ai-solutions`)
- `/work/[slug]` — labelled case studies with role, status, sections, and public proof links
- `/about`, `/partners`, `/contact`, `/resume`, `/privacy`
- `/privacy/sandouk` — separate app policy
- `/llms.txt`, `/llms-full.txt`, `/llms.md`, `/profile.json` — machine-readable profile generated from the same stored content
- `/documents/*.pdf` — two engineering CVs and the capabilities brochure
- `/dashboard` — authenticated lead inbox and content editor

Legacy `/projects/*`, old `/services/*` slugs, and `/hire` redirect permanently. Unknown paths return a `noindex` 404.

## Content

`config/site.ts` holds the typed default content: identity, capabilities, projects, experience, metrics with sources, FAQ, form options, SEO, and structured-data copy. `config/legacy/site-v4.json` is the v4 migration baseline.

At runtime the dashboard-edited SQLite document wins. `schemaVersion: 7` reconciles the prior catalogs to the two pillars and Freedom Tech specialty, preserving existing canonical service edits. The original document is archived in `site_content_revisions` in the same transaction as the upgrade.

## Development

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Inquiry form

Inquiries are stored in SQLite first. Conditional optional detail fields follow the selected pillar: Mobile Development collects platform, app stage, existing codebase, and store status; AI Solutions collects workflow, inputs/outputs, and human approval. API responses distinguish storage success (`stored`) from notification delivery (`notified`, `notificationStatus`).

Optional Resend delivery is configured with:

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

- Rebuild audit and decisions: `docs/rebuild/`
- Public identity, proof guidance, and account updates: [docs/business/IDENTITY.md](docs/business/IDENTITY.md)
- Business operating system and Freedom Tech plans: `docs/business/`
