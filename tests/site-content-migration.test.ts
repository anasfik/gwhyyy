import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";

test("site content migration preserves dashboard evidence and rolls back a rejected write", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gwhyyy-content-migration-"));
  const previousPath = process.env.DATABASE_PATH;
  process.env.DATABASE_PATH = path.join(dir, "legacy.db");
  t.after(() => {
    if (previousPath === undefined) delete process.env.DATABASE_PATH;
    else process.env.DATABASE_PATH = previousPath;
    fs.rmSync(dir, { recursive: true, force: true });
  });
  const { getDb } = await import("../lib/db");
  const { getSiteContentRecord } = await import("../lib/site-content");
  const db = getDb();
  try {
    for (const schemaVersion of [4, 5]) {
      await t.test(`v${schemaVersion} → v6 preserves evidence and archives once`, () => {
        const legacy = { ...structuredClone(defaultSiteContent), schemaVersion };
        legacy.copy.hero.title = "Dashboard headline";
        legacy.personal.email = "contact@example.test";
        legacy.links.email = "mailto:contact@example.test";
        legacy.metrics = [{ label: "Dashboard metric", value: "12", source: "Fixture" }];
        const project = { ...legacy.projects[0], slug: "dashboard-project", summary: "Dashboard project" };
        assert.ok(project.media?.length);
        project.media[0].src = "/dashboard-media.png";
        legacy.projects = [project];
        legacy.capabilities = legacy.capabilities.filter(item => item.slug !== "freedom-tech");
        legacy.serviceOptions = legacy.serviceOptions.filter(item => item.slug !== "freedom-tech");
        const document = JSON.stringify(legacy);
        db.prepare("INSERT INTO site_content (id, document, version) VALUES (1, ?, 12) ON CONFLICT(id) DO UPDATE SET document = excluded.document, version = excluded.version").run(document);
        db.exec("DELETE FROM site_content_revisions");

        if (schemaVersion === 5) {
          db.exec("CREATE TRIGGER reject_content_update BEFORE UPDATE ON site_content BEGIN SELECT RAISE(ABORT, 'fixture rejects migration'); END");
          try {
            assert.throws(() => getSiteContentRecord(), /fixture rejects migration/);
            assert.deepEqual(db.prepare("SELECT version, document FROM site_content").get(), { version: 12, document });
            assert.equal(db.prepare("SELECT count(*) AS count FROM site_content_revisions").pluck().get(), 0);
          } finally {
            db.exec("DROP TRIGGER reject_content_update");
          }
        }

        const result = getSiteContentRecord();
        assert.equal(result.version, 13);
        assert.equal(result.content.schemaVersion, 6);
        assert.deepEqual(result.content.projects, legacy.projects);
        assert.deepEqual(result.content.metrics, legacy.metrics);
        assert.equal(result.content.personal.email, legacy.personal.email);
        assert.equal(result.content.links.email, legacy.links.email);
        assert.equal(result.content.copy.hero.title, schemaVersion === 5 ? "Dashboard headline" : defaultSiteContent.copy.hero.title);
        assert.equal(result.content.capabilities.filter(item => item.slug === "freedom-tech").length, 1);
        assert.equal(result.content.serviceOptions.filter(item => item.slug === "freedom-tech").length, 1);
        assert.deepEqual(getSiteContentRecord(), result);
        assert.deepEqual(db.prepare("SELECT version, document FROM site_content_revisions").all(), [{ version: 12, document }]);
      });
    }
  } finally {
    db.close();
  }
});
