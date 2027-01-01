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
  const { getSiteContentRecord, saveSiteContent, validateSiteContent } = await import("../lib/site-content");
  const db = getDb();
  try {
    for (const [schemaVersion, broad] of [[4, false], [5, false], [5, true], [6, true]] as const) {
      await t.test(`v${schemaVersion} (${broad ? "broad" : "pillar"} taxonomy) upgrades and archives once`, () => {
        const legacy = { ...structuredClone(defaultSiteContent), schemaVersion };
        legacy.copy.hero.title = "Dashboard headline";
        legacy.personal.email = "contact@example.test";
        legacy.links.email = "mailto:contact@example.test";
        legacy.metrics = [{ label: "Dashboard metric", value: "12", source: "Fixture" }];
        const project = { ...legacy.projects[0], slug: "dashboard-project", summary: "Dashboard project" };
        project.services = ["product-engineering"];
        assert.ok(project.media?.length);
        project.media[0].src = "/dashboard-media.png";
        legacy.projects = [project];
        legacy.capabilities = legacy.capabilities.filter(item => item.slug !== "freedom-tech");
        legacy.serviceOptions = legacy.serviceOptions.filter(item => item.slug !== "freedom-tech");
        if (broad) {
          const slugs = ["existing-product-development", "ai-engineering", "integrations-infrastructure", "product-engineering", "business-intelligence", "delivery-partner", "freedom-tech"];
          legacy.capabilities = slugs.map(slug => ({ ...legacy.capabilities[0], slug }));
          legacy.serviceOptions = [...slugs, "not-sure"].map(slug => ({ slug, label: slug }));
        } else {
          legacy.capabilities[0].title = "Owner pillar title";
        }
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
        assert.equal(result.content.schemaVersion, defaultSiteContent.schemaVersion);
        assert.deepEqual(result.content.projects, [{ ...project, services: ["mobile-development"] }]);
        assert.deepEqual(result.content.metrics, legacy.metrics);
        assert.equal(result.content.personal.email, legacy.personal.email);
        assert.equal(result.content.links.email, legacy.links.email);
        assert.equal(result.content.copy.hero.title, "Dashboard headline");
        assert.deepEqual(result.content.capabilities.map(item => item.slug).sort(), defaultSiteContent.capabilities.map(item => item.slug).sort());
        assert.deepEqual(result.content.serviceOptions.map(item => item.slug).sort(), defaultSiteContent.serviceOptions.map(item => item.slug).sort());
        if (!broad) assert.equal(result.content.capabilities[0].title, "Owner pillar title");
        assert.deepEqual(validateSiteContent(result.content), []);
        assert.deepEqual(getSiteContentRecord(), result);
        assert.deepEqual(db.prepare("SELECT version, document FROM site_content_revisions").all(), [{ version: 12, document }]);
        assert.equal(saveSiteContent(result.content, result.version).ok, true);
      });
    }
  } finally {
    db.close();
  }
});
