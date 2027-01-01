import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";
import { buildFullProfileMarkdown, buildLlmsIndex, buildPublicProfile } from "../lib/public-profile";

const STALE = /AI-supercharged|Engineering services|Builds products, integrations, backend systems|from first build to handover/i;

test("public profile exposes the two pillars and labelled project proof", () => {
  const profile = buildPublicProfile();
  assert.equal(profile.schemaVersion, "2.1");
  assert.deepEqual(profile.services.map((service) => service.slug), ["mobile-development", "ai-solutions", "freedom-tech"]);
  for (const service of profile.services.slice(0, 2)) {
    assert.equal(service.engagementShapes.length, 3, `${service.slug} engagement shapes`);
    assert.ok(service.fit.some((line) => /Not a fit/i.test(line)));
    assert.equal(service.url, `https://gwhyyy.com/services/${service.slug}`);
  }
  assert.equal(profile.projects.length, defaultSiteContent.projects.length);
  for (const project of profile.projects) {
    assert.ok(project.role, `${project.slug} role`);
    assert.ok(project.status, `${project.slug} status`);
    assert.ok(project.caseStudyUrl.startsWith("https://gwhyyy.com/work/"));
    assert.ok(project.externalUrl.startsWith("https://"));
    for (const service of project.services) {
      assert.ok(["mobile-development", "ai-solutions"].includes(service), `${project.slug} ${service}`);
    }
  }
  const openai = profile.projects.find((project) => project.slug === "dart-openai")!;
  assert.match(openai.category, /Unofficial/);
  assert.equal(openai.role, "Independent creator and maintainer");
  const replicate = profile.projects.find((project) => project.slug === "replicate-dart")!;
  assert.ok(replicate);
  assert.ok(!JSON.stringify(profile).includes(defaultSiteContent.personal.phone), "profile omits private phone");
});

test("llms index and full profile render canonical two-pillar content without stale copy", () => {
  const index = buildLlmsIndex();
  assert.match(index, /^# Mohamed Anas Fikhi \(GWHYYY\)/);
  assert.match(index, /Mobile Development/);
  assert.match(index, /AI Solutions/);
  assert.match(index, /https:\/\/gwhyyy\.com\/services\/mobile-development/);
  assert.match(index, /https:\/\/gwhyyy\.com\/services\/ai-solutions/);
  assert.match(index, /https:\/\/gwhyyy\.com\/llms\.md/);
  assert.match(index, /https:\/\/gwhyyy\.com\/llms-full\.txt/);
  assert.match(index, /https:\/\/gwhyyy\.com\/profile\.json/);
  assert.ok(!STALE.test(index), "llms index has stale positioning");
  assert.ok(!/Other \/ not sure/.test(index), "llms index exposes a third service");

  const full = buildFullProfileMarkdown();
  for (const project of defaultSiteContent.projects) {
    assert.ok(full.includes(`https://gwhyyy.com/work/${project.slug}`), `missing ${project.slug}`);
  }
  assert.match(full, /### \[Mobile Development\]/);
  assert.match(full, /### \[AI Solutions\]/);
  assert.match(full, /Engagement shape: /);
  assert.match(full, /Role: Independent creator and maintainer/);
  assert.match(full, /Status: /);
  assert.ok(!STALE.test(full), "llms.md has stale positioning");
});

test("llms output follows stored content edits for parity", () => {
  const custom = structuredClone(defaultSiteContent);
  custom.personal.name = "Edited Name";
  const profile = buildPublicProfile(custom);
  const index = buildLlmsIndex(custom);
  const full = buildFullProfileMarkdown(custom);
  assert.equal(profile.name, "Edited Name");
  assert.match(index, /^# Edited Name/);
  assert.match(full, /^# Edited Name/);
  assert.equal(profile.services.length, 3);
  assert.deepEqual(profile.projects.map((project) => project.slug), buildPublicProfile(custom).projects.map((project) => project.slug));
});
