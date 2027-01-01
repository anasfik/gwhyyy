import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";
import { refreshPublicCopy } from "../lib/public-copy";

const slugs = ["reqistry", "flutterguard"];
const dated = /\b(?:20\d{2}|v\d+\.\d+|stars?|downloads?|last month|at the time|in review)\b|\b\d[\d.,]*\s+reviews?\b/i;

test("targeted case studies describe engineering without dated proof or popularity counters", () => {
  for (const slug of slugs) {
    const project = defaultSiteContent.projects.find(project => project.slug === slug)!;
    assert.equal(project.period, undefined, `${slug} still has a period`);
    const prose = { ...project, media: project.media?.map(({ alt, caption }) => ({ alt, caption })) };
    assert.equal(dated.test(JSON.stringify(prose)), false, `${slug} includes time-sensitive copy`);
    const references = project.references;
    assert.ok(references && references.length >= 4, `${slug} needs navigable evidence`);
    for (const reference of references) {
      assert.equal(new URL(reference.href).protocol, "https:");
      assert.ok(reference.label && reference.description);
    }
  }
  const flutterguard = defaultSiteContent.projects.find(project => project.slug === "flutterguard")!;
  const text = JSON.stringify(flutterguard);
  for (const term of ["CLI", "engine", "SARIF", "static", "confirmed"]) assert.ok(text.includes(term), term);
  assert.match(text, /not.*(?:certification|runtime)|does not.*(?:execute|verify)/i);
});

test("refreshes recognized legacy case studies without resetting storage or presentation settings", () => {
  const stored = structuredClone(defaultSiteContent);
  const legacySignals = ["3,090 APIs tracked / 5K+ Android downloads", "v0.3.4 shipped / offline by design"];
  for (const [index, slug] of slugs.entries()) {
    const project = stored.projects.find(project => project.slug === slug)!;
    project.signal = legacySignals[index];
    project.summary = "Legacy copy to replace";
    project.period = "2026";
    project.order = 20 + index;
    project.featured = false;
  }
  const before = structuredClone(stored);
  const result = refreshPublicCopy(stored);
  for (const slug of slugs) {
    const project = result.projects.find(project => project.slug === slug)!;
    const expected = defaultSiteContent.projects.find(project => project.slug === slug)!;
    assert.equal(project.summary, expected.summary);
    assert.equal(project.signal, expected.signal);
    assert.equal(project.period, undefined);
    assert.equal(project.order, before.projects.find(project => project.slug === slug)!.order);
    assert.equal(project.featured, false);
    assert.deepEqual(project.media, before.projects.find(project => project.slug === slug)!.media);
  }
  assert.deepEqual(result.projects.filter(project => !slugs.includes(project.slug)), stored.projects.filter(project => !slugs.includes(project.slug)));
  assert.deepEqual(stored, before);
  assert.equal(result.schemaVersion, before.schemaVersion);
  assert.deepEqual(refreshPublicCopy(result), result);
});

test("does not overwrite a custom case study after its shipped marker has been replaced", () => {
  const stored = structuredClone(defaultSiteContent);
  stored.projects[0].signal = "My edited project";
  stored.projects[0].summary = "My edited story";
  assert.deepEqual(refreshPublicCopy(stored).projects, stored.projects);
});
