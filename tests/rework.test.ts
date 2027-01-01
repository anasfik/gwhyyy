import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";

const STALE = /AI-supercharged|engineer who actually ships|from first build to handover|What I made and work\(ed\) at|Software Engineer for Products|Software Engineer & Product Builder|Other \/ not sure|Engineering services/i;

test("defaults keep both pillars and add Freedom Tech under the GWHYYY identity", () => {
  const { seo, personal, copy, capabilities, serviceOptions } = defaultSiteContent;
  assert.equal(personal.title, "Independent Product & AI Execution Partner");
  assert.equal(copy.hero.title, "Bring me a problem. I’ll build the solution.");
  assert.equal(copy.hero.ctaPrimary, "Discuss a project");
  assert.equal(copy.hero.ctaSecondary, "View selected work");
  assert.equal(copy.hero.resumeLabel, "View résumé");
  assert.equal(copy.nav.primaryCta, "Discuss a project");
  assert.deepEqual(copy.nav.links.map((link) => link.href), [
    "/work",
    "/services/mobile-development",
    "/services/ai-solutions",
    "/about",
  ]);
  assert.deepEqual(capabilities.map((service) => service.slug), ["mobile-development", "ai-solutions", "freedom-tech"]);
  assert.deepEqual(capabilities.map((service) => service.title), ["Mobile Development", "AI Solutions", "Nostr, Lightning & Freedom Tech"]);
  assert.deepEqual(serviceOptions.map((option) => option.slug), ["mobile-development", "ai-solutions", "freedom-tech", "not-sure"]);
  assert.equal(serviceOptions.find((option) => option.slug === "not-sure")?.label, "Not sure yet");
  assert.equal(seo.title, "GWHYYY | Independent Product & AI Execution Partner");
  assert.ok(seo.title.length <= 65, `home title too long: ${seo.title.length}`);
  assert.match(seo.description, /Flutter apps, SDK integrations, AI workflows/);
  assert.ok(seo.description.length <= 160, `home description too long: ${seo.description.length}`);
  assert.match(personal.bio, /Casablanca/);
  assert.match(personal.bio, /Flutter/);
  assert.match(personal.bio, /AI/);
  assert.equal(copy.hero.eyebrow, "Casablanca, Morocco · Working remotely worldwide");
  assert.match(copy.services.heading, /AI solutions/i);
  assert.equal(copy.brand.signature, personal.title);
  assert.equal(copy.structured.serviceName, "GWHYYY | Mobile Development, AI Solutions & Freedom Tech");
  assert.equal(defaultSiteContent.schemaVersion, 7);
  for (const stale of STALE.exec(JSON.stringify(defaultSiteContent)) ?? []) assert.fail(`stale copy: ${stale}`);
});

test("services, process, troubleshooting prompts, and FAQ stay within two pillars", () => {
  const { capabilities, process, problems, faq } = defaultSiteContent;
  assert.equal(process.length, 4);
  assert.deepEqual(problems.map((problem) => problem.length > 10), [true, true, true, true]);
  assert.ok(problems.some((problem) => problem.includes("Flutter")));
  assert.ok(problems.some((problem) => problem.includes("AI")));
  const mobile = capabilities.find((service) => service.slug === "mobile-development")!;
  const ai = capabilities.find((service) => service.slug === "ai-solutions")!;
  assert.ok(mobile.fit.some((line) => /Not a fit/i.test(line)));
  assert.ok(ai.fit.some((line) => /Not a fit/i.test(line)));
  assert.ok(mobile.relatedProjects.includes("gathr"));
  assert.ok(mobile.relatedProjects.includes("flutterguard"));
  assert.ok(ai.relatedProjects.includes("dart-openai"));
  const questions = faq.map((entry) => entry.question);
  assert.ok(questions.some((question) => question.includes("existing Flutter app")));
  assert.ok(questions.some((question) => question.includes("AI Solutions")));
  assert.ok(questions.some((question) => question.includes("after I send an inquiry")));
  for (const entry of faq) assert.ok(entry.answer.length > 20);
});

