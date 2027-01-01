import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";

const slugs = ["reqistry", "flutterguard"];
const dated = /\b(?:20\d{2}|v\d+\.\d+|stars?|downloads?|last month|at the time|in review)\b|\b\d[\d.,]*\s+reviews?\b/i;

test("Reqistry and FlutterGuard cases describe engineering without dated proof or popularity counters", () => {
  for (const slug of slugs) {
    const project = defaultSiteContent.projects.find((item) => item.slug === slug)!;
    assert.equal(project.period, undefined, `${slug} still has a period`);
    const prose = { ...project, media: project.media?.map(({ alt, caption }) => ({ alt, caption })) };
    assert.equal(dated.test(JSON.stringify(prose)), false, `${slug} includes time-sensitive copy`);
    assert.ok(project.references && project.references.length >= 4, `${slug} needs navigable evidence`);
    for (const reference of project.references) {
      assert.equal(new URL(reference.href).protocol, "https:");
      assert.ok(reference.label && reference.description);
    }
  }
  const flutterguard = defaultSiteContent.projects.find((item) => item.slug === "flutterguard")!;
  const text = JSON.stringify(flutterguard);
  for (const term of ["CLI", "engine", "SARIF", "static", "confirmed"]) assert.ok(text.includes(term), term);
  assert.match(text, /not.*(?:certification|runtime)|does not.*(?:execute|verify)/i);
  for (const media of flutterguard.media ?? []) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", media.src)), `missing ${media.src}`);
  }
});

test("Reqistry spans both pillars with the Android client called out", () => {
  const reqistry = defaultSiteContent.projects.find((item) => item.slug === "reqistry")!;
  assert.deepEqual(reqistry.services, ["mobile-development", "ai-solutions"]);
  assert.match(JSON.stringify(reqistry), /Android/);
  assert.match(JSON.stringify(reqistry), /MCP/);
  for (const media of reqistry.media ?? []) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", media.src)), `missing ${media.src}`);
  }
});

test("legacy contact and service routes map through the canonical taxonomy", async () => {
  const { normalizeContactService, canonicalProjectServices } = await import("../lib/service-taxonomy");
  assert.equal(normalizeContactService("product-engineering"), "mobile-development");
  assert.equal(normalizeContactService("existing-product-development"), "mobile-development");
  assert.equal(normalizeContactService("ai-engineering"), "ai-solutions");
  assert.equal(normalizeContactService("integrations-infrastructure"), "not-sure");
  assert.equal(normalizeContactService("other"), "not-sure");
  assert.equal(normalizeContactService("nonsense"), undefined);
  assert.deepEqual(canonicalProjectServices(["product-engineering", "ai-engineering"]), ["mobile-development", "ai-solutions"]);
  assert.deepEqual(canonicalProjectServices(["existing-product-development"]), ["mobile-development"]);
});
