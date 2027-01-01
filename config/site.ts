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

export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string[];
  outcomes: string[];
  examples: string[];
  fit: string[];
  relatedProjects: string[];
};

export type Capability = Service;

export type Metric = {
  value: string;
  label: string;
  source?: string;
};

const siteConfig = {
  schemaVersion: 6,
  seo: {
    url: "https://gwhyyy.com",
    title: "GWHYYY — Independent Product & AI Execution Partner",
    titleTemplate: "%s | GWHYYY",
    description:
      "Product delivery, business automation, app rescue, API and AI integrations, research and delivery partnerships for founders, businesses and agencies.",
    keywords: [
      "Mohamed Anas Fikhi",
      "GWHYYY",
      "independent software engineer",
      "product builder",
      "AI integration engineer",
      "API integration freelancer",
      "Flutter developer",
      "SDK engineer",
      "backend engineer",
      "automation engineer",
      "remote software engineer Morocco",
    ],
    twitterHandle: "@gwhyyy",
  },
  personal: {
    name: "Mohamed Anas Fikhi",
    handle: "GWHYYY",
    title: "Independent Product & AI Execution Partner",
    headline: "Bring me a problem. I’ll build the solution.",
    summary:
      "I help founders, businesses and agencies build, automate, fix and discover — with clear scope and direct ownership.",
    bio:
      "GWHYYY is my independent practice for product delivery, automation, integration, remediation and research. I work directly with founders, businesses and agencies worldwide, with a foundation in Flutter, Dart, backend systems and production engineering.",
    email: "work@gwhyyy.com",
    phone: "+212760386573",
    location: "Casablanca, Morocco",
    workMode: "Working remotely worldwide",
  },
  availability: {
    available: true,
    label: "Available for selected projects",
    engagement:
      "Selected projects, fixed-price sprints, remote engineering contracts and ongoing agency or founder partnerships.",
  },
  links: {
    github: "https://github.com/anasfik",
    linkedin: "https://linkedin.com/in/mohamed-anas-fikhi",
    calendly: "https://calendly.com/ffikhi-aanas/30min",
    email: "mailto:work@gwhyyy.com",
  },
  metrics: [
    { value: "3,090", label: "APIs tracked by Reqistry", source: "reqistry.dev, 28 Oct 2026" },
    { value: "664", label: "GitHub stars on Dart OpenAI", source: "GitHub, 28 Oct 2026" },
    { value: "18k", label: "Downloads shown on pub.dev", source: "pub.dev, 28 Oct 2026" },
    { value: "5K+", label: "Reqistry Android downloads", source: "Google Play, 28 Oct 2026" },
  ],
  projects: [
    {
      slug: "reqistry",
      name: "Reqistry",
      category: "API intelligence platform",
      summary:
        "An API catalog with health and trust evidence, built for developers choosing integrations and agents working through MCP.",
      problem:
        "Finding an API is easy. Deciding whether to build on it means checking its authentication, documentation, pricing, browser support, and health. Those facts are scattered, and missing evidence can look like a clean bill of health.",
      approach:
        "I built a shared catalog and evidence pipeline. The web interface helps people search and compare; the REST API and MCP server expose the same evidence to tools. Background workers collect observations and turn meaningful differences into change events.",
      ownership: [
        "Product design and feature definition",
        "Next.js catalog, constrained search, API profiles, comparison, and submissions",
        "Fastify API, PostgreSQL schema, Redis caching, and authentication",
        "BullMQ worker: health probes, metadata, trust scores, alerts, backups",
        "MCP tools for discovery, comparison, trust checks, and integration snippets",
        "Operator dashboard and production release engineering",
      ],
      results: [
        "Search, profiles, and comparison backed by shared catalog evidence",
        "Trust assessments that expose missing evidence and confidence",
        "The same discovery and comparison workflows available through MCP",
        "Background observations connected to a public change feed",
      ],
      stack: ["TypeScript", "Fastify", "Next.js", "PostgreSQL", "Prisma", "Redis", "BullMQ", "MCP", "Flutter"],
      link: "https://reqistry.dev",
      signal: "Shared API evidence for people and agents",
      featured: true,
      order: 1,
      role: "Product owner and engineer",
      status: "Live",
      services: ["product-engineering", "integrations-infrastructure", "ai-engineering"],
      architecture: ["Web", "API", "Worker", "PostgreSQL", "MCP", "Android"],
      media: [
        {
          src: "/work/reqistry-web.webp",
          alt: "Reqistry homepage showing catalog search and category filters",
          caption: "reqistry.dev: one catalog for humans and agents.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/reqistry-compare.webp",
          alt: "Reqistry compare page for evaluating APIs side by side",
          caption: "Comparison is backed by the same probe and trust data as the API.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/reqistry-api.webp",
          alt: "Reqistry API detail page showing pricing, authentication, CORS, and health signals",
          caption: "Each API profile exposes evidence rather than a single opaque score.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/reqistry-app.webp",
          alt: "Reqistry Android app promotional image from Google Play showing discovery, project, and search screens",
          caption: "The Android client is published on Google Play.",
          width: 1080,
          height: 2341,
        },
      ],
      sections: [
        {
          title: "Choosing an integration",
          body: [
            "A directory listing is a starting point. Before choosing an integration, a developer still needs to understand how it authenticates, what it costs, whether it works from a browser, and what evidence supports its reliability.",
            "I built Reqistry around that decision. Someone can browse a category, narrow a search, inspect an API profile, compare alternatives, and follow the change feed without stitching together separate tools.",
          ],
        },
        {
          title: "One catalog across the product",
          body: [
            "The Next.js interface sits on a Fastify API, with PostgreSQL holding the catalog and observations. Redis supports caching and BullMQ jobs. Workers handle endpoint probes, metadata collection, trust history, and notifications outside the request path.",
            "I kept the agent layer thin. MCP tools call the consumer REST API rather than maintaining their own scoring rules. A developer inspecting a profile and an agent comparing APIs work from the same evidence.",
          ],
          bullets: [
            "Search by integration constraints and inspect API profiles",
            "Compare authentication, pricing, CORS, health, and trust evidence",
            "Follow observed changes through the changelog",
            "Submit a catalog addition for review rather than publishing it directly",
          ],
        },
        {
          title: "Making uncertainty visible",
          body: [
            "An API with little evidence should not look as dependable as one with well-supported signals. Trust assessments use the available observations, expose unknown factors, and report confidence alongside the score.",
            "The API computes the assessment from the record it serves. Stored worker scores support history and change detection, so an old aggregate does not silently stand in for the evidence a visitor is reading.",
          ],
          bullets: [
            "Health and response observations alongside documentation and authentication clarity",
            "Pricing, CORS, freshness, and OpenAPI availability treated as separate inputs",
            "Missing evidence remains unknown instead of becoming a positive result",
            "A production-readiness check backed by the same inputs as the MCP assessment",
          ],
        },
        {
          title: "Boundaries that matter",
          body: [
            "Public discovery reads do not require an account. Triggering a health check is a different operation: it is authenticated, rate-limited, and cooled down. Metadata fetches also need protection against requests into private networks.",
            "Comparison needs editorial judgment as well as matching fields. I use curated comparison pairs rather than generating a page for every possible combination of unrelated APIs. The product helps someone inspect a choice; its observations are not a guarantee about the provider.",
          ],
          bullets: [
            "Authenticated operational actions separated from public catalog reads",
            "SSRF-aware metadata collection and bounded API requests",
            "Conditional API responses with ETags",
            "Reviewed submissions and an operator audit trail",
          ],
        },
      ],
      references: [
        { label: "Browse Reqistry", href: "https://reqistry.dev", description: "Explore the catalog and the product interface." },
        { label: "Inspect an API profile", href: "https://reqistry.dev/apis/open-meteo-api", description: "See the evidence presented for a concrete integration." },
        { label: "Compare APIs", href: "https://reqistry.dev/compare", description: "Open the comparison workflow." },
        { label: "Read the change feed", href: "https://reqistry.dev/changelog", description: "See how observed changes are surfaced." },
        { label: "Connect an agent", href: "https://docs.reqistry.dev/mcp/install", description: "Read the MCP connection instructions." },
        { label: "Explore the MCP tools", href: "https://docs.reqistry.dev/mcp/tools", description: "Inspect the discovery and integration tool contracts." },
      ],
    },
    {
      slug: "flutterguard",
      name: "FlutterGuard",
      category: "Flutter APK inspection tools",
      summary:
        "An Android app and source-built CLI for inspecting Flutter APKs, powered by a shared engine that separates confirmed artifact facts from leads worth checking.",
      problem:
        "A Flutter APK carries application code in libapp.so and configuration in bundled assets. Inspecting only Java bytecode misses part of what ships, while treating every recovered string as a vulnerability creates false alarms.",
      approach:
        "I built a local inspection engine with Android and terminal entry points. Findings keep their source evidence and confidence, secrets are redacted by default, and only confirmed artifact facts contribute to the triage grade.",
      ownership: [
        "Product scope, security boundaries and finding model",
        "Android app in Kotlin and Jetpack Compose",
        "Shared JVM engine for manifest, Dart library, asset, and signing-material inspection",
        "Confidence model, redaction, and evidence-backed reports",
        "CLI output safety, JSON/SARIF export, and CI gate behavior",
        "Product website, methodology, and inspection guides",
      ],
      results: [
        "Android and CLI entry points running the same inspection engine",
        "On-device scans enforced by an app manifest without INTERNET permission",
        "Confirmed facts separated from suspected matches and inventory",
        "Redacted JSON and SARIF reports for terminal and CI workflows",
      ],
      stack: ["Kotlin", "Jetpack Compose", "Android", "JVM", "Static analysis", "SARIF"],
      link: "https://flutterguard.dev",
      signal: "Local APK evidence on Android and in CI",
      featured: true,
      order: 2,
      role: "Product owner and engineer",
      status: "Published",
      services: ["product-engineering"],
      architecture: ["Android app / CLI", "Shared JVM engine", "Bounded artifact readers", "Confidence + redaction", "Local reports / CI output"],
      media: [
        {
          src: "/work/flutterguard-hero-site.webp",
          alt: "FlutterGuard landing page with the headline Security audit any released Flutter app, beside a phone showing evidence-backed findings",
          caption: "flutterguard.dev: inspect the release, keep the evidence on the phone.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/flutterguard-report.webp",
          alt: "FlutterGuard report grade and findings screens showing severity counts, APK fingerprint and evidence-backed checks",
          caption: "Each grade is a triage label backed by visible findings and provenance.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/flutterguard-inventory.webp",
          alt: "FlutterGuard installed-app inventory and scan settings screens",
          caption: "Discovery and controls: installed Flutter apps, scan history and secret reveal.",
          width: 1440,
          height: 950,
        },
        {
          src: "/work/flutterguard-evidence.webp",
          alt: "FlutterGuard endpoints, routes and privacy screens",
          caption: "Endpoints and route candidates are grouped as leads; reports stay local until exported.",
          width: 1440,
          height: 950,
        },
      ],
      sections: [
        {
          title: "Inspecting what actually ships",
          body: [
            "The source tree is not the artifact someone installs. A Flutter APK can contain bundled configuration, endpoint strings, native libraries, and package policy that deserve inspection after the build.",
            "I wanted that first pass to work where the APK already is: on a phone, or in a terminal beside a build. The tool reads the package as data. It does not execute the app or turn a string match into proof of exploitability.",
          ],
        },
        {
          title: "A shared engine, separate entry points",
          body: [
            "The Android app, CLI, and engine are modules in the same repository. Both entry points use the JVM engine, so detection and reporting rules do not drift into separate implementations.",
            "On Android, someone can select an installed Flutter app or an APK, inspect findings, and keep reports in private app storage. The CLI takes an APK and writes redacted JSON, with optional SARIF output for a CI workflow. The CLI is built from source; the engine is a repository module rather than a published SDK.",
          ],
          bullets: [
            "Manifest and network-security policy",
            "Dart library strings, DEX, native libraries, and assets",
            "Endpoints and route candidates with their evidence sources",
            "Signing-scheme presence and certificate information",
          ],
        },
        {
          title: "Confidence before a grade",
          body: [
            "A central finding catalog separates confirmed artifact facts, suspected matches, and informational inventory. An unrecognized rule defaults to suspected, so adding a detector cannot accidentally promote its output to a confirmed fact.",
            "Only confirmed findings affect the triage grade. A manifest flag can be read directly; a token-shaped string still needs investigation. The report keeps that distinction visible and masks sensitive values by default.",
          ],
          bullets: [
            "Bounded readers for compressed entries and large binary inputs",
            "Evidence tied to the file or attribute that produced it",
            "Redaction shared by the report model and CLI output",
            "A triage grade, not a security certification",
          ],
        },
        {
          title: "Safe operation on a phone and in CI",
          body: [
            "The Android app has no INTERNET permission. A foreground service owns the scan, reports progress, and prevents interrupted work from being saved as a successful report. Reports leave the device through explicit export.",
            "The CLI protects the input APK and refuses existing output files. It renders reports before publishing them, stages writes, and rolls back a failed publication. Its optional confirmed-finding gate is evaluated after report publication, so a gate result cannot hide a scan or write failure.",
          ],
          bullets: [
            "Local scans; dependency builds and CI artifact uploads have separate network boundaries",
            "Progress and errors on stderr without recovered secret values",
            "Redacted reports before a CI gate result",
            "Protected input files and explicit output-failure handling",
          ],
        },
        {
          title: "What the evidence cannot prove",
          body: [
            "Static inspection does not prove that a credential works, an endpoint is reachable, or a component is exploitable. Extracted strings and symbols are not decompiled Dart source. Signing-scheme detection does not verify the cryptographic signature.",
            "The CLI scans an APK rather than assembling split packages or accepting an AAB. SARIF output is structurally checked locally; that check alone does not prove acceptance by a hosted code-scanning service.",
          ],
        },
      ],
      references: [
        { label: "Explore FlutterGuard", href: "https://flutterguard.dev", description: "See the inspection workflow and product screens." },
        { label: "Android app source", href: "https://github.com/anasfik/FlutterGuard/tree/main/app", description: "Inspect the Compose app, permissions, and scan service." },
        { label: "Shared engine source", href: "https://github.com/anasfik/FlutterGuard/tree/main/engine", description: "Read the artifact readers, confidence model, and report code." },
        { label: "CLI source", href: "https://github.com/anasfik/FlutterGuard/tree/main/cli", description: "Inspect command handling and output publication." },
        { label: "CLI usage and limits", href: "https://github.com/anasfik/FlutterGuard/blob/main/docs/cli.md", description: "Build the CLI and understand reports and CI gate behavior." },
        { label: "Inspection methodology", href: "https://github.com/anasfik/FlutterGuard/blob/main/docs/METHODOLOGY.md", description: "Review detector evidence and the boundaries of static analysis." },
      ],
    },
    {
      slug: "dart-openai",
      name: "Dart OpenAI",
      category: "Open-source SDK",
      summary:
        "A typed Dart and Flutter client for the OpenAI API and compatible providers, covering every major API surface.",
      problem:
        "Dart and Flutter teams needed a maintained, typed way to use OpenAI APIs without rebuilding transport, streaming, response models, and provider compatibility in every product.",
      approach:
        "Designed a developer-first package with typed clients for Responses, Chat, Realtime, Videos, Batch, fine-tuning, vector stores, evals, and administration, plus multiple clients for OpenAI-compatible providers.",
      ownership: [
        "Created and maintain the package",
        "Designed the public API and typed models",
        "Implemented streaming, tool calling, and multi-provider support",
        "Wrote installation, quickstart, and API documentation",
      ],
      results: [
        "Typed clients for Responses, Chat, Realtime, Videos, Batch and fine-tuning",
        "Streaming responses and tool calling in every client",
        "Multiple isolated clients per provider and account, with no global state",
        "Documentation and examples published with the package",
      ],
      stack: ["Dart", "Flutter", "OpenAI API", "SDK design", "Open source"],
      link: "https://pub.dev/packages/dart_openai",
      signal: "Typed Dart & Flutter SDK for OpenAI-compatible APIs",
      featured: true,
      order: 3,
      role: "Creator and maintainer",
      status: "Published",
      services: ["integrations-infrastructure", "ai-engineering"],
      architecture: ["Dart client", "Typed models", "Streaming", "OpenAI / compatible APIs"],
      media: [
        {
          src: "/work/dart-openai.webp",
          alt: "pub.dev package page for the dart_openai SDK",
          caption: "dart_openai on pub.dev.",
          width: 1440,
          height: 950,
        },
      ],
      sections: [
        {
          title: "The problem",
          body: [
            "OpenAI's API changes quickly. A Flutter product that hand-rolls HTTP calls, streaming, JSON models, retries, and provider quirks pays that cost again every time the API moves.",
            "Dart OpenAI gives teams one typed client they can keep across products, including Azure and OpenAI-compatible endpoints such as DeepSeek, LM Studio, and Ollama.",
          ],
        },
        {
          title: "What I built",
          body: [
            "The package covers the API surfaces a production application actually uses, and keeps the public API small enough to learn in one sitting.",
          ],
          bullets: [
            "Responses, Chat Completions, Realtime, Videos, Batch, fine-tuning, vector stores, evals, and administration",
            "Streaming responses and tool calling",
            "Multiple isolated clients with independent configuration",
            "Compatible-provider support without global state",
            "Documentation, examples, and a versioned pub.dev release",
          ],
        },
        {
          title: "Engineering decisions",
          body: [
            "The central design choice is typed access over a generic request wrapper. Callers get models and methods that match the API, while transport, headers, streaming, and error handling stay inside the package.",
            "Multiple clients matter for teams running production and staging accounts, or combining OpenAI with an Azure resource and a local model. Global mutable configuration makes that unsafe, so every client owns its configuration.",
          ],
        },
        {
          title: "Staying current",
          body: [
            "OpenAI-compatible APIs move quickly. I maintain the package long-term, track API changes in releases, and keep the issue tracker open for problems and requests.",
            "Teams get a typed client they can pin, upgrade deliberately, and keep across products instead of re-deriving transport and streaming in every app. The package is MIT licensed and public on GitHub and pub.dev.",
          ],
        },
      ],
      references: [
        {
          label: "GitHub source",
          href: "https://github.com/anasfik/openai",
          description: "Public source, issues, and release history for the Dart OpenAI package.",
        },
        {
          label: "pub.dev package",
          href: "https://pub.dev/packages/dart_openai",
          description: "Install the package in a Dart or Flutter project and read the quickstart.",
        },
        {
          label: "pub.dev changelog",
          href: "https://pub.dev/packages/dart_openai/changelog",
          description: "What changed between releases, in the package’s own record.",
        },
      ],
    },
    {
      slug: "gathr",
      name: "Gathr",
      category: "Production mobile product",
      summary:
        "A shipped social product for community fundraising and impact, built with Flutter and an event-driven backend.",
      problem:
        "Gathr needed a production mobile client that could make decentralized event data understandable and reliable for everyday users, alongside the backend services that support it.",
      approach:
        "Built the Flutter application and its event-driven state layer, connected Nostr data, Node.js services, Firebase, and deployment infrastructure, and supported the product through production release.",
      ownership: [
        "Built and shipped the Flutter application",
        "Designed event-driven application state",
        "Connected Nostr data and Node.js services",
        "Managed Firebase and Linux deployment infrastructure",
      ],
      results: [
        "Live on Google Play and TestFlight via gathr.gives",
        "Production Flutter client for iOS and Android",
        "Nostr, Node.js, and Firebase integration in production",
      ],
      stack: ["Flutter", "Dart", "Nostr", "Node.js", "Firebase", "Linux"],
      link: "https://gathr.gives",
      signal: "Live iOS + Android product",
      featured: true,
      order: 4,
      role: "Software engineer / Flutter developer",
      period: "Dec 2023 – Sep 2025",
      status: "Live",
      services: ["product-engineering", "existing-product-development"],
      architecture: ["Flutter client", "Event state", "Node.js services", "Nostr relays", "Firebase"],
      media: [
        {
          src: "/work/gathr.webp",
          alt: "Gathr homepage showing community fundraising screens on iOS and Android",
          caption: "gathr.gives, October 2026.",
          width: 1440,
          height: 950,
        },
      ],
      sections: [
        {
          title: "The product",
          body: [
            "Gathr is a social product for connecting people with causes, communities, and fundraising. The public site distributes the app on the App Store and Google Play.",
            "The engineering problem was not a static feed. Events arrive continuously, state has to stay coherent, and the client has to remain usable when the network or a relay misbehaves.",
          ],
        },
        {
          title: "What I built",
          body: [
            "I worked on the production Flutter client and the surrounding delivery work. The public product and the role are verifiable; internal architecture and customer data are not published here.",
          ],
          bullets: [
            "Flutter application delivered for iOS and Android",
            "Event-driven state for decentralized data",
            "Node.js service integration",
            "Firebase and Linux infrastructure operation",
            "Production release support",
          ],
        },
        {
          title: "Engineering decisions",
          body: [
            "The client treats remote events as the source of change, not as a one-time fetch. That makes the interface react to new activity without forcing a full refresh, but it also means connection failures and duplicate events have to be handled explicitly.",
            "The work sat across client, services, and infrastructure. Keeping those boundaries clear was more valuable than introducing another abstraction layer.",
          ],
        },
        {
          title: "Scope and confidentiality",
          body: [
            "Gathr is employer work. This page describes the public product and my stated responsibilities. It does not publish proprietary implementation details, internal metrics, customer information, or code owned by Gathr.",
          ],
        },
      ],
    },
    {
      slug: "rollee-connect",
      name: "Rollee Connect SDK",
      category: "Fintech SDK",
      summary:
        "A Flutter SDK that gives product teams a typed integration surface for Rollee's employment and income data.",
      problem:
        "Rollee needed a Flutter integration layer that external product teams could adopt without learning internal API complexity or mishandling sensitive employment data.",
      approach:
        "Designed and delivered the SDK around a small public API, typed data flow, an explicit authentication/session path, integration documentation, and a production handoff.",
      ownership: [
        "Flutter SDK engineering during the 2023 engagement",
        "Public integration API design",
        "Typed data flow and error handling",
        "Developer documentation and integration examples",
      ],
      results: [
        "Rollee Connect Flutter SDK published on pub.dev (v2.0.1)",
        "Typed integration surface for host applications",
        "Documented authentication and data flow",
      ],
      stack: ["Flutter", "Dart", "REST APIs", "SDK design", "Fintech"],
      link: "https://pub.dev/packages/getrollee_flutter_sdk",
      signal: "Published Flutter SDK",
      featured: true,
      order: 5,
      role: "Flutter SDK engineer",
      period: "2023",
      status: "Published",
      services: ["integrations-infrastructure", "product-engineering"],
      architecture: ["Host app", "Rollee SDK", "Auth/session", "Rollee API"],
      media: [
        {
          src: "/work/rollee.webp",
          alt: "Rollee website showing employment, income, and scoring data product",
          caption: "Rollee's public product surface, October 2026.",
          width: 1440,
          height: 950,
        },
      ],
      sections: [
        {
          title: "The problem",
          body: [
            "Employment and income verification is sensitive, multi-step, and easy to integrate badly. A host application needs a clear session model, typed results, and predictable failure states without coupling its codebase to Rollee's internal API.",
            "The SDK is the boundary between those concerns.",
          ],
        },
        {
          title: "What I built",
          body: [
            "I worked on the Flutter SDK during the 2023 engagement. The package is public on pub.dev, currently at v2.0.1; later versions may include work by the Rollee team.",
          ],
          bullets: [
            "Flutter package with a small public integration API",
            "Typed request and response models",
            "Authentication and session flow",
            "Error states a host app can present",
            "Integration documentation and examples",
          ],
        },
        {
          title: "Engineering decisions",
          body: [
            "The SDK hides transport and internal endpoint shape while keeping the data typed for the host app. The public surface is intentionally narrow: initialize, authenticate, request, and handle a typed result.",
            "For fintech integrations, the failure path matters as much as the happy path. Network errors, expired sessions, and incomplete profiles need distinct, safe outcomes rather than a generic exception.",
          ],
        },
        {
          title: "Scope and confidentiality",
          body: [
            "This page describes the public package and my stated engagement. It does not disclose Rollee's internal API, customer data, security implementation, or proprietary business logic. The public package and the company site are the supporting evidence.",
          ],
        },
      ],
    },
    {
      slug: "dart-nostr",
      name: "Dart Nostr",
      category: "Protocol engineering",
      summary:
        "A pure-Dart Nostr SDK covering relay transport, event signing, typed subscriptions, encryption, zaps, and media.",
      problem:
        "Dart and Flutter developers lacked a complete typed protocol layer for building Nostr clients, forcing every product to rebuild relay handling, signing, and NIP support.",
      approach:
        "Implemented relay transport, event signing, typed subscription streams, NIP-44 encryption, NIP-42 authentication, reconnect behavior, and pluggable signing behind one package.",
      ownership: [
        "Created and maintain the package",
        "Implemented relay and subscription primitives",
        "Implemented signing, encryption, and NIP coverage",
        "Designed typed interfaces for application developers",
      ],
      results: [
        "Relay connections, signing and typed subscription streams",
        "NIP-44 v2 encryption checked against the official test vectors",
        "Authentication, zaps, media and identity tooling included",
        "Typed results instead of unpredictable exceptions",
      ],
      stack: ["Dart", "Nostr", "WebSockets", "Cryptography", "Protocol design"],
      link: "https://pub.dev/packages/dart_nostr",
      signal: "Nostr protocol library for Dart & Flutter",
      featured: true,
      order: 6,
      role: "Creator and maintainer",
      status: "Published",
      services: ["integrations-infrastructure", "existing-product-development"],
      architecture: ["Flutter app", "Typed SDK", "Relay pool", "Nostr relays"],
      media: [
        {
          src: "/work/dart-nostr.webp",
          alt: "pub.dev package page for the nostr Dart package",
          caption: "dart_nostr on pub.dev.",
          width: 1440,
          height: 950,
        },
      ],
      sections: [
        {
          title: "The problem",
          body: [
            "Nostr is a protocol, not a product. A client needs relay management, event signing, subscription streams, encryption, authentication, reconnection, and careful handling of malformed or duplicate events. Rebuilding that in every Flutter app is expensive and easy to get subtly wrong.",
            "Dart Nostr provides the shared protocol layer.",
          ],
        },
        {
          title: "What I built",
          body: [
            "The package is a complete Dart client surface, not a thin wrapper around one relay.",
          ],
          bullets: [
            "Relay connections with reconnect backoff and fail-fast behavior",
            "Event creation, signing, and verification",
            "Typed subscription streams",
            "NIP-44 v2 encryption and NIP-49 key handling",
            "NIP-42 authentication, zaps, media uploads, and identity tooling",
            "Pluggable signers for local keys and external signer flows",
          ],
        },
        {
          title: "Engineering decisions",
          body: [
            "Crypto interoperability is not a place for best-effort implementation. NIP-44 v2 is checked against the official test vectors, and NIP-49 decrypts the reference payload. That gives client developers a trustworthy base instead of a package that works only against one relay.",
            "Errors are returned as typed results rather than thrown unpredictably. In a protocol client, callers need to distinguish a dead relay from a rejected event from invalid input without parsing exception strings.",
          ],
        },
        {
          title: "Built to be depended on",
          body: [
            "The package is public on pub.dev and GitHub with a documented API, maintained as open-source infrastructure rather than a product-specific internal library.",
            "Teams building on Nostr get relays, signing, encryption and reconnection handled in one tested place instead of rebuilt per app.",
          ],
        },
      ],
      references: [
        {
          label: "GitHub source",
          href: "https://github.com/anasfik/nostr",
          description: "Public source, issues, and the documented API for the Dart Nostr package.",
        },
        {
          label: "pub.dev package",
          href: "https://pub.dev/packages/dart_nostr",
          description: "Install the package in a Dart or Flutter project and browse its examples.",
        },
        {
          label: "Documentation",
          href: "https://nostr.gwhyyy.com/docs/",
          description: "Guides and API reference for building Nostr clients with the package.",
        },
      ],
    },
  ] satisfies Project[],
  capabilities: [
    {
      "slug": "existing-product-development",
      "title": "Fix & launch",
      "summary": "Turn broken, unfinished or AI-built applications into usable releases.",
      "detail": [
        "Bring a reproducible problem and authorized access. I identify blockers and deliver agreed fixes, not a blanket security certification.",
        "Scoped assessment from $149; repair and launch sprints quoted separately."
      ],
      "outcomes": [
        "Prioritized evidence and diagnosis",
        "Build and deployment fixes",
        "Regression checks",
        "Documentation and handover"
      ],
      "examples": [
        "Rescue an AI-built prototype",
        "Fix a failing Flutter release"
      ],
      "fit": [
        "Your product is stuck or unreliable."
      ],
      "relatedProjects": [
        "flutterguard",
        "reqistry",
        "dart-nostr"
      ]
    },
    {
      "slug": "ai-engineering",
      "title": "Business automation & AI",
      "summary": "Reduce repetitive operations and connect the tools your business already uses.",
      "detail": [
        "Map one workflow, measure the baseline and deliver a small reliable improvement. AI is optional; sensitive decisions stay human-approved.",
        "Focused implementation from $500."
      ],
      "outcomes": [
        "Process mapping",
        "Inbox and document workflows",
        "CRM and reporting integrations",
        "Validation, logs and fallback"
      ],
      "examples": [
        "Turn inquiries into reviewed CRM records",
        "Extract and validate invoice data"
      ],
      "fit": [
        "Your team repeats the same administrative steps."
      ],
      "relatedProjects": [
        "reqistry",
        "dart-openai"
      ]
    },
    {
      "slug": "integrations-infrastructure",
      "title": "AI, API & SDK integrations",
      "summary": "Connect products to customers, applications and AI assistants.",
      "detail": [
        "Build an authenticated, documented integration with explicit permissions and tests for normal and failure paths.",
        "Focused integrations from $750."
      ],
      "outcomes": [
        "Flutter and Dart SDKs",
        "API and webhook integration",
        "MCP servers",
        "Tests and release support"
      ],
      "examples": [
        "Deliver a missing Flutter SDK",
        "Expose an existing SaaS workflow to AI clients"
      ],
      "fit": [
        "Customers request a missing integration."
      ],
      "relatedProjects": [
        "reqistry",
        "dart-openai",
        "rollee-connect",
        "dart-nostr"
      ]
    },
    {
      "slug": "product-engineering",
      "title": "Idea to product",
      "summary": "Turn an idea into a working web, mobile or internal-tool release.",
      "detail": [
        "Agree on the first useful customer journey, then implement and verify the smallest complete release. Flutter remains a core specialty.",
        "Scoped product delivery from $1,500."
      ],
      "outcomes": [
        "Scope and acceptance checks",
        "Web and mobile delivery",
        "Staging and tests",
        "Handover"
      ],
      "examples": [
        "Build a focused MVP",
        "Deliver a custom business tool"
      ],
      "fit": [
        "You need a testable first release."
      ],
      "relatedProjects": [
        "reqistry",
        "flutterguard",
        "gathr"
      ]
    },
    {
      "slug": "business-intelligence",
      "title": "Business & market intelligence",
      "summary": "Get sourced research, structured data and monitoring for business decisions.",
      "detail": [
        "Define a decision question, collect permitted public evidence, document uncertainty and deliver a report or dataset. No software purchase required.",
        "Focused research from $300."
      ],
      "outcomes": [
        "Competitor research",
        "Sourced datasets",
        "Market and integration mapping",
        "Change monitoring"
      ],
      "examples": [
        "Compare providers and public pricing",
        "Map missing integrations in a market"
      ],
      "fit": [
        "You need evidence before committing resources."
      ],
      "relatedProjects": [
        "reqistry"
      ]
    },
    {
      "slug": "delivery-partner",
      "title": "On-demand execution partner",
      "summary": "Additional delivery capacity for agencies, founders and consultants.",
      "detail": [
        "Work directly with me on a bounded backlog. White-label arrangements, confidentiality, scope, ownership and communication are agreed in writing.",
        "Monthly engagements from $750 for agreed capacity."
      ],
      "outcomes": [
        "Defined delivery capacity",
        "White-label implementation",
        "Research and product improvements",
        "Maintenance and handover"
      ],
      "examples": [
        "Handle agency overflow",
        "Own a founder's defined backlog"
      ],
      "fit": [
        "You have customers or a backlog but lack capacity."
      ],
      "relatedProjects": [
        "reqistry",
        "gathr",
        "rollee-connect",
        "flutterguard"
      ]
    },
    {
      "slug": "freedom-tech",
      "title": "Nostr, Lightning & Freedom Tech",
      "summary": "Build on open protocols: decentralized applications, mobile SDKs, interoperable messaging and payment integrations.",
      "detail": [
        "I help founders, protocol teams, wallet providers and agencies implement Nostr, Lightning, Bitcoin and agent-facing integrations. My existing work includes Dart Nostr, Flutter Nostr, relay management, BOLT 12 and BIP 353 tooling. Marmot/MLS integration and wallet work are scoped against actual requirements and upstream libraries, not represented as already delivered.",
        "Focused NIP implementation from $250, Nostr or NWC integration from $500, Lightning integration from $750 and Marmot integration from $1,500. Every engagement is quoted individually. Test networks and explicit permissions are used for payment-related work; I do not offer custody or cryptographic certification."
      ],
      "outcomes": [
        "Nostr clients, NIPs, SDKs and relay tooling",
        "Marmot/MLS integration and interoperability tests",
        "Lightning, NWC, BOLT 12 and Bitcoin application integration",
        "Decentralized AI, MCP and protocol maintenance"
      ],
      "examples": [
        "Deliver a missing Dart or Flutter integration for an open protocol",
        "Test interoperability between messaging clients",
        "Integrate a sandbox Lightning payment flow with explicit authorization",
        "Build a read-only Nostr or MCP discovery tool"
      ],
      "fit": [
        "You build a wallet, decentralized application, protocol library or freedom-tech product.",
        "You need specific protocol implementation, integration or testing capacity."
      ],
      "relatedProjects": [
        "dart-nostr",
        "gathr",
        "reqistry",
        "dart-openai"
      ]
    }
  ] satisfies Service[],
  stackGroups: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "Dart", "SQL"] },
    { label: "AI", items: ["LLM APIs", "Tool calling", "Structured outputs", "Retrieval", "Embeddings"] },
    { label: "Application", items: ["Node.js", "Fastify", "Next.js", "React", "Flutter"] },
    { label: "Data", items: ["PostgreSQL", "Prisma", "SQLite", "Redis", "Firebase"] },
    { label: "Delivery", items: ["Docker", "Linux", "VPS deployment", "CI/CD", "Monitoring"] },
    { label: "Protocols", items: ["REST", "WebSockets", "MCP", "Nostr", "SDK design"] },
  ],
  aiReliability: [
    "Structured outputs and validation",
    "Bounded tools and permissions",
    "Retries and explicit failure paths",
    "Human approval where risk demands it",
    "Observable latency and cost",
    "Deterministic software around model behaviour",
  ],
  process: [
    {
      step: "01",
      title: "Talk it through",
      description: "A short conversation about the problem, the constraints, and what done looks like. If I’m not the right fit, I’ll say so early.",
    },
    {
      step: "02",
      title: "Get a written scope",
      description: "Deliverables, milestones, and a fixed quote agreed in writing before work starts, so there are no surprises later.",
    },
    {
      step: "03",
      title: "Watch it take shape",
      description: "Small increments you can try as they land, with testing and honest progress. Problems surface early, while there is still time to fix them.",
    },
    {
      step: "04",
      title: "Receive a running system",
      description: "Working software, documentation, and a clear handover, so your team can operate and extend it without me.",
    },
  ],
  experience: [
    {
      id: "gathr",
      company: "Gathr",
      role: "Software Engineer / Flutter Developer",
      period: "12/2023 – 09/2025",
      type: "Remote",
      scope:
        "Built and shipped the production mobile application, designed event-driven state, and managed backend services and cloud infrastructure.",
      stack: ["Flutter", "Nostr", "Node.js", "Firebase", "Linux", "Git"],
      link: "https://gathr.gives",
    },
    {
      id: "rollee",
      company: "Rollee",
      role: "Flutter SDK Engineer",
      period: "07/2023 – 08/2023",
      type: "Remote",
      scope:
        "Worked on delivery of the Rollee Connect Flutter SDK, including its public integration API and developer-facing documentation.",
      stack: ["Flutter", "Dart", "REST APIs", "SDK design"],
      link: "https://pub.dev/packages/getrollee_flutter_sdk",
    },
  ],
  problems: [
    "Our app is half-built and we cannot launch.",
    "We spend hours moving information between tools.",
    "Customers keep asking for an integration we do not have.",
    "We need a reliable first release.",
    "We need reliable research before making a decision.",
    "We have client work but not enough delivery capacity."
  ],
  faq: [
    {
      question: "Can you work on existing codebases?",
      answer:
        "Yes. I can audit an existing system, find the cause of a bug, improve architecture, add integrations, or own a focused feature without forcing a rewrite.",
    },
    {
      question: "Can I hire you for one feature or a small task?",
      answer:
        "Yes. Small, well-defined tasks are welcome: a broken integration, a single feature, an SDK addition, or a focused review. The scope and proposal are agreed before work starts.",
    },
    {
      question: "Can you build an application from scratch?",
      answer:
        "Yes. I can take a product from requirements and architecture through implementation, integration, and delivery. I also work with existing teams and codebases.",
    },
    {
      question: "Do you work remotely?",
      answer:
        "Yes. I am based in Casablanca, Morocco, and work remotely with clients and teams worldwide. Communication and overlap are agreed per project.",
    },
    {
      question: "How do you quote projects?",
      answer:
        "Every project is quoted individually. After a short review I send a written scope with deliverables, milestones, and a fixed price. You approve it before work starts. The price is fixed, with no hourly billing.",
    },
    {
      question: "What happens after I submit an inquiry?",
      answer:
        "I review the requirements and reply by email, usually to ask a few clarifying questions or suggest a short call. If the project is not a fit, I will say so directly.",
    },
    {
      question: "Do you provide maintenance?",
      answer:
        "Yes, when it is part of the agreed scope. That can include bug fixes, dependency updates, monitoring, or continued feature work after delivery.",
    },
    {
      question: "How quickly can you start?",
      answer:
        "It depends on current commitments. Send a short description of the problem and I will tell you honestly when I could start. If I cannot help, I will say so instead of leaving you waiting.",
    },
    {
      question: "What do you need from me to get started?",
      answer:
        "A plain description of the problem and what done looks like. Screenshots, access to a repository, or a half-built product help. Perfect requirements are not required.",
    },
    {
      question: "Who will I actually work with?",
      answer:
        "Me, directly. No account managers and no handoff to a junior team. The person you scope the work with is the person who builds it.",
    },
  ],
  serviceOptions: [
    {
      "slug": "existing-product-development",
      "label": "Fix & launch"
    },
    {
      "slug": "ai-engineering",
      "label": "Business automation & AI"
    },
    {
      "slug": "integrations-infrastructure",
      "label": "AI, API & SDK integrations"
    },
    {
      "slug": "product-engineering",
      "label": "Idea to product"
    },
    {
      "slug": "business-intelligence",
      "label": "Business & market intelligence"
    },
    {
      "slug": "delivery-partner",
      "label": "On-demand execution partner"
    },
    { "slug": "freedom-tech", "label": "Nostr, Lightning & Freedom Tech" },
    {
      "slug": "other",
      "label": "Other / not sure"
    }
  ],
  projectStages: [
    { slug: "new-idea", label: "New idea" },
    { slug: "existing-product", label: "Existing product" },
    { slug: "existing-system-problem", label: "Existing system with a problem" },
    { slug: "not-sure", label: "Not sure" },
  ],
  contactMethods: ["Email", "Video call", "Either"],
  copy: {
    brand: { name: "GWHYYY", signature: "Independent product & AI execution partner" },
    nav: {
      links: [
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "Partners", href: "/partners" },
        { label: "About", href: "/about" },
      ],
      availableLabel: "Available",
      primaryCta: "Reach out",
      secondaryCta: "View work",
    },
    hero: {
      eyebrow: "Independent product & AI execution partner / Casablanca, working worldwide",
      title: "Bring me a problem. I’ll build the solution.",
      subline:
        "I help founders, businesses and agencies build products, automate operations, fix unfinished software and turn information into useful decisions.",
      ctaPrimary: "Reach out",
      ctaSecondary: "Explore my work",
      proofLabel: "Shipped and operated by me",
    },
    work: {
      heading: "What I made and work(ed) at",
      body: "My own products, open-source work, and teams I’ve been part of.",
      allLink: "All work",
    },
    services: {
      heading: "What can I take off your plate?",
      body: "Choose a focused assessment, delivery sprint or ongoing partnership. You describe the problem; I scope the outcome and deliver evidence you can verify.",
    },
    contact: {
      eyebrow: "Start a conversation",
      heading: "Tell me what you need to get done.",
      body: "A short description is enough. I will review it and reply with questions or a suggested next step. Every project is scoped and quoted individually.",
      successHeading: "Inquiry received.",
      successBody:
        "Your message is saved. I will review it and reply by email. If you need to add context, send another message or email work@gwhyyy.com.",
      againLabel: "Send another inquiry",
      submitLabel: "Send inquiry",
      sendingLabel: "Sending…",
      errorMessage: "The inquiry could not be sent. Your text has been kept. Try again, or email work@gwhyyy.com.",
      fieldName: "Full name",
      fieldEmail: "Email address",
      fieldService: "Service needed",
      fieldStage: "Project stage",
      fieldDescription: "Project description",
      fieldCompany: "Company or project name",
      fieldWebsite: "Company website",
      fieldTimeframe: "Desired start timeframe",
      fieldContactMethod: "Preferred contact method",
      fieldExtra: "Anything else?",
      optional: "Optional",
      privacyNote:
        "I use this information only to respond to your inquiry. No names, emails, or project descriptions are sent to analytics. See the privacy notice.",
    },
    footer: {
      blurb:
        "Independent practice for product delivery, automation, integration, remediation and research.",
      navigateHeading: "Navigate",
      connectHeading: "Connect",
      linkServices: "Services",
      linkWork: "Work",
      linkAbout: "About",
      linkResume: "Resume",
      linkContact: "Reach out",
      linkPrivacy: "Privacy",
      linkEmail: "Email",
      linkSchedule: "Schedule a call",
    },
    project: {
      backLabel: "All work",
      contextHeading: "The problem",
      nextPrefix: "Next project",
      openCta: "Visit project",
      relatedHeading: "Related services",
      ctaHeading: "Have a similar problem?",
      ctaBody: "Describe what you are working on. I will tell you whether I can help and what a sensible first step looks like.",
      metaRole: "Role",
      metaPeriod: "Period",
      metaStatus: "Status",
      metaStack: "Stack",
      evidenceLabel: "Verified evidence",
      mediaLabel: "Product views",
    },
    servicesPage: {
      heading: "Solutions & services",
      body: "Work directly with one accountable partner for a focused problem, complete delivery or ongoing capacity. No technical specification is required.",
      ctaHeading: "Not sure which service fits?",
      ctaBody: "Choose “Other / not sure” in the inquiry form and describe the problem. I will suggest the right scope.",
    },
    about: {
      heading: "One accountable partner, from problem to outcome.",
      body: "I am Mohamed Anas Fikhi. I work directly with the people who own the problem, from the first conversation through delivery.",
      principlesHeading: "How I work",
      principles: [
        {
          title: "Evidence before adjectives",
          body: "Claims should point to something: a running product, a public package, a repository, a metric with a date.",
        },
        {
          title: "Small systems, owned end to end",
          body: "Architecture earns its complexity. I prefer the smallest system that solves the problem and can be operated after handover.",
        },
        {
          title: "Direct communication",
          body: "Clear scope, honest trade-offs, and early bad news. You should always know what is working, what is not, and what happens next.",
        },
      ],
      ctaHeading: "Work with me directly.",
      ctaBody: "No account managers, no handoff to a junior team. The person you speak to is the person building the software.",
    },
    workPage: {
      heading: "Work",
      body: "Live products, published SDKs, and team work. Each case study states what was built, who owned it, and where you can verify it.",
    },
    contactPage: {
      heading: "Reach out",
      body: "Tell me what you need. The more concrete the problem, the easier it is to suggest a useful next step.",
      asideHeading: "What happens next",
      asideSteps: [
        "I read the inquiry and check whether it is a fit.",
        "I reply by email with questions or a suggested call. If I am not the right fit, I will say so and point you somewhere useful.",
        "If we continue, I write a scope and proposal with deliverables and milestones.",
      ],
      emailHeading: "Prefer email?",
      emailBody: "Send the same details directly to work@gwhyyy.com.",
      availabilityHeading: "Availability",
    },
    privacy: {
      heading: "Privacy notice",
      body: "This notice explains what this website collects and why. It covers the website, not the separate Sandouk application.",
    },
    notFound: {
      label: "404",
      heading: "That page does not exist.",
      body: "The link may be old or mistyped. The work index and the rest of the site are still here.",
      homeCta: "Return home",
      workCta: "View work",
    },
    structured: {
      serviceName: "GWHYYY — independent product, automation and AI execution",
      areaServed: "Worldwide",
      geoRegion: "MA-05",
      alternateNames: ["Anas Fikhi", "anasfik"],
      firstName: "Mohamed Anas",
      lastName: "Fikhi",
      username: "gwhyyy",
      siteName: "GWHYYY",
      language: "en",
    },
    social: {
      footerLine: "BUILD / AUTOMATE / FIX / DISCOVER",
      caseStudyLabel: "GWHYYY / CASE STUDY",
      portfolioLabel: "GWHYYY / INDEPENDENT EXECUTION PARTNER",
    },
    resume: {
      eyebrow: "GWHYYY / Resume",
      summary:
        "I take products from first conversation to working, tested software. That includes SaaS and mobile applications, API integrations and SDKs, backend systems, and AI features designed to fail safely. Recent work includes an API intelligence platform served over the web, Android and MCP; an offline Android APK inspection tool with a shared CLI engine; and published Dart and Flutter packages maintained for other developers.",
      sectionExperience: "Experience",
      sectionProjects: "Selected projects",
      sectionCapabilities: "Services",
      sectionStack: "Technical stack",
    },
  },
} as const;

type Mutable<T> = T extends string
  ? string
  : T extends number
  ? number
  : T extends boolean
  ? boolean
  : T extends ReadonlyArray<infer U>
  ? Mutable<U>[]
  : T extends object
  ? { -readonly [K in keyof T]: Mutable<T[K]> }
  : T;

type LiteralSiteConfig = Mutable<typeof siteConfig>;

// Array fields use their declared domain shape, not the literal objects of the
// current defaults, so the dashboard can add/edit entries without casting.
export type SiteConfig = Omit<LiteralSiteConfig, "projects" | "capabilities" | "metrics" | "serviceOptions" | "projectStages"> & {
  projects: Project[];
  capabilities: Service[];
  metrics: Metric[];
  serviceOptions: { slug: string; label: string }[];
  projectStages: { slug: string; label: string }[];
};

export const defaultSiteContent = siteConfig as unknown as SiteConfig;

export const projects = [...siteConfig.projects].sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getService(slug: string) {
  return siteConfig.capabilities.find((service) => service.slug === slug);
}

export default siteConfig;
