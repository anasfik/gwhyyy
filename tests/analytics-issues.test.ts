import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import Database from "better-sqlite3";
import { buildWeeklyReport } from "../lib/weekly-report";
import {
  analyticsEnvironment,
  analyticsProduct,
  buildFunnel,
  normalizeWindowDays,
  recordContactOutcome,
  recordEvent,
  recordPageView,
  sanitizeAnalyticsPath,
  sanitizeReferrer,
} from "../lib/analytics";
import { hasAttribution, normalizeAttribution, parseAttributionFromSearch } from "../lib/attribution";

type Db = Database.Database;

function setupDb(): Db {
  const db = new Database(":memory:");
  db.exec(`
    CREATE TABLE contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_stage TEXT NOT NULL DEFAULT 'new',
      status TEXT NOT NULL DEFAULT 'unread',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT NOT NULL,
      referrer TEXT,
      country TEXT,
      product TEXT NOT NULL DEFAULT 'gwhyyy',
      environment TEXT NOT NULL DEFAULT 'production',
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      path TEXT,
      referrer TEXT,
      product TEXT NOT NULL DEFAULT 'gwhyyy',
      environment TEXT NOT NULL DEFAULT 'production',
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  return db;
}

const production = { product: "gwhyyy", environment: "production" };

test("product and environment are derived without trusting the browser", () => {
  assert.equal(analyticsProduct("gwhyyy.com"), "gwhyyy");
  assert.equal(analyticsProduct("www.gwhyyy.com"), "gwhyyy");
  assert.equal(analyticsProduct("reqistry.dev"), "unknown");
  assert.equal(analyticsProduct("localhost:3000"), "unknown");
  assert.equal(analyticsProduct(null), "unknown");

  assert.equal(analyticsEnvironment("production", undefined), "production");
  assert.equal(analyticsEnvironment("development", undefined), "development");
  assert.equal(analyticsEnvironment("production", "staging"), "staging");
  assert.equal(analyticsEnvironment("production", "bogus"), "production");
});

test("tracking paths and referrers drop query strings and fragments", () => {
  assert.equal(sanitizeAnalyticsPath("/contact?email=private@example.com#form"), "/contact");
  assert.equal(sanitizeAnalyticsPath("https://evil.example/path"), "");
  assert.equal(sanitizeAnalyticsPath("/work/reqistry?utm_source=github"), "/work/reqistry");
  assert.equal(sanitizeReferrer("https://example.com/page?token=secret#frag"), "https://example.com/page");
  assert.equal(sanitizeReferrer("https://example.com"), "https://example.com");
  assert.equal(sanitizeReferrer("not a url"), "");
  assert.equal(sanitizeReferrer("javascript:alert(1)"), "");
});

test("UTM attribution uses a small allowlist and bounded campaign names", () => {
  const attribution = parseAttributionFromSearch("?utm_source=GitHub&utm_medium=profile&utm_campaign=Launch-2026&email=private@example.com");
  assert.deepEqual(attribution, { source: "github", medium: "profile", campaign: "launch-2026" });

  const invalid = parseAttributionFromSearch("?utm_source=some other source&utm_medium=nope-pro");
  assert.deepEqual(invalid, { source: "unknown", medium: "unknown", campaign: "" });
  assert.deepEqual(normalizeAttribution({ source: "linkedin", medium: "social", campaign: "bad value!" }), { source: "linkedin", medium: "social", campaign: "unknown" });
  assert.deepEqual(parseAttributionFromSearch("?email=private@example.com"), { source: "", medium: "", campaign: "" });
  assert.equal(hasAttribution(attribution), true);
  assert.equal(hasAttribution(normalizeAttribution({})), false);
});

test("the analysis window accepts only supported day counts", () => {
  assert.equal(normalizeWindowDays("7"), 7);
  assert.equal(normalizeWindowDays(90), 90);
  assert.equal(normalizeWindowDays("30"), 30);
  assert.equal(normalizeWindowDays("14"), 30);
  assert.equal(normalizeWindowDays(null), 30);
});

test("recordPageView and recordEvent persist product, environment and attribution", () => {
  const db = setupDb();
  const attribution = { source: "github", medium: "profile", campaign: "portfolio" };
  recordPageView(db, production, { path: "/work", referrer: "https://github.com/example?token=hidden", utm: attribution });
  recordEvent(db, production, { name: "cta_contact_click", path: "/work", referrer: "" });

  const page = db.prepare("SELECT * FROM page_views").get() as Record<string, unknown>;
  assert.equal(page.path, "/work");
  assert.equal(page.product, "gwhyyy");
  assert.equal(page.environment, "production");
  assert.equal(page.utm_source, "github");
  assert.equal(page.utm_medium, "profile");
  assert.equal(page.utm_campaign, "portfolio");

  const event = db.prepare("SELECT * FROM events").get() as Record<string, unknown>;
  assert.equal(event.name, "cta_contact_click");
  assert.equal(event.product, "gwhyyy");
  assert.equal(event.environment, "production");
});

test("contact outcomes are distinct normalized events with no contact fields", () => {
  const db = setupDb();
  recordContactOutcome(db, production, "submitted", "/work/reqistry");
  recordContactOutcome(db, production, "duplicate");
  recordContactOutcome(db, production, "validation");
  recordContactOutcome(db, production, "persistence");
  recordContactOutcome(db, production, "bad_request");

  const names = (db.prepare("SELECT name FROM events ORDER BY id").all() as { name: string }[]).map((row) => row.name);
  assert.deepEqual(names, [
    "inquiry_submitted",
    "inquiry_duplicate",
    "inquiry_failed:validation",
    "inquiry_failed:persistence",
    "inquiry_failed:bad_request",
  ]);
  const paths = db.prepare("SELECT path, referrer FROM events ORDER BY id").all() as { path: string; referrer: string | null }[];
  assert.ok(paths.every((row) => row.path === "/contact"));
  assert.equal(paths[0].referrer, "/work/reqistry");
  assert.ok(names.every((name) => !name.includes("@") && !name.includes("secret")));
});

test("funnel counts production portfolio traffic only and supports window changes", () => {
  const db = setupDb();
  const insertPage = db.prepare("INSERT INTO page_views (path, product, environment, created_at) VALUES (?, ?, ?, datetime('now', ?))");
  insertPage.run("/", "gwhyyy", "production", "-1 day");
  insertPage.run("/", "gwhyyy", "production", "-10 days");
  insertPage.run("/", "gwhyyy", "production", "-40 days");
  insertPage.run("/", "gwhyyy", "test", "-1 day");
  insertPage.run("/", "unknown", "production", "-1 day");
  insertPage.run("/work", "gwhyyy", "production", "-1 day");
  recordPageView(db, { product: "gwhyyy", environment: "staging" }, { path: "/", referrer: "", utm: { source: "", medium: "", campaign: "" } });

  const insertEvent = db.prepare("INSERT INTO events (name, path, product, environment, created_at) VALUES (?, ?, ?, ?, datetime('now', ?))");
  insertEvent.run("cta_contact_click", "/", "gwhyyy", "production", "-1 day");
  insertEvent.run("cta_contact_click", "/", "gwhyyy", "production", "-10 days");
  insertEvent.run("cta_contact_click", "/", "gwhyyy", "production", "-40 days");
  insertEvent.run("cta_contact_click", "/", "gwhyyy", "test", "-1 day");
  insertEvent.run("inquiry_start", "/contact", "gwhyyy", "production", "-1 day");
  insertEvent.run("inquiry_start", "/contact", "gwhyyy", "production", "-40 days");
  insertEvent.run("inquiry_submitted", "/contact", "gwhyyy", "production", "-1 day");
  insertEvent.run("inquiry_submitted", "/contact", "gwhyyy", "production", "-40 days");

  const thirty = buildFunnel(db, 30);
  assert.deepEqual(thirty.map((step) => step.count), [2, 2, 1, 1]);
  assert.deepEqual(thirty.map((step) => step.key), ["portfolio_view", "contact_cta_click", "form_start", "confirmed_submission"]);

  const seven = buildFunnel(db, 7);
  assert.deepEqual(seven.map((step) => step.count), [1, 1, 1, 1]);
});

test("weekly report compares equivalent production windows and flags low signal", () => {
  const db = setupDb();
  const page = db.prepare("INSERT INTO page_views (path, product, environment, created_at) VALUES ('/', ?, ?, ?)");
  page.run("gwhyyy", "production", "2026-12-10 00:00:00");
  page.run("gwhyyy", "production", "2026-12-12 00:00:00");
  page.run("gwhyyy", "production", "2026-12-05 00:00:00");
  page.run("gwhyyy", "production", "2026-11-20 00:00:00");
  page.run("gwhyyy", "test", "2026-12-10 00:00:00");

  const event = db.prepare("INSERT INTO events (name, path, product, environment, created_at) VALUES (?, '/contact', ?, ?, ?)");
  for (const name of ["cta_contact_click", "inquiry_start", "inquiry_submitted", "inquiry_duplicate", "inquiry_failed:validation"]) {
    event.run(name, "gwhyyy", "production", "2026-12-10 00:00:00");
  }
  event.run("cta_contact_click", "gwhyyy", "production", "2026-12-05 00:00:00");
  event.run("cta_contact_click", "gwhyyy", "production", "2026-12-06 00:00:00");

  const report = buildWeeklyReport(db, new Date("2026-12-15T00:00:00Z"));
  assert.equal(report.product, "gwhyyy");
  assert.equal(report.environment, "production");
  assert.deepEqual(report.current, {
    pageViews: 2,
    contactCtas: 1,
    formStarts: 1,
    acceptedInquiries: 1,
    failedInquiries: 1,
    duplicateRetries: 1,
  });
  assert.deepEqual(report.previous, {
    pageViews: 1,
    contactCtas: 2,
    formStarts: 0,
    acceptedInquiries: 0,
    failedInquiries: 0,
    duplicateRetries: 0,
  });
  assert.equal(report.lowSignal, true);
  assert.match(report.caveat, /not alerts/);
  assert.equal(report.dashboardPath, "/dashboard/analytics");
});

test("revenue analytics schema and synthetic samples forbid payment credentials", () => {
  const read = (name: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), "docs/analytics", name), "utf8"));
  const schema = read("revenue-events.schema.json") as { title: string; required: string[]; forbidden_fields: string[] };
  const samples = read("revenue-events.synthetic.json") as Record<string, unknown>[];
  assert.match(schema.title, /revenue/i);
  assert.ok(Array.isArray(samples) && samples.length >= 3);
  const forbidden = ["card_number", "cvc", "iban", "email", "description", "access_token", "secret"];
  assert.deepEqual(schema.forbidden_fields, forbidden);
  for (const sample of samples) {
    for (const field of schema.required) assert.ok(sample[field] !== undefined, `missing ${field}`);
    assert.match(String(sample.currency), /^[A-Z]{3}$/);
    assert.ok(Number.isInteger(sample.gross_minor) && Number.isInteger(sample.net_minor));
    assert.equal(sample.product, "gwhyyy");
    assert.equal(sample.environment, "test");
    for (const field of forbidden) assert.equal(sample[field], undefined);
    for (const key of Object.keys(sample)) assert.ok(!/card|cvc|iban|token|secret|password/i.test(key), `forbidden key ${key}`);
  }
  assert.ok(samples.some((sample) => sample.event_name === "payment_refunded" && Number(sample.refund_minor) > 0));
  assert.ok(samples.some((sample) => sample.event_name === "payment_captured" && Number(sample.gross_minor) - Number(sample.fee_minor) === Number(sample.net_minor)));
});
