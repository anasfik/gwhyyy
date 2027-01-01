import legacyV4 from "../config/legacy/site-v4.json";
import { defaultSiteContent, type SiteConfig } from "../config/site";
import { canonicalProjectServices } from "./service-taxonomy";

type Json = Record<string, unknown>;

export type ContentMigrationResult = {
  content: SiteConfig;
  migrated: boolean;
  fromVersion: number | null;
};

function isObj(value: unknown): value is Json {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

// Key order must not affect whether a stored value still matches the shipped default.
function stable(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (isObj(value)) return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable(value[key])}`).join(",")}}`;
  return JSON.stringify(value) ?? "undefined";
}

function same(a: unknown, b: unknown): boolean {
  return stable(a) === stable(b);
}

// Stored keys win; keys added by a newer shape fall back to defaults.
export function withContentDefaults(stored: unknown, defaults: unknown): unknown {
  if (!isObj(defaults)) return stored ?? defaults;
  if (!isObj(stored)) return defaults;
  const merged: Json = { ...defaults };
  for (const [key, value] of Object.entries(stored)) merged[key] = withContentDefaults(value, defaults[key]);
  return merged;
}

// A stored value that still equals the legacy default follows the new default; anything edited stays.
function migrateValue(stored: unknown, legacy: unknown, next: unknown): unknown {
  if (same(stored, legacy)) return clone(next);
  if (isObj(stored) && isObj(legacy) && isObj(next)) {
    const out: Json = { ...stored };
    for (const key of Object.keys(next)) {
      if (key in stored && key in legacy) out[key] = migrateValue(stored[key], legacy[key], next[key]);
      else if (!(key in stored)) out[key] = clone(next[key]);
    }
    return out;
  }
  return stored;
}

type FaqEntry = { question: string; answer: string };

function migrateFaq(storedFaq: unknown, legacyFaq: FaqEntry[], nextFaq: FaqEntry[]): unknown {
  if (same(storedFaq, legacyFaq)) return clone(nextFaq);
  if (!Array.isArray(storedFaq)) return clone(nextFaq);
  const legacyByQuestion = new Map(legacyFaq.map((entry) => [entry.question, entry]));
  const nextByQuestion = new Map(nextFaq.map((entry) => [entry.question, entry]));
  const result = storedFaq.map((entry) => {
    if (!isObj(entry) || typeof entry.question !== "string") return entry;
    const legacyEntry = legacyByQuestion.get(entry.question);
    const nextEntry = nextByQuestion.get(entry.question);
    return legacyEntry && nextEntry && same(entry, legacyEntry) ? clone(nextEntry) : entry;
  });
  for (const entry of nextFaq) {
    if (!result.some((existing) => isObj(existing) && existing.question === entry.question)) result.push(clone(entry));
  }
  return result;
}

function reconcileServices(stored: unknown, defaults: { slug: string }[]): unknown[] {
  const items: unknown[] = Array.isArray(stored) ? stored : [];
  return defaults.map((entry) => withContentDefaults(
    items.find((item) => isObj(item) && item.slug === entry.slug),
    entry,
  ));
}

function refreshLegacyDefaults(content: SiteConfig) {
  const next = defaultSiteContent;
  const replace = (value: string, old: string | string[], replacement: string) =>
    (Array.isArray(old) ? old.includes(value) : value === old) ? replacement : value;
  const oldRole = "Mobile Developer & AI Solutions Engineer";
  const oldHeadline = "I build software. From complex integrations to complete products.";
  const oldSummary = "I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software.";
  content.personal.title = replace(content.personal.title, oldRole, next.personal.title);
  content.personal.headline = replace(content.personal.headline, ["Production Flutter apps. Practical AI solutions.", oldHeadline], next.personal.headline);
  content.personal.summary = replace(content.personal.summary, ["I build production Flutter mobile apps and practical AI solutions for product teams, from first scope to release.", oldSummary], next.personal.summary);
  content.seo.title = replace(content.seo.title, [`Mohamed Anas Fikhi — ${oldRole}`, "Mohamed Anas Fikhi — Software Engineer & Product Builder"], next.seo.title);
  content.seo.description = replace(content.seo.description, ["Independent Flutter mobile developer and AI solutions engineer building production iOS and Android apps, SDK integrations, and practical AI features.", "Independent software engineer and product builder helping startups and businesses ship SaaS, mobile apps, integrations, AI features, and production software."], next.seo.description);
  content.copy.brand.signature = replace(content.copy.brand.signature, oldRole, next.copy.brand.signature);
  content.copy.hero.title = replace(content.copy.hero.title, [oldRole, oldHeadline], next.copy.hero.title);
  content.copy.hero.subline = replace(content.copy.hero.subline, ["I build production Flutter apps for iOS and Android, and practical AI features that fit real workflows.", oldSummary], next.copy.hero.subline);
  content.copy.services.body = replace(content.copy.services.body, ["Two focused service pillars: Flutter mobile delivery and applied AI features. API, SDK, and supporting backend work stays attached to the product outcome.", "Four ways to engage, backed by the same engineering practice. Each one links to a detailed explanation and an inquiry form that starts with the right service selected."], next.copy.services.body);
  content.copy.servicesPage.body = replace(content.copy.servicesPage.body, "Two focused service pillars: production Flutter mobile apps and AI features integrated into real workflows. Choose the one closest to your need, or pick Not sure yet and I will help place it.", next.copy.servicesPage.body);
  content.copy.structured.serviceName = replace(content.copy.structured.serviceName, "GWHYYY — Mobile Development & AI Solutions", next.copy.structured.serviceName);
  content.copy.social.portfolioLabel = replace(content.copy.social.portfolioLabel, "GWHYYY / MOBILE + AI ENGINEER", next.copy.social.portfolioLabel);

  const replicate = content.projects.find((project) => project.slug === "replicate-dart");
  if (!replicate) return;
  if (replicate.status === "Community SDK · 2.0.0 on main; pub.dev release pending") {
    replicate.status = "Published unofficial SDK · 2.0.0";
  }
  const oldResult = "2.0.0 on main via merged PR #9; latest pub.dev release remains 1.0.0 pending release validation";
  const published = "Version 2.0.0 is published on pub.dev.";
  replicate.results = replicate.results.map((value) => replace(value, oldResult, published));
  for (const section of replicate.sections ?? []) {
    section.body = section.body.map((value) => replace(value, "Main carries 2.0.0. The release published on pub.dev remains 1.0.0 pending release validation and publication, so 2.0.0 should not be described as released or available from pub.dev yet.", published));
  }
  for (const reference of replicate.references ?? []) {
    if (reference.href === "https://pub.dev/packages/replicate" && reference.description === "Published package page. The release published there is still 1.0.0 while 2.0.0 is on main.") {
      reference.href = "https://pub.dev/packages/replicate/versions/2.0.0";
      reference.description = "Published community SDK release 2.0.0.";
    }
  }
}

