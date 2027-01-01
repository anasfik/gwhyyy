import type Database from "better-sqlite3";
import { EMPTY_ATTRIBUTION, normalizeAttribution, type Attribution } from "./attribution";
import { CONTACT_SERVICE_OPTIONS, normalizeContactService } from "./service-taxonomy";

// An archived inquiry was dismissed, not converted. Counting it as a lead inflates the contact rate.
const LIVE = "lead_stage <> 'archived' AND status <> 'archived'";
const PRODUCTION_PRODUCT = "gwhyyy";
const PRODUCTION_ENVIRONMENT = "production";

export type AnalyticsContext = { product: string; environment: string };
export type ServiceInquiries = { service: string; label: string; inquiries: number; qualified: number };

export function buildServiceInquiries(db: Database.Database, days: number): ServiceInquiries[] {
  const result = CONTACT_SERVICE_OPTIONS.map(({ slug, label }) => ({ service: slug, label, inquiries: 0, qualified: 0 }));
  const rows = db.prepare(`SELECT service, lead_stage, COUNT(*) AS count FROM contacts WHERE ${LIVE} AND created_at >= datetime('now', ?) GROUP BY service, lead_stage`)
    .all(`-${normalizeWindowDays(days)} days`) as { service: string; lead_stage: string; count: number }[];
  for (const row of rows) {
    const service = normalizeContactService(row.service) ?? "not-sure";
    const total = result.find((entry) => entry.service === service)!;
    total.inquiries += row.count;
    if (row.lead_stage === "qualified") total.qualified += row.count;
  }
  return result;
}

export function countLiveContacts(db: Database.Database, sinceDays?: number): number {
  const where = sinceDays === undefined ? LIVE : `${LIVE} AND created_at >= datetime('now', ?)`;
  const stmt = db.prepare(`SELECT COUNT(*) AS c FROM contacts WHERE ${where}`);
  const row = (sinceDays === undefined ? stmt.get() : stmt.get(`-${sinceDays} days`)) as { c: number };
  return row.c;
}

export function contactRatePer100(leads: number, views: number): number {
  return views > 0 ? Math.round((leads / views) * 1000) / 10 : 0;
}

export function analyticsProduct(host: string | null | undefined): string {
  const value = (host ?? "").split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
  const bare = value.startsWith("www.") ? value.slice(4) : value;
  return bare === "gwhyyy.com" ? "gwhyyy" : "unknown";
}

export function analyticsEnvironment(nodeEnv: string | undefined, override?: string | undefined): string {
  const candidate = (override ?? "").trim().toLowerCase();
  if (candidate === "production" || candidate === "staging" || candidate === "development" || candidate === "test") return candidate;
  if (nodeEnv === "production") return "production";
  if (nodeEnv === "test") return "test";
  return "development";
}

export function analyticsContextFromRequest(req: Request): AnalyticsContext {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  return {
    product: analyticsProduct(host),
    environment: analyticsEnvironment(process.env.NODE_ENV, process.env.ANALYTICS_ENV),
  };
}

export function normalizeWindowDays(value: string | number | null | undefined): 7 | 30 | 90 {
  const parsed = typeof value === "number" ? value : Number(value);
  return parsed === 7 || parsed === 30 || parsed === 90 ? parsed : 30;
}

export function sanitizeAnalyticsPath(value: unknown): string {
  if (typeof value !== "string") return "";
  const clean = value.trim().split(/[?#]/, 1)[0].slice(0, 500);
  return clean.startsWith("/") && !clean.startsWith("//") ? clean : "";
}

export function sanitizeReferrer(value: unknown): string {
  if (typeof value !== "string" || !value.trim()) return "";
  if (value.startsWith("/") && !value.startsWith("//")) return sanitizeAnalyticsPath(value);
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    const path = url.pathname === "/" ? "" : url.pathname;
    return `${url.origin}${path}`.slice(0, 500);
  } catch {
    return "";
  }
}

export function recordPageView(
  db: Database.Database,
  context: AnalyticsContext,
  input: { path: string; referrer?: string; utm?: Attribution },
): void {
  const utm = normalizeAttribution(input.utm);
  db.prepare(
    "INSERT INTO page_views (path, referrer, product, environment, utm_source, utm_medium, utm_campaign) VALUES (?, ?, ?, ?, ?, ?, ?)",
  ).run(
    sanitizeAnalyticsPath(input.path),
    sanitizeReferrer(input.referrer),
    context.product,
    context.environment,
    utm.source,
    utm.medium,
    utm.campaign || "",
  );
}

export function recordEvent(
  db: Database.Database,
  context: AnalyticsContext,
  input: { name: string; path: string; referrer?: string; utm?: Attribution },
): void {
  const utm = normalizeAttribution(input.utm);
  db.prepare(
    "INSERT INTO events (name, path, referrer, product, environment, utm_source, utm_medium, utm_campaign) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(
    input.name,
    sanitizeAnalyticsPath(input.path),
    sanitizeReferrer(input.referrer),
    context.product,
    context.environment,
    utm.source,
    utm.medium,
    utm.campaign,
  );
}

export type ContactOutcome = "submitted" | "duplicate" | "validation" | "persistence" | "bad_request";

export const CONTACT_OUTCOME_EVENTS: Record<ContactOutcome, string> = {
  submitted: "inquiry_submitted",
  duplicate: "inquiry_duplicate",
  validation: "inquiry_failed:validation",
  persistence: "inquiry_failed:persistence",
  bad_request: "inquiry_failed:bad_request",
};

export function recordContactOutcome(
  db: Database.Database,
  context: AnalyticsContext,
  outcome: ContactOutcome,
  source = "",
): void {
  recordEvent(db, context, {
    name: CONTACT_OUTCOME_EVENTS[outcome],
    path: "/contact",
    referrer: source,
    utm: EMPTY_ATTRIBUTION,
  });
}

export type FunnelStep = {
  key: "portfolio_view" | "contact_cta_click" | "form_start" | "confirmed_submission";
  label: string;
  count: number;
  definition: string;
};

export function buildFunnel(db: Database.Database, days: number): FunnelStep[] {
  const since = `-${Math.max(1, Math.trunc(days))} days`;
  const filter = `product = '${PRODUCTION_PRODUCT}' AND environment = '${PRODUCTION_ENVIRONMENT}' AND created_at >= datetime('now', ?)`;
  const count = (sql: string) => (db.prepare(sql).get(since) as { c: number }).c;

  return [
    {
      key: "portfolio_view",
      label: "Portfolio home views",
      count: count(`SELECT COUNT(*) AS c FROM page_views WHERE ${filter} AND path = '/'`),
      definition: "Production page_views with path /",
    },
    {
      key: "contact_cta_click",
      label: "Contact CTA clicks",
      count: count(`SELECT COUNT(*) AS c FROM events WHERE ${filter} AND name = 'cta_contact_click'`),
      definition: "Production events with name cta_contact_click",
    },
    {
      key: "form_start",
      label: "Contact form starts",
      count: count(`SELECT COUNT(*) AS c FROM events WHERE ${filter} AND name = 'inquiry_start'`),
      definition: "Production events with name inquiry_start",
    },
    {
      key: "confirmed_submission",
      label: "Confirmed inquiries",
      count: count(`SELECT COUNT(*) AS c FROM events WHERE ${filter} AND name = 'inquiry_submitted'`),
      definition: "Production events with name inquiry_submitted (one per accepted inquiry; duplicate retries use inquiry_duplicate)",
    },
  ];
}