test("project metadata states role, status, and canonical service tags with real links", () => {
  const allowed = new Set(["mobile-development", "ai-solutions"]);
  const files = new Set(fs.readdirSync(path.join(process.cwd(), "public", "work")));
  for (const project of defaultSiteContent.projects) {
    assert.ok(project.role, `${project.slug} role`);
    assert.ok(project.status, `${project.slug} status`);
    assert.ok(project.services?.length, `${project.slug} services`);
    for (const service of project.services ?? []) assert.ok(allowed.has(service), `${project.slug} ${service}`);
    assert.match(project.link, /^https:\/\//);
    assert.ok(project.references && project.references.length >= 1, `${project.slug} references`);
    for (const reference of project.references) assert.match(reference.href, /^https:\/\//);
    for (const media of project.media ?? []) {
      assert.ok(files.has(path.basename(media.src)), `${project.slug} missing ${media.src}`);
      assert.ok(media.alt.length > 10, `${project.slug} alt`);
    }
  }
  const featured = defaultSiteContent.projects.filter((project) => project.featured);
  assert.ok(featured.length >= 4 && featured.length <= 5, `featured ${featured.length}`);
  const slugs = defaultSiteContent.projects.map((project) => project.slug);
  for (const slug of ["gathr", "sandouk", "flutter-copilot", "nostr-mind", "reqistry", "flutterguard", "dart-openai", "rollee-connect", "dart-nostr"]) {
    assert.ok(slugs.includes(slug), slug);
  }
});

test("Dart OpenAI and Dart Nostr case studies stay evergreen, labelled, and accurately scoped", () => {
  const banned = /stars|downloads|20\d\d|v\d+\.\d+\.\d+|pub points|likes/i;
  const openai = defaultSiteContent.projects.find((project) => project.slug === "dart-openai")!;
  assert.match(openai.category, /Unofficial/);
  assert.match(openai.status ?? "", /unofficial/i);
  assert.equal(openai.role, "Independent creator and maintainer");
  assert.equal(openai.signal, "Typed Dart & Flutter SDK for OpenAI-compatible APIs");
  assert.equal(openai.period, undefined);
  assert.ok(!banned.test(JSON.stringify(openai)), "dart-openai still carries dated proof");
  assert.match(JSON.stringify(openai), /not endorsed by OpenAI/i);
  assert.ok(openai.references && openai.references.length >= 3);
  for (const reference of openai.references) {
    assert.match(reference.href, /^https:\/\//);
    assert.ok(reference.label.length > 0 && reference.description.length > 0);
  }

  const nostr = defaultSiteContent.projects.find((project) => project.slug === "dart-nostr")!;
  assert.equal(nostr.link, "https://github.com/anasfik/nostr");
  assert.equal(nostr.featured, false);
  assert.notEqual(nostr.role, "Creator and maintainer");
  assert.equal(nostr.status, "Published SDK");
  assert.ok(nostr.references?.some((reference) => reference.href === "https://pub.dev/packages/dart_nostr"));
  assert.doesNotMatch(JSON.stringify(nostr), /source archive|another publisher|does not claim.*package/i);
  assert.ok(!banned.test(JSON.stringify(nostr)), "dart-nostr still carries dated proof");
  assert.ok(!JSON.stringify(nostr).includes("pub.dev/packages/nostr"));
  assert.ok(nostr.references && nostr.references.length >= 2);
});

test("contributions and prototypes are labelled next to products and SDKs", () => {
  const bySlug = new Map(defaultSiteContent.projects.map((project) => [project.slug, project]));
  assert.match(bySlug.get("gathr")!.role ?? "", /team role/i);
  assert.match(bySlug.get("gathr")!.status ?? "", /team/i);
  assert.match(bySlug.get("rollee-connect")!.status ?? "", /team work/i);
  assert.match(bySlug.get("flutter-copilot")!.status ?? "", /prototype/i);
  assert.match(bySlug.get("nostr-mind")!.status ?? "", /prototype/i);
  assert.doesNotMatch(JSON.stringify(bySlug.get("nostr-mind")), /open.source/i);
  assert.match(JSON.stringify(bySlug.get("nostr-mind")), /license.*not|no.*license/i);
  assert.match(bySlug.get("sandouk")!.status ?? "", /Google Play/i);
  assert.match(bySlug.get("flutter-copilot")!.media?.[0]?.src ?? "", /flutter-copilot-diagram/);
  assert.match(bySlug.get("sandouk")!.media?.[0]?.src ?? "", /sandouk-flow/);
});
