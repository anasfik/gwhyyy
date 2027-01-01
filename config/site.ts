export type ProjectMedia = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ProjectSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  ownership: string[];
  results: string[];
  stack: string[];
  link: string;
  signal?: string;
  featured: boolean;
  order: number;
  architecture: string[];
  role?: string;
  period?: string;
  status?: string;
  services?: string[];
  media?: ProjectMedia[];
  sections?: ProjectSection[];
  references?: { label: string; href: string; description: string }[];
};

export type EngagementShape = {
  title: string;
  summary: string;
  includes: string[];
  notIncluded: string[];
  proofSlug?: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string[];
  outcomes: string[];
  examples: string[];
  fit: string[];
  relatedProjects: string[];
  engagements?: EngagementShape[];
};

export type Capability = Service;

export type Metric = {
  value: string;
  label: string;
  source?: string;
};

const siteConfig = {
  "schemaVersion": 7,
  "seo": {
    "url": "https://gwhyyy.com",
    "title": "GWHYYY | Independent Product & AI Execution Partner",
    "titleTemplate": "%s | GWHYYY",
    "description": "Work directly with an independent engineering partner on Flutter apps, SDK integrations, AI workflows, and stalled software projects.",
    "keywords": [
      "Flutter developer",
      "mobile developer",
      "AI solutions engineer",
      "Dart",
      "iOS",
      "Android",
      "SDK integration",
      "API integration",
      "MCP",
      "AI agents",
      "tool calling",
      "Casablanca",
      "remote"
    ],
    "twitterHandle": "@gwhyyy"
  },
  "personal": {
    "name": "Mohamed Anas Fikhi",
    "handle": "GWHYYY",
    "title": "Independent Product & AI Execution Partner",
    "headline": "Bring me a problem. I’ll build the solution.",
    "summary": "I help product teams build and rescue Flutter apps, integrate APIs and SDKs, and put AI features into production.",
    "bio": "I am Mohamed Anas Fikhi, an independent mobile developer and AI solutions engineer based in Casablanca, working remotely worldwide. I build production Flutter apps for iOS and Android, SDK and API integrations, and practical AI features such as tool calling, MCP, retrieval, and human-approved workflows. My supporting work is in TypeScript, Node.js, APIs, and delivery.",
    "email": "work@gwhyyy.com",
    "phone": "+212760386573",
    "location": "Casablanca, Morocco",
    "workMode": "Working remotely worldwide"
  },
  "availability": {
    "available": true,
    "label": "Available for selected projects",
    "engagement": "Mobile Development and AI Solutions engagements"
  },
  "links": {
    "github": "https://github.com/anasfik",
    "linkedin": "https://linkedin.com/in/mohamed-anas-fikhi",
    "calendly": "https://calendly.com/ffikhi-aanas/30min",
    "email": "mailto:work@gwhyyy.com"
  },
  "metrics": [
    {
      "value": "Flutter",
      "label": "Production mobile client on Gathr",
      "source": "https://gathr.gives"
    },
    {
      "value": "SDK",
      "label": "Dart OpenAI is an unofficial typed client for OpenAI-compatible APIs",
      "source": "https://pub.dev/packages/dart_openai"
    },
    {
      "value": "Android + CLI",
      "label": "FlutterGuard uses one shared APK inspection engine",
      "source": "https://flutterguard.dev"
    }
  ],
  "projects": [
    {
      "slug": "gathr",
      "name": "Gathr",
      "category": "Production Flutter mobile app",
      "summary": "A production Flutter mobile app for community fundraising and impact, worked on as part of the Gathr team.",
      "problem": "Gathr needed a production mobile client that could make decentralized event data understandable and reliable for everyday users, alongside the backend services that support it.",
      "approach": "Built the Flutter application and its event-driven state layer, connected Nostr data, Node.js services, Firebase, and deployment infrastructure, and supported the product through production release.",
      "ownership": [
        "Flutter developer on the production mobile app (team role)",
        "Worked on event-driven application state and product flows",
        "Collaborated on backend and service integrations",
        "Contributed within a team across a 2023–2025 engagement"
      ],
      "results": [
        "Flutter client shipped for Android and iOS as part of the Gathr product team",
        "Public Google Play and App Store listings linked from gathr.gives",
        "Event-driven mobile state and backend service integrations",
        "Collaboration within a production team across a 2023–2025 engagement"
      ],
      "stack": [
        "Flutter",
        "Dart",
        "Nostr",
        "Node.js",
        "Firebase",
        "Linux"
      ],
      "link": "https://gathr.gives",
      "signal": "Production mobile app for community fundraising",
      "featured": true,
      "order": 1,
      "role": "Flutter developer (team role)",
      "period": "Dec 2023 – Sep 2025",
      "status": "Live product (team work)",
      "services": [
        "mobile-development"
      ],
      "architecture": [
        "Flutter client",
        "Event state",
        "Node.js services",
        "Nostr relays",
        "Firebase"
      ],
      "media": [
        {
          "src": "/work/gathr.webp",
          "alt": "Gathr homepage showing community fundraising screens on iOS and Android",
          "caption": "gathr.gives, October 2026.",
          "width": 1440,
          "height": 950
        }
      ],
      "sections": [
        {
          "title": "The product",
          "body": [
            "Gathr is a social product for connecting people with causes, communities, and fundraising. The public site distributes the app on the App Store and Google Play.",
            "The engineering problem was not a static feed. Events arrive continuously, state has to stay coherent, and the client has to remain usable when the network or a relay misbehaves."
          ]
        },
        {
          "title": "What I built",
          "body": [
            "As a Flutter developer on the Gathr team, I worked on the production mobile client, event-driven application state, and integration with the platform services behind community fundraising and impact flows.",
            "The public product is available through gathr.gives and its linked Android and iOS listings. I describe my team contribution rather than claiming sole ownership of the product."
          ],
          "bullets": [
            "Flutter application delivered for iOS and Android",
            "Event-driven state for decentralized data",
            "Node.js service integration",
            "Firebase and Linux infrastructure operation",
            "Production release support"
          ]
        },
        {
          "title": "Engineering decisions",
          "body": [
            "The client treats remote events as the source of change, not as a one-time fetch. That makes the interface react to new activity without forcing a full refresh, but it also means connection failures and duplicate events have to be handled explicitly.",
            "The work sat across client, services, and infrastructure. Keeping those boundaries clear was more valuable than introducing another abstraction layer."
          ]
        },
        {
          "title": "Scope and confidentiality",
          "body": [
            "Gathr is employer work. This page describes the public product and my stated responsibilities. It does not publish proprietary implementation details, internal metrics, customer information, or code owned by Gathr."
          ]
        }
      ],
      "references": [
        {
          "label": "Gathr website",
          "href": "https://gathr.gives",
          "description": "Public product site linking the current app listings."
        },
        {
          "label": "Google Play listing",
          "href": "https://play.google.com/store/apps/details?id=com.gathr.app&hl=en",
          "description": "Android listing linked from gathr.gives."
        },
        {
          "label": "App Store listing",
          "href": "https://apps.apple.com/us/app/gathr/id6774702690",
          "description": "iOS listing linked from gathr.gives."
        }
      ]
    },
    {
      "slug": "reqistry",
      "name": "Reqistry",
      "category": "API intelligence platform",
      "summary": "Reqistry helps developers and AI agents find, compare, and trust APIs through one shared catalog, with an Android app and MCP access to the same evidence.",
      "problem": "Finding an API is easy. Deciding whether to build on it means checking its authentication, documentation, pricing, browser support, and health. Those facts are scattered, and missing evidence can look like a clean bill of health.",
      "approach": "I built a shared catalog and evidence pipeline. The web interface helps people search and compare; the REST API and MCP server expose the same evidence to tools. Background workers collect observations and turn meaningful differences into change events.",
      "ownership": [
        "Product design and feature definition",
        "Next.js catalog, constrained search, API profiles, comparison, and submissions",
        "Fastify API, PostgreSQL schema, Redis caching, and authentication",
        "BullMQ worker: health probes, metadata, trust scores, alerts, backups",
        "MCP tools for discovery, comparison, trust checks, and integration snippets",
        "Operator dashboard and production release engineering"
      ],
      "results": [
        "Android app and web catalog for API discovery, profiles, and comparison",
        "Trust assessments and background observations that surface API change",
        "MCP tools that expose the same evidence to agents and developers",
        "Bounded actions designed around inspectable data rather than autonomous claims"
      ],
      "stack": [
        "TypeScript",
        "Fastify",
        "Next.js",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
        "MCP",
        "Flutter"
      ],
      "link": "https://reqistry.dev",
      "signal": "Shared API evidence for people and agents",
      "featured": true,
      "order": 2,
      "role": "Product owner and engineer",
      "status": "Live product",
      "services": [
        "mobile-development",
        "ai-solutions"
      ],
      "architecture": [
        "Web",
        "API",
        "Worker",
        "PostgreSQL",
        "MCP",
        "Android"
      ],
      "media": [
        {
          "src": "/work/reqistry-web.webp",
          "alt": "Reqistry homepage showing catalog search and category filters",
          "caption": "reqistry.dev: one catalog for humans and agents.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/reqistry-compare.webp",
          "alt": "Reqistry compare page for evaluating APIs side by side",
          "caption": "Comparison is backed by the same probe and trust data as the API.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/reqistry-api.webp",
          "alt": "Reqistry API detail page showing pricing, authentication, CORS, and health signals",
          "caption": "Each API profile exposes evidence rather than a single opaque score.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/reqistry-app.webp",
          "alt": "Reqistry Android app promotional image from Google Play showing discovery, project, and search screens",
          "caption": "The Android client is published on Google Play.",
          "width": 1080,
          "height": 2341
        }
      ],
      "sections": [
        {
          "title": "Choosing an integration",
          "body": [
            "A directory listing is a starting point. Before choosing an integration, a developer still needs to understand how it authenticates, what it costs, whether it works from a browser, and what evidence supports its reliability.",
            "I built Reqistry around that decision. Someone can browse a category, narrow a search, inspect an API profile, compare alternatives, and follow the change feed without stitching together separate tools."
          ]
        },
        {
          "title": "One catalog across the product",
          "body": [
            "The Next.js interface sits on a Fastify API, with PostgreSQL holding the catalog and observations. Redis supports caching and BullMQ jobs. Workers handle endpoint probes, metadata collection, trust history, and notifications outside the request path.",
            "I kept the agent layer thin. MCP tools call the consumer REST API rather than maintaining their own scoring rules. A developer inspecting a profile and an agent comparing APIs work from the same evidence."
          ],
          "bullets": [
            "Search by integration constraints and inspect API profiles",
            "Compare authentication, pricing, CORS, health, and trust evidence",
            "Follow observed changes through the changelog",
            "Submit a catalog addition for review rather than publishing it directly"
          ]
        },
        {
          "title": "Making uncertainty visible",
          "body": [
            "An API with little evidence should not look as dependable as one with well-supported signals. Trust assessments use the available observations, expose unknown factors, and report confidence alongside the score.",
            "The API computes the assessment from the record it serves. Stored worker scores support history and change detection, so an old aggregate does not silently stand in for the evidence a visitor is reading."
          ],
          "bullets": [
            "Health and response observations alongside documentation and authentication clarity",
            "Pricing, CORS, freshness, and OpenAPI availability treated as separate inputs",
            "Missing evidence remains unknown instead of becoming a positive result",
            "A production-readiness check backed by the same inputs as the MCP assessment"
          ]
        },
        {
          "title": "Boundaries that matter",
          "body": [
            "Public discovery reads do not require an account. Triggering a health check is a different operation: it is authenticated, rate-limited, and cooled down. Metadata fetches also need protection against requests into private networks.",
            "Comparison needs editorial judgment as well as matching fields. I use curated comparison pairs rather than generating a page for every possible combination of unrelated APIs. The product helps someone inspect a choice; its observations are not a guarantee about the provider."
          ],
          "bullets": [
            "Authenticated operational actions separated from public catalog reads",
            "SSRF-aware metadata collection and bounded API requests",
            "Conditional API responses with ETags",
            "Reviewed submissions and an operator audit trail"
          ]
        }
      ],
      "references": [
        {
          "label": "Browse Reqistry",
          "href": "https://reqistry.dev",
          "description": "Explore the catalog and the product interface."
        },
        {
          "label": "Inspect an API profile",
          "href": "https://reqistry.dev/apis/open-meteo-api",
          "description": "See the evidence presented for a concrete integration."
        },
        {
          "label": "Compare APIs",
          "href": "https://reqistry.dev/compare",
          "description": "Open the comparison workflow."
        },
        {
          "label": "Read the change feed",
          "href": "https://reqistry.dev/changelog",
          "description": "See how observed changes are surfaced."
        },
        {
          "label": "Connect an agent",
          "href": "https://docs.reqistry.dev/mcp/install",
          "description": "Read the MCP connection instructions."
        },
        {
          "label": "Explore the MCP tools",
          "href": "https://docs.reqistry.dev/mcp/tools",
          "description": "Inspect the discovery and integration tool contracts."
        }
      ]
    },
    {
      "slug": "dart-openai",
      "name": "Dart OpenAI",
      "category": "Unofficial Dart & Flutter SDK",
      "summary": "An unofficial, independently maintained Dart and Flutter SDK for the OpenAI API, including streaming, tool calling, and compatible endpoints.",
      "problem": "Dart and Flutter teams needed a maintained, typed way to use OpenAI APIs without rebuilding transport, streaming, response models, and provider compatibility in every product.",
      "approach": "Designed a developer-first package with typed clients for Responses, Chat, Realtime, Videos, Batch, fine-tuning, vector stores, evals, and administration, plus multiple clients for OpenAI-compatible providers.",
      "ownership": [
        "Created and maintain the package",
        "Designed the public API and typed models",
        "Implemented streaming, tool calling, and multi-provider support",
        "Wrote installation, quickstart, and API documentation"
      ],
      "results": [
        "Typed coverage for Responses, Chat, Realtime, Videos, Batch, fine-tuning, vector stores, evals, and administration",
        "Streaming responses and tool calling for real application flows",
        "Multiple isolated clients with independent configuration and no global state",
        "Documentation, examples, and a maintained public package on pub.dev"
      ],
      "stack": [
        "Dart",
        "Flutter",
        "OpenAI API",
        "SDK design",
        "Open source"
      ],
      "link": "https://pub.dev/packages/dart_openai",
      "signal": "Typed Dart & Flutter SDK for OpenAI-compatible APIs",
      "featured": true,
      "order": 3,
      "role": "Independent creator and maintainer",
      "status": "Published SDK (unofficial)",
      "services": [
        "mobile-development",
        "ai-solutions"
      ],
      "architecture": [
        "Dart client",
        "Typed models",
        "Streaming",
        "OpenAI / compatible APIs"
      ],
      "media": [
        {
          "src": "/work/dart-openai-diagram.png",
          "alt": "Diagram of the Dart OpenAI SDK: Flutter or Dart app uses typed requests, streaming, and tool calls through the SDK to OpenAI-compatible APIs.",
          "caption": "SDK flow: typed chat, streaming responses, and tool calls behind one Dart client, with explicit error handling and no official OpenAI affiliation.",
          "width": 1600,
          "height": 1000
        },
        {
          "src": "/work/dart-openai.webp",
          "alt": "Screenshot of the Dart OpenAI package listing on pub.dev.",
          "caption": "The published package listing on pub.dev.",
          "width": 1440,
          "height": 950
        }
      ],
      "sections": [
        {
          "title": "The problem",
          "body": [
            "OpenAI's API changes quickly. A Flutter product that hand-rolls HTTP calls, streaming, JSON models, retries, and provider quirks pays that cost again every time the API moves.",
            "Dart OpenAI gives mobile and backend teams one typed client they can keep across products, including Azure and OpenAI-compatible endpoints such as DeepSeek, LM Studio, and Ollama."
          ]
        },
        {
          "title": "What I built",
          "body": [
            "The package covers the API surfaces a production application actually uses, and keeps the public API small enough to learn in one sitting. It is an independent, unofficial SDK and is not endorsed by OpenAI."
          ],
          "bullets": [
            "Responses, Chat Completions, Realtime, Videos, Batch, fine-tuning, vector stores, evals, and administration",
            "Streaming responses and tool calling",
            "Multiple isolated clients with independent configuration",
            "Compatible-provider support without global state",
            "Documentation, examples, and a versioned pub.dev release"
          ]
        },
        {
          "title": "Engineering decisions",
          "body": [
            "The central design choice is typed access over a generic request wrapper. Callers get models and methods that match the API, while transport, headers, streaming, and error handling stay inside the package.",
            "Multiple clients matter for teams running production and staging accounts, or combining OpenAI with an Azure resource and a local model. Global mutable configuration makes that unsafe, so every client owns its configuration."
          ]
        },
        {
          "title": "Staying current",
          "body": [
            "OpenAI-compatible APIs move quickly. I maintain the package long-term, track API changes in releases, and keep the issue tracker open for problems and requests.",
            "Teams get a typed client they can pin, upgrade deliberately, and keep across products instead of re-deriving transport and streaming in every app. The package is MIT licensed and public on GitHub and pub.dev."
          ]
        }
      ],
      "references": [
        {
          "label": "GitHub source",
          "href": "https://github.com/anasfik/openai",
          "description": "Public source, issues, and release history for the Dart OpenAI package."
        },
        {
          "label": "pub.dev package",
          "href": "https://pub.dev/packages/dart_openai",
          "description": "Install the package in a Dart or Flutter project and read the quickstart."
        },
        {
          "label": "pub.dev changelog",
          "href": "https://pub.dev/packages/dart_openai/changelog",
          "description": "What changed between releases, in the package’s own record."
        }
      ]
    },
    {
      "slug": "replicate-dart",
      "name": "Replicate Dart",
      "category": "Unofficial community Dart SDK",
      "summary": "Bringing a community Replicate SDK up to the current API with typed predictions, streaming, lifecycle handling, and secure transport.",
      "problem": "The published community SDK was built against an older API surface and constrained consumers to an outdated Dart SDK range. The current official OpenAPI schema described typed predictions, streaming, models, deployments, training, files, and cancellation that the legacy client did not cover.",
      "approach": "Rebuilt the client against the current official Replicate OpenAPI snapshot: 26 paths and 36 HTTP operations plus documented SSE, typed prediction and error models, bearer authentication, an instance-scoped client with proxy support, real polling and SSE, cancellation, files, models, deployments, and training APIs.",
      "ownership": [
        "Independent maintenance of the community SDK; unofficial and not affiliated with Replicate",
        "OpenAPI coverage audit, typed model handling, and bearer authentication",
        "Secure transport design for browser or mobile clients through a backend proxy",
        "Prediction lifecycle, polling/SSE streaming, cancellation, and HTTP error handling",
        "Deterministic mock HTTP tests, analysis, JS compilation, and package dry-run checks"
      ],
      "results": [
        "26 API paths and 36 HTTP operations mapped from the current official OpenAPI snapshot, plus documented SSE",
        "Typed prediction, lifecycle, cancellation, and HTTP error models with no automatic retries for paid operations",
        "20/20 deterministic mock HTTP tests pass on Dart 3.3.4 and Dart 3.14.5",
        "Strict analysis and JS compilation pass; package dry-run reports zero warnings",
        "Version 2.0.0 is published on pub.dev."
      ],
      "stack": [
        "Dart",
        "HTTP",
        "SSE",
        "OpenAPI",
        "Mock testing"
      ],
      "link": "https://github.com/anasfik/replicate",
      "signal": "Community SDK revived against the current Replicate API",
      "featured": true,
      "order": 4,
      "role": "Independent maintainer (community SDK)",
      "status": "Published unofficial SDK · 2.0.0",
      "services": [
        "ai-solutions",
        "mobile-development"
      ],
      "architecture": [
        "Typed Replicate client",
        "Bearer auth + backend proxy",
        "Prediction lifecycle / SSE",
        "Models, deployments, training, files"
      ],
      "media": [
        {
          "src": "/work/replicate-dart-diagram.png",
          "alt": "Diagram of the Replicate Dart client: a Dart or Flutter app, or a backend proxy, sends bearer-authenticated requests to Replicate for predictions, streaming, models, deployments, training, and files.",
          "caption": "Package API flow: one typed client, bearer auth, proxy option for client apps, and no automatic retries for paid operations.",
          "width": 1600,
          "height": 1000
        }
      ],
      "sections": [
        {
          "title": "The problem",
          "body": [
            "Replicate Dart is a community-maintained, unofficial client for the Replicate HTTP API. The old client lagged the current API and its published package still constrained consumers to an older Dart SDK range.",
            "Bringing it forward meant reconciling the package with the current official API rather than patching individual endpoints."
          ]
        },
        {
          "title": "What I built",
          "body": [
            "The 2.0.0 line maps the current official OpenAPI snapshot to 26 paths and 36 HTTP operations plus documented SSE. It adds typed prediction and error models, bearer authentication, an instance-scoped client with proxy support, polling and SSE streaming, cancellation, files, models, deployments, and training APIs.",
            "The implementation lives on main through merged PR #9. The API coverage document records what was mapped and what remains outside the client."
          ],
          "bullets": [
            "Typed predictions, lifecycle states, and HTTP error handling",
            "Polling and SSE streaming with explicit cancellation",
            "Backend-proxy pattern for browser and mobile apps that must not hold provider tokens",
            "No automatic retries for paid operations"
          ]
        },
        {
          "title": "Verification and evidence",
          "body": [
            "Validation is deterministic and offline: 20 mock HTTP tests pass on Dart 3.3.4 and Dart 3.14.5, strict analysis is clean on both SDKs, browser JS compilation succeeds, and the package dry-run exits with zero warnings.",
            "The public proof is the repository history, merged PR #9, the API coverage audit, and the package page."
          ]
        },
        {
          "title": "Limits and release status",
          "body": [
            "This is community maintenance, not an official Replicate SDK and not a production adoption claim. No live authenticated API calls, physical-device integration, or complete provider CORS validation were performed.",
            "Version 2.0.0 is published on pub.dev."
          ]
        }
      ],
      "references": [
        {
          "label": "GitHub repository",
          "href": "https://github.com/anasfik/replicate",
          "description": "Public source for the community-maintained Replicate Dart SDK."
        },
        {
          "label": "2.0.0 implementation commit",
          "href": "https://github.com/anasfik/replicate/commit/7cbd3ceae8739bf7ebbb378bca88e9dc2b4fd374",
          "description": "Merged main update carrying the revived 2.0.0 implementation."
        },
        {
          "label": "Merged PR #9",
          "href": "https://github.com/anasfik/replicate/pull/9",
          "description": "Review record for the modernization, test plan, and constraints."
        },
        {
          "label": "API coverage audit",
          "href": "https://github.com/anasfik/replicate/blob/main/doc/API_COVERAGE.md",
          "description": "Maps the current official OpenAPI snapshot to the supported client surface."
        },
        {
          "label": "Published package on pub.dev",
          "href": "https://pub.dev/packages/replicate/versions/2.0.0",
          "description": "Published community SDK release 2.0.0."
        }
      ]
    },
    {
      "slug": "flutterguard",
      "name": "FlutterGuard",
      "category": "Flutter APK inspection tools",
      "summary": "An Android app and source-built CLI for inspecting Flutter APKs, powered by a shared engine that separates confirmed artifact facts from leads worth checking.",
      "problem": "A Flutter APK carries application code in libapp.so and configuration in bundled assets. Inspecting only Java bytecode misses part of what ships, while treating every recovered string as a vulnerability creates false alarms.",
      "approach": "I built a local inspection engine with Android and terminal entry points. Findings keep their source evidence and confidence, secrets are redacted by default, and only confirmed artifact facts contribute to the triage grade.",
      "ownership": [
        "Product scope, security boundaries and finding model",
        "Android app in Kotlin and Jetpack Compose",
        "Shared JVM engine for manifest, Dart library, asset, and signing-material inspection",
        "Confidence model, redaction, and evidence-backed reports",
        "CLI output safety, JSON/SARIF export, and CI gate behavior",
        "Product website, methodology, and inspection guides"
      ],
      "results": [
        "Android and CLI entry points running the same inspection engine",
        "On-device scans enforced by an app manifest without INTERNET permission",
        "Confirmed facts separated from suspected matches and inventory",
        "Redacted JSON and SARIF reports for terminal and CI workflows"
      ],
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "Android",
        "JVM",
        "Static analysis",
        "SARIF"
      ],
      "link": "https://flutterguard.dev",
      "signal": "Local APK evidence on Android and in CI",
      "featured": true,
      "order": 5,
      "role": "Product owner and engineer",
      "status": "Published product",
      "services": [
        "mobile-development"
      ],
      "architecture": [
        "Android app / CLI",
        "Shared JVM engine",
        "Bounded artifact readers",
        "Confidence + redaction",
        "Local reports / CI output"
      ],
      "media": [
        {
          "src": "/work/flutterguard-hero-site.webp",
          "alt": "FlutterGuard landing page with the headline Security audit any released Flutter app, beside a phone showing evidence-backed findings",
          "caption": "flutterguard.dev: inspect the release, keep the evidence on the phone.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/flutterguard-report.webp",
          "alt": "FlutterGuard report grade and findings screens showing severity counts, APK fingerprint and evidence-backed checks",
          "caption": "Each grade is a triage label backed by visible findings and provenance.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/flutterguard-inventory.webp",
          "alt": "FlutterGuard installed-app inventory and scan settings screens",
          "caption": "Discovery and controls: installed Flutter apps, scan history and secret reveal.",
          "width": 1440,
          "height": 950
        },
        {
          "src": "/work/flutterguard-evidence.webp",
          "alt": "FlutterGuard endpoints, routes and privacy screens",
          "caption": "Endpoints and route candidates are grouped as leads; reports stay local until exported.",
          "width": 1440,
          "height": 950
        }
      ],
      "sections": [
        {
          "title": "Inspecting what actually ships",
          "body": [
            "The source tree is not the artifact someone installs. A Flutter APK can contain bundled configuration, endpoint strings, native libraries, and package policy that deserve inspection after the build.",
            "I wanted that first pass to work where the APK already is: on a phone, or in a terminal beside a build. The tool reads the package as data. It does not execute the app or turn a string match into proof of exploitability."
          ]
        },
        {
          "title": "A shared engine, separate entry points",
          "body": [
            "The Android app, CLI, and engine are modules in the same repository. Both entry points use the JVM engine, so detection and reporting rules do not drift into separate implementations.",
            "On Android, someone can select an installed Flutter app or an APK, inspect findings, and keep reports in private app storage. The CLI takes an APK and writes redacted JSON, with optional SARIF output for a CI workflow. The CLI is built from source; the engine is a repository module rather than a published SDK."
          ],
          "bullets": [
            "Manifest and network-security policy",
            "Dart library strings, DEX, native libraries, and assets",
            "Endpoints and route candidates with their evidence sources",
            "Signing-scheme presence and certificate information"
          ]
        },
        {
          "title": "Confidence before a grade",
          "body": [
            "A central finding catalog separates confirmed artifact facts, suspected matches, and informational inventory. An unrecognized rule defaults to suspected, so adding a detector cannot accidentally promote its output to a confirmed fact.",
            "Only confirmed findings affect the triage grade. A manifest flag can be read directly; a token-shaped string still needs investigation. The report keeps that distinction visible and masks sensitive values by default."
          ],
          "bullets": [
            "Bounded readers for compressed entries and large binary inputs",
            "Evidence tied to the file or attribute that produced it",
            "Redaction shared by the report model and CLI output",
            "A triage grade, not a security certification"
          ]
        },
        {
          "title": "Safe operation on a phone and in CI",
          "body": [
            "The Android app has no INTERNET permission. A foreground service owns the scan, reports progress, and prevents interrupted work from being saved as a successful report. Reports leave the device through explicit export.",
            "The CLI protects the input APK and refuses existing output files. It renders reports before publishing them, stages writes, and rolls back a failed publication. Its optional confirmed-finding gate is evaluated after report publication, so a gate result cannot hide a scan or write failure."
          ],
          "bullets": [
            "Local scans; dependency builds and CI artifact uploads have separate network boundaries",
            "Progress and errors on stderr without recovered secret values",
            "Redacted reports before a CI gate result",
            "Protected input files and explicit output-failure handling"
          ]
        },
        {
          "title": "What the evidence cannot prove",
          "body": [
            "Static inspection does not prove that a credential works, an endpoint is reachable, or a component is exploitable. Extracted strings and symbols are not decompiled Dart source. Signing-scheme detection does not verify the cryptographic signature.",
            "The CLI scans an APK rather than assembling split packages or accepting an AAB. SARIF output is structurally checked locally; that check alone does not prove acceptance by a hosted code-scanning service."
          ]
        }
      ],
      "references": [
        {
          "label": "Explore FlutterGuard",
          "href": "https://flutterguard.dev",
          "description": "See the inspection workflow and product screens."
        },
        {
          "label": "Android app source",
          "href": "https://github.com/anasfik/FlutterGuard/tree/main/app",
          "description": "Inspect the Compose app, permissions, and scan service."
        },
        {
          "label": "Shared engine source",
          "href": "https://github.com/anasfik/FlutterGuard/tree/main/engine",
          "description": "Read the artifact readers, confidence model, and report code."
        },
        {
          "label": "CLI source",
          "href": "https://github.com/anasfik/FlutterGuard/tree/main/cli",
          "description": "Inspect command handling and output publication."
        },
        {
          "label": "CLI usage and limits",
          "href": "https://github.com/anasfik/FlutterGuard/blob/main/docs/cli.md",
          "description": "Build the CLI and understand reports and CI gate behavior."
        },
        {
          "label": "Inspection methodology",
          "href": "https://github.com/anasfik/FlutterGuard/blob/main/docs/METHODOLOGY.md",
          "description": "Review detector evidence and the boundaries of static analysis."
        }
      ]
    },
    {
      "slug": "flutter-copilot",
      "name": "Flutter Copilot",
      "category": "Open-source AI interface prototype",
      "summary": "Prototype exploring how a Flutter app can expose semantics to an AI agent so it can inspect and operate controls without screenshots or OCR.",
      "problem": "Visual screen agents depend on screenshots and OCR. An app that exposes its own semantic controls can give an agent a smaller, inspectable action surface.",
      "approach": "The public repository describes turning a Flutter app into an AI-operable interface through semantics and a bounded action schema, without overlays. It is a prototype, not a production product.",
      "ownership": [
        "Public open-source prototype repository",
        "Defines app-side semantic exposure and allowed controls"
      ],
      "results": [
        "Public GitHub repository labelled as an interface prototype",
        "Semantics-first approach instead of screenshots, OCR, or an overlay chatbot",
        "Bounded action surface that a host app can restrict",
        "Demo/example scope to be verified before production use"
      ],
      "stack": [
        "Flutter",
        "Dart",
        "AI interface semantics"
      ],
      "link": "https://github.com/anasfik/flutter_copilot",
      "signal": "Open-source prototype for AI-operable Flutter UI",
      "featured": false,
      "order": 6,
      "role": "Creator (prototype)",
      "status": "Open-source prototype",
      "services": [
        "mobile-development",
        "ai-solutions"
      ],
      "architecture": [
        "Flutter UI",
        "Semantics/action schema",
        "AI agent boundary"
      ],
      "media": [
        {
          "src": "/work/flutter-copilot-diagram.png",
          "alt": "Diagram of Flutter Copilot: an agent inspects the app's semantics tree, calls only allowed actions, and receives explicit error and recovery results.",
          "caption": "Prototype concept: semantic control exposure and an allow-listed action schema, without screenshot automation.",
          "width": 1600,
          "height": 1000
        }
      ],
      "sections": [
        {
          "title": "The idea",
          "body": [
            "Most mobile AI agents look at screenshots. Flutter Copilot explores a different boundary: let the app expose its semantic controls and allowed actions directly, so an agent can inspect state and act without OCR or an overlay chatbot."
          ]
        },
        {
          "title": "What is public",
          "body": [
            "The GitHub repository is public and describes the prototype. It is intentionally presented as an open-source experiment, not a production agent platform or a measured benchmark."
          ]
        },
        {
          "title": "Engineering boundaries",
          "body": [
            "Any app-side agent interface needs an explicit action schema, permission boundaries, and recoverable errors. This prototype is useful as a demonstration of the interaction model; production use requires threat modeling, auditing, and app-specific tests that are outside its current claim."
          ]
        }
      ],
      "references": [
        {
          "label": "GitHub repository",
          "href": "https://github.com/anasfik/flutter_copilot",
          "description": "Public prototype repository and description."
        }
      ]
    },
    {
      "slug": "sandouk",
      "name": "Sandouk",
      "category": "Offline-first Android app",
      "summary": "An Android app published by Gwhyyy on Google Play and described on its listing as offline-first, with no accounts or ads.",
      "problem": "People often need a simple personal record that works without an account, connectivity, or advertising.",
      "approach": "The public Google Play listing presents Sandouk as an offline-first app with no accounts or ads. Implementation details are not public, so this case stays limited to verified listing facts.",
      "ownership": [
        "Android app listing published under the Gwhyyy developer name",
        "Public privacy notice linked from this site"
      ],
      "results": [
        "Google Play listing under the Gwhyyy developer name",
        "Offline-first positioning stated on the public listing",
        "No accounts or ads stated on the listing",
        "Dedicated privacy notice at gwhyyy.com/privacy/sandouk"
      ],
      "stack": [
        "Android"
      ],
      "link": "https://play.google.com/store/apps/details?id=com.gwhyyy.sandouk&hl=en",
      "signal": "Offline-first Android app on Google Play",
      "featured": false,
      "order": 7,
      "role": "Independent developer (listing publisher Gwhyyy)",
      "status": "Google Play listing",
      "services": [
        "mobile-development"
      ],
      "architecture": [
        "Android app",
        "Offline-first experience",
        "No accounts stated"
      ],
      "media": [
        {
          "src": "/work/sandouk-flow.png",
          "alt": "Diagram of Sandouk's public listing description: an offline-first Android ledger with local records and export, no accounts, and no ads.",
          "caption": "Public listing flow only. Internal implementation details are not asserted.",
          "width": 1600,
          "height": 1000
        }
      ],
      "sections": [
        {
          "title": "The public product",
          "body": [
            "Sandouk is published on Google Play under the Gwhyyy developer name. The listing describes it as offline-first with no accounts or ads."
          ]
        },
        {
          "title": "Why it fits this portfolio",
          "body": [
            "It is a shipped Android app available through a public store listing, showing mobile delivery in a focused consumer utility rather than a client website."
          ]
        },
        {
          "title": "Verification limits",
          "body": [
            "This case intentionally avoids claims about internal architecture, storage format, exports, or unconfirmed screenshots. Only public listing facts and the public privacy notice are asserted."
          ]
        }
      ],
      "references": [
        {
          "label": "Google Play listing",
          "href": "https://play.google.com/store/apps/details?id=com.gwhyyy.sandouk&hl=en",
          "description": "Public listing showing publisher Gwhyyy and the offline-first description."
        },
        {
          "label": "Sandouk privacy notice",
          "href": "https://gwhyyy.com/privacy/sandouk",
          "description": "App-specific privacy notice published on this site."
        }
      ]
    },
    {
      "slug": "rollee-connect",
      "name": "Rollee Connect SDK",
      "category": "Fintech SDK",
      "summary": "A Flutter SDK that gives product teams a typed integration surface for Rollee's employment and income data.",
      "problem": "Rollee needed a Flutter integration layer that external product teams could adopt without learning internal API complexity or mishandling sensitive employment data.",
      "approach": "Designed and delivered the SDK around a small public API, typed data flow, an explicit authentication/session path, integration documentation, and a production handoff.",
      "ownership": [
        "Flutter SDK engineering during the 2023 engagement",
        "Public integration API design",
        "Typed data flow and error handling",
        "Developer documentation and integration examples"
      ],
      "results": [
        "Flutter SDK published on pub.dev for integrating Rollee employment and income data",
        "Typed integration surface and explicit authentication/session path",
        "SDK documentation and handover for host product teams",
        "Team contribution delivered during a 2023 engagement"
      ],
      "stack": [
        "Flutter",
        "Dart",
        "REST APIs",
        "SDK design",
        "Fintech"
      ],
      "link": "https://pub.dev/packages/getrollee_flutter_sdk",
      "signal": "Published Flutter SDK",
      "featured": false,
      "order": 8,
      "role": "Flutter SDK engineer (team role)",
      "period": "2023",
      "status": "Published SDK (team work)",
      "services": [
        "mobile-development"
      ],
      "architecture": [
        "Host app",
        "Rollee SDK",
        "Auth/session",
        "Rollee API"
      ],
      "media": [
        {
          "src": "/work/rollee.webp",
          "alt": "Rollee website showing employment, income, and scoring data product",
          "caption": "Rollee's public product surface, October 2026.",
          "width": 1440,
          "height": 950
        }
      ],
      "sections": [
        {
          "title": "The problem",
          "body": [
            "Employment and income verification is sensitive, multi-step, and easy to integrate badly. A host application needs a clear session model, typed results, and predictable failure states without coupling its codebase to Rollee's internal API.",
            "The SDK is the boundary between those concerns."
          ]
        },
        {
          "title": "What I built",
          "body": [
            "The Flutter SDK gives host apps a typed integration surface for Rollee employment and income data, with an explicit authentication and session path, integration documentation, and a small public API for product teams to adopt.",
            "I worked as a Flutter SDK engineer on the team during the 2023 engagement. This case describes the public package and my stated responsibilities only; it does not publish customer data or internal implementation details."
          ],
          "bullets": [
            "Flutter package with a small public integration API",
            "Typed request and response models",
            "Authentication and session flow",
            "Error states a host app can present",
            "Integration documentation and examples"
          ]
        },
        {
          "title": "Engineering decisions",
          "body": [
            "The SDK hides transport and internal endpoint shape while keeping the data typed for the host app. The public surface is intentionally narrow: initialize, authenticate, request, and handle a typed result.",
            "For fintech integrations, the failure path matters as much as the happy path. Network errors, expired sessions, and incomplete profiles need distinct, safe outcomes rather than a generic exception."
          ]
        },
        {
          "title": "Scope and confidentiality",
          "body": [
            "This page describes the public package and my stated engagement. It does not disclose Rollee's internal API, customer data, security implementation, or proprietary business logic. The public package and the company site are the supporting evidence."
          ]
        }
      ],
      "references": [
        {
          "label": "Rollee Connect on pub.dev",
          "href": "https://pub.dev/packages/getrollee_flutter_sdk",
          "description": "Public package page for the Flutter SDK."
        },
        {
          "label": "Rollee",
          "href": "https://getrollee.com",
          "description": "Rollee company website."
        }
      ]
    },
    {
      "slug": "dart-nostr",
      "name": "Dart Nostr",
      "category": "Open-source protocol SDK",
      "summary": "A published pure-Dart Nostr SDK for Dart and Flutter apps, with a public MIT-licensed source repository.",
      "problem": "Dart and Flutter developers building Nostr clients need reusable protocol utilities for relays, signing, and subscriptions instead of rebuilding them in every app.",
      "approach": "The dart_nostr package on pub.dev links to the anasfik/nostr repository. Package publication and source licensing are verified separately; neither implies an ongoing support commitment.",
      "ownership": [
        "Public source repository owned by anasfik",
        "Repository provides Dart Nostr protocol source",
        "Protocol areas described: relays, signing, subscriptions, encrypted messages, zaps, and media"
      ],
      "results": [
        "Public GitHub repository containing Dart Nostr protocol source and examples",
        "Relay, signing, and subscription APIs for Dart and Flutter apps",
        "Protocol areas include encrypted messages, zaps, identity, and media",
        "Published as dart_nostr on pub.dev, linked to the public source repository"
      ],
      "stack": [
        "Dart",
        "Nostr",
        "WebSockets",
        "Protocol design"
      ],
      "link": "https://github.com/anasfik/nostr",
      "signal": "Published Dart and Flutter protocol SDK",
      "featured": false,
      "order": 9,
      "role": "Independent SDK author",
      "status": "Published SDK",
      "services": [
        "mobile-development"
      ],
      "architecture": [
        "Dart SDK",
        "Nostr relay protocol",
        "Client applications"
      ],
      "media": [
        {
          "src": "/work/dart-nostr-diagram.png",
          "alt": "Historical illustration of the Dart Nostr source modules.",
          "caption": "Historical source overview; the published package is dart_nostr, linked below.",
          "width": 1600,
          "height": 1000
        }
      ],
      "sections": [
        {
          "title": "The problem",
          "body": [
            "Nostr is a protocol, not a product. A client needs relay handling, event signing, subscription streams, and careful handling of protocol edge cases. A shared Dart source repository can serve as a reference for that layer."
          ]
        },
        {
          "title": "What is public",
          "body": [
            "The anasfik/nostr repository is public and described as a pure-Dart SDK for Nostr apps. It lists relays, signing, subscriptions, encrypted messages, zaps, and media as its scope.",
            "The published package is dart_nostr, not the separate package named nostr. Its registry metadata links to anasfik/nostr. The repository has an MIT license."
          ]
        },
        {
          "title": "Verification limits",
          "body": [
            "Publication and repository licensing are public evidence, not a promise of future maintenance. Package homepage metadata may lag the repository; use the registry and source links below."
          ]
        }
      ],
      "references": [
        {
          "label": "Source repository",
          "href": "https://github.com/anasfik/nostr",
          "description": "Public GitHub repository owned by anasfik."
        },
        {
          "label": "Published package",
          "href": "https://pub.dev/packages/dart_nostr",
          "description": "Registry entry linking the published dart_nostr package to this repository."
        }
      ]
    },
    {
      "slug": "nostr-mind",
      "name": "NostrMind",
      "category": "Public AI monitoring prototype",
      "summary": "A config-driven Nostr monitoring worker that filters relay traffic, uses an AI relevance gate, stores insights in SQLite, and can send optional DM alerts.",
      "problem": "Nostr relays produce a lot of raw events. A monitoring tool needs filtering, local persistence, and careful alerting rather than a firehose of unfiltered messages.",
      "approach": "The public repository describes a config-driven worker with relay filters, an AI classification or relevance gate, SQLite insight storage, a dashboard, deduplication, and an optional throttled alert queue with local or cloud model failover.",
      "ownership": [
        "Public prototype repository",
        "Config-driven monitoring and classification pipeline"
      ],
      "results": [
        "Relay filtering and config-driven monitoring worker",
        "AI relevance gate and SQLite insight storage",
        "Deduplicated, throttled optional DM alerts",
        "Local Ollama or cloud failover and an agent-ready API"
      ],
      "stack": [
        "Nostr",
        "AI classification",
        "SQLite",
        "TypeScript/Node.js"
      ],
      "link": "https://github.com/anasfik/NostrMind",
      "signal": "AI-filtered Nostr monitoring prototype",
      "featured": false,
      "order": 10,
      "role": "Creator (public prototype)",
      "status": "Public prototype",
      "services": [
        "ai-solutions"
      ],
      "architecture": [
        "Relay worker",
        "AI relevance gate",
        "SQLite insights",
        "Alert queue"
      ],
      "media": [
        {
          "src": "/work/nostr-mind-pipeline.png",
          "alt": "Diagram of the NostrMind prototype pipeline: relay filters feed an AI relevance gate, SQLite insight storage, and deduplicated throttled DM alerts.",
          "caption": "Public repository pipeline as a prototype, with no accuracy or latency metrics claimed.",
          "width": 1600,
          "height": 1000
        }
      ],
      "sections": [
        {
          "title": "What it does",
          "body": [
            "NostrMind listens to Nostr relay traffic under filter rules, runs an AI relevance gate over candidate events, and stores insights for review. Optional DM alerts are deduplicated and throttled."
          ]
        },
        {
          "title": "Why it is background proof",
          "body": [
            "It is a secondary public example of applied AI in a real protocol workflow: bounded classification, local persistence, and optional human alerting rather than an autonomous agent claim."
          ]
        },
        {
          "title": "Prototype limits",
          "body": [
            "The repository is a prototype and not a hosted service or production guarantee. A recognized license was not found, so public visibility does not imply permission to reuse it. No accuracy, latency, or user metrics are claimed."
          ]
        }
      ],
      "references": [
        {
          "label": "GitHub repository",
          "href": "https://github.com/anasfik/NostrMind",
          "description": "Public repository describing the monitoring worker and its pipeline."
        }
      ]
    }
  ],
  "capabilities": [
    {
      "slug": "mobile-development",
      "title": "Mobile Development",
      "summary": "Production Flutter apps for iOS and Android, plus SDK and API integrations, release checks, and improvements to existing mobile codebases.",
      "detail": [
        "I build Flutter mobile apps with Dart for iOS and Android, focusing on the flows a product needs to release: offline-friendly state, typed API and SDK integration, clear loading and failure states, and a release path your team can operate.",
        "When an app already exists, I audit the current codebase, isolate the riskiest flow, and ship a focused feature sprint or release-readiness pass. Backend work stays supporting scope: the API contract, data persistence, or integration surface needed by the mobile product."
      ],
      "outcomes": [
        "Flutter apps for iOS and Android",
        "Existing Flutter product audit or feature sprint",
        "Dart SDKs and typed API integration",
        "Offline-first storage and resilient state flows",
        "Release checks, CI, and store-readiness support",
        "Clear technical handover and documentation"
      ],
      "examples": [
        "Requirements to first releasable mobile flow",
        "Audit a Flutter codebase and unblock release",
        "Integrate an SDK, API, or MCP surface into a mobile product"
      ],
      "fit": [
        "Good fit: a product team needs a Flutter mobile feature, app, SDK integration, or release-readiness pass.",
        "Good fit: the work is mobile-first, with backend or API scope only as needed to support the app.",
        "Not a fit for generic brochure websites, standalone backend/infrastructure consulting, or open-ended maintenance with no target outcome."
      ],
      "engagements": [
        {
          "title": "Mobile MVP or feature sprint",
          "summary": "Take one essential flow from requirements or a rough prototype to a tested Flutter build you can put in front of users.",
          "includes": ["Flutter screens and state for one scoped flow", "Typed API or SDK integration", "Acceptance checks and build notes"],
          "notIncluded": ["Unlimited scope or speculative screens", "Store marketing, ASO, or paid user acquisition"],
          "proofSlug": "gathr"
        },
        {
          "title": "Flutter app audit and release-readiness pass",
          "summary": "Review an existing Flutter codebase, isolate the riskiest release blocker, and ship a focused fix with a regression check.",
          "includes": ["Codebase and release-risk review", "Smallest fix for the agreed blocker", "Regression test and handover notes"],
          "notIncluded": ["Full rewrite by default", "Guaranteed store approval or crash-free claims"],
          "proofSlug": "flutterguard"
        },
        {
          "title": "SDK, API, or MCP integration",
          "summary": "Integrate a third-party API, package, or MCP surface behind a typed mobile boundary with explicit failure states.",
          "includes": ["Typed client boundary and error mapping", "Auth and session flow where needed", "Docs and an integration example"],
          "notIncluded": ["Standalone backend infrastructure consulting", "Unsupported uptime or provider SLA guarantees"],
          "proofSlug": "rollee-connect"
        }
      ],
      "relatedProjects": [
        "gathr",
        "reqistry",
        "flutterguard",
        "rollee-connect",
        "sandouk",
        "dart-openai",
        "flutter-copilot"
      ]
    },
    {
      "slug": "ai-solutions",
      "title": "AI Solutions",
      "summary": "Practical AI features built into real products: typed LLM integration, tool calling, MCP, retrieval, human-approved workflows, and bounded evaluation.",
      "detail": [
        "I integrate AI where it improves a defined product workflow: typed model clients, streaming responses, tool calling, MCP connections, retrieval over your content, and approval steps where a human must stay in control.",
        "The focus is production behavior rather than a demo: explicit permissions, structured outputs, fallback paths, observable latency and cost, and tests for failure modes. I do not claim to train foundation models or sell generic AI strategy."
      ],
      "outcomes": [
        "Typed LLM API integration for mobile or web products",
        "Tool calling, MCP connections, and bounded agent actions",
        "Retrieval and document workflows over your data",
        "Human-in-the-loop approval and permission boundaries",
        "Evaluation, guardrails, and fallback behavior",
        "AI features integrated into an existing product workflow"
      ],
      "examples": [
        "Add a scoped AI assistant or automation to an existing product",
        "Connect an app to MCP tools with explicit permissions",
        "Harden a fragile LLM prototype for production use"
      ],
      "fit": [
        "Good fit: you have a defined AI feature, workflow, or integration that must work inside a real product.",
        "Good fit: the project needs typed integration, evaluation, and human approval more than model training.",
        "Not a fit for foundation-model training, generic AI hype, speculative autonomy, or unsupported enterprise procurement."
      ],
      "engagements": [
        {
          "title": "AI workflow discovery and prototype",
          "summary": "Take one defined workflow, build a working prototype with representative inputs, and establish what must stay human-approved.",
          "includes": ["One scoped workflow with sample inputs and outputs", "Evaluation checklist and failure path", "Prototype handover with explicit limits"],
          "notIncluded": ["Foundation-model training", "Generic AI strategy decks or speculative autonomy"],
          "proofSlug": "flutter-copilot"
        },
        {
          "title": "Integrate AI into a shipped product",
          "summary": "Add a bounded AI feature to an existing mobile or web product with typed outputs, permissions, and observable failure handling.",
          "includes": ["Typed LLM integration and structured outputs", "Tool permissions, timeouts, and fallback behavior", "Evaluation set and rollout notes"],
          "notIncluded": ["Undefined accuracy guarantees", "Unbounded autonomous actions on user data"],
          "proofSlug": "dart-openai"
        },
        {
          "title": "Bounded agent or MCP workflow",
          "summary": "Connect an app to MCP tools or a retrieval workflow with explicit allow-lists and human approval for consequential actions.",
          "includes": ["Allow-listed tool and action boundaries", "Retrieval over agreed content", "Human approval steps and audit notes"],
          "notIncluded": ["Access to credentials or systems outside the agreed scope", "Unreviewed background actions"],
          "proofSlug": "reqistry"
        }
      ],
      "relatedProjects": [
        "reqistry",
        "dart-openai",
        "replicate-dart",
        "flutter-copilot",
        "nostr-mind"
      ]
    },
    {
      "slug": "freedom-tech",
      "title": "Nostr, Lightning & Freedom Tech",
      "summary": "Dart and Flutter SDK work, open-protocol integrations, and interoperability tests for wallet and decentralized product teams.",
      "detail": [
        "Start with a specific integration or behavior to verify. Existing work includes Dart Nostr, Flutter Nostr, and relay tooling. Payment and messaging work is scoped against the upstream libraries and your requirements.",
        "Payment integrations use test networks and explicit permissions. I do not offer custody or cryptographic certification."
      ],
      "outcomes": [
        "Nostr clients, SDKs, and relay tooling",
        "Messaging interoperability checks",
        "Lightning or Nostr Wallet Connect sandbox integration",
        "Read-only decentralized discovery tools"
      ],
      "examples": [
        "Deliver a missing Dart or Flutter protocol integration",
        "Test interoperability between two clients",
        "Integrate a sandbox payment flow with explicit authorization"
      ],
      "fit": [
        "You need a scoped integration for a wallet, protocol library, or decentralized application."
      ],
      "relatedProjects": ["dart-nostr", "nostr-mind"]
    }
  ],
  "stackGroups": [
    {
      "label": "Mobile",
      "items": [
        "Flutter",
        "Dart",
        "iOS",
        "Android",
        "Kotlin native integrations",
        "State management",
        "Offline-first storage",
        "Flutter testing & CI"
      ]
    },
    {
      "label": "AI Solutions",
      "items": [
        "LLM APIs",
        "Streaming responses",
        "Tool calling",
        "MCP",
        "Structured outputs",
        "Retrieval",
        "Evaluation & guardrails"
      ]
    },
    {
      "label": "Supporting engineering",
      "items": [
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "SQLite",
        "Redis",
        "REST APIs",
        "WebSockets",
        "Docker & Linux"
      ]
    },
    {
      "label": "Delivery",
      "items": [
        "CI/CD",
        "Release checks",
        "Monitoring",
        "Technical documentation"
      ]
    }
  ],
  "aiReliability": [
    "Structured outputs validated before they reach application state",
    "Bounded tool permissions with explicit allow-lists",
    "Retries with timeouts and clear failure paths",
    "Human approval for consequential AI actions",
    "Observable latency and cost boundaries",
    "Deterministic software tests around model-dependent paths"
  ],
  "process": [
    {
      "step": "01",
      "title": "Talk it through",
      "description": "Bring the mobile flow or AI workflow that needs to work. We identify the narrowest releasable outcome and the constraints."
    },
    {
      "step": "02",
      "title": "Get a written scope",
      "description": "You get a short scope with deliverables, assumptions, what is out of scope, and acceptance checks before work starts."
    },
    {
      "step": "03",
      "title": "Watch it take shape",
      "description": "I build in small verifiable slices, sharing working versions and decisions while keeping proof links honest."
    },
    {
      "step": "04",
      "title": "Receive a running system",
      "description": "You get the tested delivery, documentation for the parts your team will run, and a clear handover."
    }
  ],
  "experience": [
    {
      "id": "gathr",
      "company": "Gathr",
      "role": "Software Engineer / Flutter Developer (team role)",
      "period": "Dec 2023 – Sep 2025",
      "type": "Remote",
      "scope": "Worked on a production Flutter mobile app for community fundraising and impact, including event-driven state and service integrations.",
      "stack": [
        "Flutter",
        "Dart",
        "Nostr",
        "Node.js",
        "Firebase",
        "Linux"
      ],
      "link": "https://gathr.gives"
    },
    {
      "id": "rollee",
      "company": "Rollee",
      "role": "Flutter SDK Engineer (team role)",
      "period": "Jul 2023 – Aug 2023",
      "type": "Remote",
      "scope": "Built and documented the Rollee Connect Flutter SDK for typed employment and income data integration.",
      "stack": [
        "Flutter",
        "Dart",
        "REST",
        "SDK"
      ],
      "link": "https://pub.dev/packages/getrollee_flutter_sdk"
    }
  ],
  "problems": [
    "Our Flutter app needs another feature without destabilizing release.",
    "We have an API or SDK, but integrating it into our app is taking too long.",
    "We need AI in the product, but only where it is bounded and reviewable.",
    "Our AI prototype works in a demo, not yet in the real workflow."
  ],
  "faq": [
    {
      "question": "Can you work on an existing Flutter app?",
      "answer": "Yes. I start with a focused audit of the current codebase, isolate the riskiest flow, and scope a release-readiness pass or feature sprint."
    },
    {
      "question": "Do you take on small mobile tasks?",
      "answer": "Yes, when the task has a clear outcome and enough context to verify. A concrete feature, SDK integration, or release fix is often a good fit."
    },
    {
      "question": "Can you build a mobile app from scratch?",
      "answer": "Yes. I scope the first releasable flow before proposing a wider build, so the app can be tested with real users sooner and without unnecessary surface area."
    },
    {
      "question": "Do you work remotely?",
      "answer": "Yes. I am based in Casablanca, Morocco and work remotely with product teams worldwide."
    },
    {
      "question": "What does a Mobile Development engagement include?",
      "answer": "A written scope with deliverables, acceptance checks, and explicit out-of-scope items. Engagements can start from requirements, an existing codebase, an SDK integration, or a release-readiness audit."
    },
    {
      "question": "What does an AI Solutions engagement include?",
      "answer": "A defined AI feature or workflow, with typed integration, permissions, failure handling, and evaluation. I focus on practical product integration, not foundation-model training or generic AI strategy."
    },
    {
      "question": "What happens after I send an inquiry?",
      "answer": "Your inquiry is stored in my queue and I review it by email. If you do not hear back or the form fails, email work@gwhyyy.com directly."
    },
    {
      "question": "Do you provide maintenance after launch?",
      "answer": "Only as an explicit, scoped follow-up. I prefer handing over running systems with documentation your team can operate."
    },
    {
      "question": "How quickly can we start?",
      "answer": "I confirm availability after reviewing the scope. The first step is a short conversation about the outcome and constraints, not a fixed speed promise."
    },
    {
      "question": "What do you need to quote a project?",
      "answer": "The target user or workflow, the current product or codebase if one exists, the main constraint, and what success should look like. I can then propose a concise scope."
    },
    {
      "question": "Who will I actually work with?",
      "answer": "Me directly. GWHYYY is my independent practice; I do not present it as an agency and I do not hand your project to an account manager."
    }
  ],
  "serviceOptions": [
    {
      "slug": "mobile-development",
      "label": "Mobile Development"
    },
    {
      "slug": "ai-solutions",
      "label": "AI Solutions"
    },
    {
      "slug": "freedom-tech",
      "label": "Nostr, Lightning & Freedom Tech"
    },
    {
      "slug": "not-sure",
      "label": "Not sure yet"
    }
  ],
  "projectStages": [
    {
      "slug": "new-idea",
      "label": "New idea"
    },
    {
      "slug": "existing-product",
      "label": "Existing product"
    },
    {
      "slug": "existing-system-problem",
      "label": "Existing system with a problem"
    },
    {
      "slug": "not-sure",
      "label": "Not sure"
    }
  ],
  "contactMethods": [
    "Email",
    "Video call",
    "Either"
  ],
  "copy": {
    "brand": {
      "name": "GWHYYY",
      "signature": "Independent Product & AI Execution Partner"
    },
    "nav": {
      "links": [
        {
          "label": "Work",
          "href": "/work"
        },
        {
          "label": "Mobile Development",
          "href": "/services/mobile-development"
        },
        {
          "label": "AI Solutions",
          "href": "/services/ai-solutions"
        },
        {
          "label": "About",
          "href": "/about"
        }
      ],
      "availableLabel": "Available for selected projects",
      "primaryCta": "Discuss a project",
      "secondaryCta": "View selected work",
      "resumeLabel": "Résumé"
    },
    "hero": {
      "eyebrow": "Casablanca, Morocco · Working remotely worldwide",
      "title": "Bring me a problem. I’ll build the solution.",
      "subline": "I build and rescue Flutter apps, integrate APIs and SDKs, and put practical AI features into production.",
      "ctaPrimary": "Discuss a project",
      "ctaSecondary": "View selected work",
      "resumeLabel": "View résumé",
      "proofLabel": "Selected mobile and AI proof"
    },
    "work": {
      "heading": "Selected mobile and AI work",
      "body": "Production apps, open-source SDKs, team contributions, and prototypes, each labelled with its role and evidence.",
      "allLink": "View all work"
    },
    "services": {
      "heading": "Mobile development and practical AI solutions.",
      "body": "Flutter mobile delivery and applied AI are the two core services. I also take on focused open-protocol integrations."
    },
    "contact": {
      "eyebrow": "Start a conversation",
      "heading": "Tell me what you are building.",
      "body": "Share the mobile flow or AI workflow you need to ship. Required fields are name, email, service area, project stage, and a short description; other context is optional.",
      "successHeading": "Inquiry saved.",
      "successBody": "Your inquiry is in the queue. I review inquiries by email; you can also email work@gwhyyy.com directly.",
      "againLabel": "Send another inquiry",
      "submitLabel": "Send inquiry",
      "sendingLabel": "Sending…",
      "errorMessage": "The inquiry could not be sent. Your text has been kept in this form. Try again, or email work@gwhyyy.com.",
      "fieldName": "Name",
      "fieldEmail": "Email",
      "fieldService": "What do you need?",
      "fieldStage": "Project stage",
      "fieldDescription": "What are you trying to build?",
      "fieldCompany": "Company",
      "fieldWebsite": "Company website",
      "fieldTimeframe": "Timeframe",
      "fieldContactMethod": "Contact method",
      "fieldExtra": "Anything else?",
      "optional": "Optional",
      "privacyNote": "I store this inquiry only to review and respond. Do not include passwords, keys, or sensitive personal data. Privacy notice.",
      "mobileDetailsLabel": "A few optional mobile details",
      "mobilePlatform": "Mobile platform",
      "mobileAppStage": "App stage",
      "mobileCodebase": "Existing codebase",
      "mobileStoreStatus": "Store status",
      "aiDetailsLabel": "A few optional AI workflow details",
      "aiWorkflow": "AI workflow",
      "aiInputsOutputs": "Inputs and outputs",
      "aiHumanApproval": "Human approval",
      "notSureLabel": "Not sure yet"
    },
    "footer": {
      "blurb": "Independent mobile developer and AI solutions engineer building production Flutter apps and practical AI features.",
      "navigateHeading": "Navigate",
      "connectHeading": "Connect",
      "linkServices": "Services",
      "linkWork": "Work",
      "linkAbout": "About",
      "linkResume": "Résumé",
      "linkContact": "Contact",
      "linkPrivacy": "Privacy",
      "linkEmail": "Email",
      "linkSchedule": "Schedule a call"
    },
    "project": {
      "backLabel": "All work",
      "contextHeading": "The challenge",
      "nextPrefix": "Next project",
      "openCta": "Visit project",
      "relatedHeading": "Related services",
      "ctaHeading": "Have a similar problem?",
      "ctaBody": "Tell me what you are trying to ship and where the current product or codebase stands.",
      "metaRole": "Role",
      "metaPeriod": "Period",
      "metaStatus": "Status",
      "metaStack": "Stack",
      "evidenceLabel": "Evidence and outcomes",
      "mediaLabel": "Product views",
      "outcomeLabel": "Outcome",
      "platformsLabel": "Platforms"
    },
    "servicesPage": {
      "heading": "Mobile development and practical AI solutions.",
      "body": "Production Flutter apps and practical AI are my two core services. Freedom Tech covers focused work on open protocols. Choose the closest fit, or start with a short inquiry.",
      "ctaHeading": "Not sure which service fits?",
      "ctaBody": "Choose “Not sure yet” and describe the outcome you need; I will help identify whether it is a mobile build, an AI workflow, or a focused first step."
    },
    "about": {
      "heading": "Mobile products, built for release.",
      "body": "I am Mohamed Anas Fikhi, an independent mobile developer and AI solutions engineer. I build production Flutter apps and practical AI features, with API, SDK, and supporting backend work only where the product needs it.",
      "principlesHeading": "How I work",
      "principles": [
        {
          "title": "Evidence before adjectives",
          "body": "Claims come with public links or stay qualitative. Status labels distinguish live products, published SDKs, team contributions, and prototypes."
        },
        {
          "title": "Small systems owned end to end",
          "body": "We scope one releasable outcome, build it in verifiable slices, and test the real path before handover."
        },
        {
          "title": "Direct communication",
          "body": "You work with me directly. No account managers, no handoffs to an invisible team."
        }
      ],
      "ctaHeading": "Work with me directly.",
      "ctaBody": "Describe the mobile flow or AI workflow you need to ship. I will review it and reply by email or schedule a call."
    },
    "workPage": {
      "heading": "Selected work",
      "body": "Production mobile apps, SDKs, team contributions, and prototypes. Filter by Mobile Development or AI Solutions; every card states ownership and status."
    },
    "contactPage": {
      "heading": "Tell me what you are building.",
      "body": "Share the mobile flow or AI workflow you need to ship. I review every inquiry directly.",
      "asideHeading": "What happens next",
      "asideSteps": [
        "You send a short inquiry with the required fields.",
        "I review the fit and constraints from the details you shared.",
        "If it is a fit, I reply by email to schedule a focused conversation."
      ],
      "emailHeading": "Prefer email?",
      "emailBody": "Email work@gwhyyy.com directly. I read inquiries and reply from the same address.",
      "availabilityHeading": "Availability"
    },
    "privacy": {
      "heading": "Privacy notice",
      "body": "This notice explains what this website collects and why. It covers the website, not the separate Sandouk application."
    },
    "notFound": {
      "label": "404",
      "heading": "Page not found.",
      "body": "The page may have moved or the link may be outdated. Try selected work or the homepage.",
      "homeCta": "Go home",
      "workCta": "View work"
    },
    "structured": {
      "serviceName": "GWHYYY | Mobile Development, AI Solutions & Freedom Tech",
      "areaServed": "Worldwide",
      "geoRegion": "MA-05",
      "alternateNames": [
        "Anas Fikhi",
        "anasfik",
        "Mohamed Anas Fikhi"
      ],
      "firstName": "Mohamed Anas",
      "lastName": "Fikhi",
      "username": "gwhyyy",
      "siteName": "GWHYYY",
      "language": "en"
    },
    "social": {
      "footerLine": "MOBILE DEVELOPMENT / AI SOLUTIONS / FLUTTER / MCP",
      "caseStudyLabel": "GWHYYY / WORK",
      "portfolioLabel": "GWHYYY / PRODUCT + AI"
    },
    "resume": {
      "eyebrow": "GWHYYY / Résumé",
      "summary": "Mobile Developer & AI Solutions Engineer building production Flutter apps for iOS and Android and practical AI features for real product workflows.",
      "sectionExperience": "Experience",
      "sectionProjects": "Selected projects",
      "sectionCapabilities": "Services",
      "sectionStack": "Technical stack"
    }
  }
};

type Mutable<T> = T extends string ? string : T extends number ? number : T extends boolean ? boolean : T extends readonly (infer U)[] ? Mutable<U>[] : T extends object ? { -readonly [K in keyof T]: Mutable<T[K]> } : T;
type LiteralSiteConfig = Mutable<typeof siteConfig>;

export type SiteConfig = Omit<
  LiteralSiteConfig,
  "projects" | "capabilities" | "metrics" | "serviceOptions" | "projectStages"
> & {
  projects: Project[];
  capabilities: Service[];
  metrics: Metric[];
  serviceOptions: { slug: string; label: string }[];
  projectStages: { slug: string; label: string }[];
};

export const defaultSiteContent = siteConfig as unknown as SiteConfig;
export const projects: Project[] = [...(siteConfig.projects as unknown as Project[])].sort((a, b) => a.order - b.order);
export function getProject(slug: string): Project | undefined { return projects.find((project) => project.slug === slug); }
export function getService(slug: string): Service | undefined { return defaultSiteContent.capabilities.find((service) => service.slug === slug); }
export default siteConfig;
