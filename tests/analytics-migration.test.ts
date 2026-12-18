import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import Database from "better-sqlite3";

test("existing analytics tables gain product, environment, and UTM columns without losing rows", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gwhyyy-analytics-migration-"));
  const file = path.join(dir, "legacy.db");
  try {
    const legacy = new Database(file);
    legacy.exec(`
      CREATE TABLE page_views (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        path TEXT NOT NULL,
        referrer TEXT,
        country TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        path TEXT,
        referrer TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
    legacy.prepare("INSERT INTO page_views (path, referrer) VALUES ('/legacy', '')").run();
    legacy.prepare("INSERT INTO events (name, path, referrer) VALUES ('legacy_event', '/legacy', '')").run();
    legacy.close();

    process.env.DATABASE_PATH = file;
    const { getDb } = await import("../lib/db");
    const db = getDb();
    for (const table of ["page_views", "events"]) {
      const columns = new Set((db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]).map((column) => column.name));
      for (const expected of ["product", "environment", "utm_source", "utm_medium", "utm_campaign"]) {
        assert.ok(columns.has(expected), `${table} missing ${expected}`);
      }
    }
    const page = db.prepare("SELECT path, product, environment FROM page_views WHERE path = '/legacy'").get() as { path: string; product: string; environment: string };
    assert.deepEqual(page, { path: "/legacy", product: "gwhyyy", environment: "production" });
    const event = db.prepare("SELECT name, product, environment FROM events WHERE name = 'legacy_event'").get() as { name: string; product: string; environment: string };
    assert.deepEqual(event, { name: "legacy_event", product: "gwhyyy", environment: "production" });
    db.close();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