function migrateProjects(storedProjects: unknown, legacyProjects: Json[], nextProjects: Json[]): unknown[] {
  const legacyBySlug = new Map(legacyProjects.map((project) => [project.slug as string, project]));
  const nextBySlug = new Map(nextProjects.map((project) => [project.slug as string, project]));
  const storedList = Array.isArray(storedProjects) ? storedProjects : [];
  const migrated: Json[] = storedList.map((raw) => {
    if (!isObj(raw) || typeof raw.slug !== "string") return raw;
    const legacyProject = legacyBySlug.get(raw.slug);
    const nextProject = nextBySlug.get(raw.slug);
    const out: Json = { ...raw };
    if (Array.isArray(raw.services)) out.services = canonicalProjectServices(raw.services);
    if (!nextProject) return out;
    if (!legacyProject) {
      for (const key of Object.keys(nextProject)) if (!(key in out)) out[key] = clone(nextProject[key]);
      return out;
    }
    for (const key of Object.keys(nextProject)) {
      if (key === "services") continue;
      if (!(key in raw)) {
        out[key] = clone(nextProject[key]);
        continue;
      }
      // Presentation choices (order/featured) edited by the owner survive; defaults follow the new shape.
      if (key === "order" || key === "featured") {
        out[key] = same(raw[key], legacyProject[key]) ? nextProject[key] : raw[key];
      } else {
        out[key] = migrateValue(raw[key], legacyProject[key], nextProject[key]);
      }
    }
    for (const key of Object.keys(legacyProject)) {
      if (!(key in nextProject) && key in out && same(out[key], legacyProject[key])) delete out[key];
    }
    return out;
  });
  return migrated;
}

/**
 * Upgrade stored site content to the current schema without discarding owner edits.
 * v7 keeps two pillars and the Freedom Tech specialty, independent of prior taxonomy.
 */
export function migrateSiteContent(stored: unknown): ContentMigrationResult {
  const next = defaultSiteContent as unknown as Json;
  const legacy = legacyV4 as unknown as Json;
  if (!isObj(stored)) {
    return { content: clone(defaultSiteContent), migrated: true, fromVersion: null };
  }
  const rawVersion = typeof stored.schemaVersion === "number" ? stored.schemaVersion : null;
  const fromVersion = rawVersion ?? 0;
  const out: Json = clone(stored);

  if (fromVersion < 5) {
    for (const key of Object.keys(next)) {
      if (key === "schemaVersion" || key === "projects" || key === "capabilities" || key === "serviceOptions") continue;
      if (key === "faq") {
        out.faq = migrateFaq(stored.faq, legacy.faq as FaqEntry[], next.faq as FaqEntry[]);
        continue;
      }
      if (key in stored && key in legacy) out[key] = migrateValue(stored[key], legacy[key], next[key]);
      else if (!(key in stored)) out[key] = clone(next[key]);
    }
    out.projects = migrateProjects(stored.projects, legacy.projects as Json[], next.projects as Json[]);
  } else if (fromVersion < defaultSiteContent.schemaVersion && Array.isArray(out.projects)) {
    out.projects = out.projects.map((project: unknown) => isObj(project) && Array.isArray(project.services)
      ? { ...project, services: canonicalProjectServices(project.services) }
      : project);
  }
  if (fromVersion < defaultSiteContent.schemaVersion) {
    out.schemaVersion = next.schemaVersion;
    out.capabilities = reconcileServices(stored.capabilities, defaultSiteContent.capabilities);
    out.serviceOptions = reconcileServices(stored.serviceOptions, defaultSiteContent.serviceOptions);
  }
  const content = withContentDefaults(out, next) as unknown as SiteConfig;
  if (fromVersion === 5 || fromVersion === 6) refreshLegacyDefaults(content);
  return { content, migrated: fromVersion !== defaultSiteContent.schemaVersion, fromVersion: rawVersion };
}
