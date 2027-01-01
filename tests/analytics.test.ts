import assert from "node:assert/strict";
import { test } from "node:test";
import Database from "better-sqlite3";
import { buildServiceInquiries, countLiveContacts, contactRatePer100 } from "../lib/analytics";
import { normalizeContactService } from "../lib/service-taxonomy";

function setup() {
  const db = new Database(":memory:");
  db.exec(`CREATE TABLE contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lead_stage TEXT NOT NULL DEFAULT 'new',
    status TEXT NOT NULL DEFAULT 'unread',
    service TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );`);
  const add = (stage: string, status: string, daysAgo: number) =>
    db.prepare("INSERT INTO contacts (lead_stage, status, created_at) VALUES (?, ?, datetime('now', ?))")
      .run(stage, status, `-${daysAgo} days`);
  return { db, add };
}

test("archived inquiries are not counted as leads", () => {
  const { db, add } = setup();
  add("new", "unread", 1);
  add("qualified", "read", 2);
  add("archived", "archived", 3);
  add("new", "archived", 4);
  add("archived", "unread", 5);

  assert.equal(countLiveContacts(db, 30), 2, "30-day window excludes both archive paths");
  assert.equal(countLiveContacts(db), 2, "all-time count excludes both archive paths");
});

test("30-day window excludes older leads but keeps them in the all-time count", () => {
  const { db, add } = setup();
  add("new", "unread", 1);
  add("won", "read", 45);

  assert.equal(countLiveContacts(db, 30), 1);
  assert.equal(countLiveContacts(db), 2);
});

test("contact rate is contacts per 100 pageviews and never divides by zero", () => {
  assert.equal(contactRatePer100(3, 400), 0.8);
  assert.equal(contactRatePer100(1, 3), 33.3);
  assert.equal(contactRatePer100(0, 400), 0);
  assert.equal(contactRatePer100(4, 0), 0);
});

test("pillar inquiry counts map legacy values, exclude archives and separate qualification from intent", () => {
  const { db } = setup();
  const add = db.prepare("INSERT INTO contacts (service, lead_stage, status, created_at) VALUES (?, ?, ?, datetime('now', ?))");
  add.run("mobile-development", "new", "unread", "-1 days");
  add.run("product-engineering", "qualified", "read", "-2 days");
  add.run("ai-engineering", "qualified", "read", "-3 days");
  add.run("ai-solutions", "new", "unread", "-4 days");
  add.run("ai-solutions", "archived", "unread", "-1 days");
  add.run("mobile-development", "new", "archived", "-1 days");
  add.run("mobile-development", "qualified", "read", "-45 days");
  add.run("unknown-legacy", "new", "unread", "-1 days");
  add.run("freedom-tech", "qualified", "read", "-1 days");
  assert.equal(normalizeContactService("freedom-tech"), "freedom-tech");
  assert.equal(normalizeContactService("delivery-partner"), "not-sure");
  assert.deepEqual(buildServiceInquiries(db, 30), [
    { service: "mobile-development", label: "Mobile Development", inquiries: 2, qualified: 1 },
    { service: "ai-solutions", label: "AI Solutions", inquiries: 2, qualified: 1 },
    { service: "freedom-tech", label: "Nostr, Lightning & Freedom Tech", inquiries: 1, qualified: 1 },
    { service: "not-sure", label: "Not sure yet", inquiries: 1, qualified: 0 },
  ]);
  assert.equal(buildServiceInquiries(db, 30).reduce((sum, row) => sum + row.inquiries, 0), countLiveContacts(db, 30));
  assert.equal(buildServiceInquiries(db, 7).reduce((sum, row) => sum + row.inquiries, 0), 6);
  assert.equal(buildServiceInquiries(db, 90)[0].inquiries, 3);
  db.close();
});
