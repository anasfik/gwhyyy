import assert from "node:assert/strict";
import { test } from "node:test";
import legacyV4 from "../config/legacy/site-v4.json";
import { defaultSiteContent } from "../config/site";
import { migrateSiteContent } from "../lib/content-migrations";

test("v4 owner edits and unknown fields survive migration", () => {
  const stored = { ...structuredClone(legacyV4), extra: { evidence: true } };
  stored.copy.hero.title = "Owner headline";
  stored.personal.email = "owner@example.test";
  stored.faq[0].answer = "Owner answer";
  const result = migrateSiteContent(stored).content;
  assert.equal(result.schemaVersion, 7);
  assert.equal(result.copy.hero.title, "Owner headline");
  assert.equal(result.personal.email, "owner@example.test");
  assert.deepEqual(Reflect.get(result, "extra"), { evidence: true });
  assert.ok(result.faq.some((entry) => entry.answer === "Owner answer"));
  assert.deepEqual(result.capabilities.map((item) => item.slug), ["mobile-development", "ai-solutions", "freedom-tech"]);
});

test("v5 appends freedom once without replacing dashboard edits", () => {
  const stored = { ...structuredClone(defaultSiteContent), extra: { value: 1 } };
  stored.schemaVersion = 5;
  stored.capabilities = stored.capabilities.filter((item) => item.slug !== "freedom-tech");
  stored.serviceOptions = stored.serviceOptions.filter((item) => item.slug !== "freedom-tech");
  stored.faq = [{ question: "Custom", answer: "Answer" }];
  stored.personal.title = "Mobile Developer & AI Solutions Engineer";
  stored.copy.hero.title = "Owner headline";
  const replicate = stored.projects.find((project) => project.slug === "replicate-dart");
  assert.ok(replicate);
  replicate.status = "Community SDK · 2.0.0 on main; pub.dev release pending";
  replicate.summary = "Owner project note";
  const result = migrateSiteContent(stored).content;
  assert.deepEqual(result.faq, stored.faq);
  assert.deepEqual(Reflect.get(result, "extra"), stored.extra);
  assert.equal(result.personal.title, defaultSiteContent.personal.title);
  assert.equal(result.copy.hero.title, "Owner headline");
  assert.equal(result.projects.find((project) => project.slug === "replicate-dart")?.status, "Published unofficial SDK · 2.0.0");
  assert.equal(result.projects.find((project) => project.slug === "replicate-dart")?.summary, "Owner project note");
  assert.equal(result.capabilities.filter((item) => item.slug === "freedom-tech").length, 1);
  assert.equal(result.serviceOptions.filter((item) => item.slug === "freedom-tech").length, 1);
  assert.deepEqual(migrateSiteContent(result).content, result);
});

test("v5 refreshes known legacy public copy from the production snapshot", () => {
  const stored = structuredClone(defaultSiteContent);
  stored.schemaVersion = 5;
  stored.personal.headline = stored.copy.hero.title = "I build software. From complex integrations to complete products.";
  stored.personal.summary = stored.copy.hero.subline = "I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software.";
  stored.seo.title = "Mohamed Anas Fikhi — Software Engineer & Product Builder";
  stored.seo.description = "Independent software engineer and product builder helping startups and businesses ship SaaS, mobile apps, integrations, AI features, and production software.";
  stored.copy.services.body = "Four ways to engage, backed by the same engineering practice. Each one links to a detailed explanation and an inquiry form that starts with the right service selected.";
  const { content } = migrateSiteContent(stored);
  assert.deepEqual(content.copy.hero, defaultSiteContent.copy.hero);
  assert.equal(content.copy.services.body, defaultSiteContent.copy.services.body);
  assert.deepEqual(content.personal, defaultSiteContent.personal);
  assert.deepEqual(content.seo, defaultSiteContent.seo);
});
