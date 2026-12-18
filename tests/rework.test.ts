import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultSiteContent } from "../config/site";
import { refreshPublicCopy } from "../lib/public-copy";

const NEW_SUBLINE =
  "SaaS products, mobile apps, API integrations, SDKs and AI features, built and shipped end to end by one accountable engineer.";
const OLD_SUBLINE_V1 =
  "I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software.";
const OLD_SUBLINE_V2 = "Quality work, built efficiently and shipped fast.";
const NEW_SERVICES_HEADING = "One engineer, from first build to handover.";
const OLD_HEADLINE = "I build software. From complex integrations to complete products.";
const NEW_SEO_TITLE = "Mohamed Anas Fikhi — Software Engineer for Products, APIs & AI";
const OLD_SEO_TITLE = "Mohamed Anas Fikhi — Software Engineer & Product Builder";
const NEW_SEO_DESCRIPTION =
  "Independent engineer who builds and ships SaaS products, mobile apps, API integrations, SDKs and AI features, working directly with founders and product teams, remotely worldwide.";
const OLD_SEO_DESCRIPTION =
  "Independent software engineer and product builder helping startups and businesses ship SaaS, mobile apps, integrations, AI features, and production software.";
const NEW_SUMMARY =
  "I build and ship SaaS products, mobile apps, integrations, SDKs and AI features for startups and product teams.";
const NEW_BIO =
  "I am an independent software engineer and product builder based in Casablanca, working remotely worldwide. I build and ship SaaS products, mobile apps, integrations, SDKs and AI features for startups and product teams. My specializations are Flutter and Dart, backend systems and APIs, and developer tooling.";
const OLD_BIO =
  "I am an independent software engineer and product builder based in Casablanca. I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software. My work spans product engineering, integrations, AI features, and existing products, with Flutter, Dart, backend systems, APIs, and developer tooling as specializations.";
const NEW_WORK_BODY =
  "Live products, published SDKs, and team work. Each case study states what was built, who owned it, and where you can verify it.";
const OLD_WORK_BODY =
  "Products, SDKs, and protocol libraries. Each case study states what was built, what I owned, and what can be verified.";
const NEW_ASIDE_STEP =
  "I reply by email with questions or a suggested call. If I am not the right fit, I will say so and point you somewhere useful.";
const OLD_ASIDE_STEP = "I reply by email with questions or a suggested call.";
const OLD_QUOTE_ANSWER =
  "Every project is scoped individually. After reviewing your requirements, I will discuss the approach, deliverables, and proposal with you.";
const NEW_QUOTE_ANSWER =
  "Every project is quoted individually. After a short review I send a written scope with deliverables, milestones, and a fixed price. You approve it before work starts. The price is fixed, with no hourly billing.";

test("defaults carry the reworked positioning", () => {
  const { seo, personal, copy } = defaultSiteContent;
  assert.equal(copy.hero.title, "AI-supercharged engineer who actually ships.");
  assert.equal(copy.hero.subline, NEW_SUBLINE);
  assert.equal(copy.services.heading, NEW_SERVICES_HEADING);
  assert.match(copy.services.body, /No account managers/);
  assert.equal(seo.title, NEW_SEO_TITLE);
  assert.equal(seo.description, NEW_SEO_DESCRIPTION);
  assert.equal(personal.headline, "AI-supercharged engineer who actually ships.");
  assert.equal(personal.summary, NEW_SUMMARY);
  assert.equal(personal.bio, NEW_BIO);
  assert.equal(copy.workPage.body, NEW_WORK_BODY);
  assert.equal(copy.servicesPage.heading, "Engineering services");
  assert.equal(copy.contactPage.asideSteps[1], NEW_ASIDE_STEP);

  assert.deepEqual(
    defaultSiteContent.process.map((step) => step.title),
    ["Talk it through", "Get a written scope", "Watch it take shape", "Receive a running system"],
  );
  assert.equal(defaultSiteContent.problems.length, 6);
  assert.equal(defaultSiteContent.problems[0], "We have users waiting on features that keep slipping.");
  assert.ok(defaultSiteContent.problems.some((problem) => problem.includes("AI in the product")));

  const questions = defaultSiteContent.faq.map((entry) => entry.question);
  assert.ok(questions.includes("How quickly can you start?"));
  assert.ok(questions.includes("What do you need from me to get started?"));
  assert.ok(questions.includes("Who will I actually work with?"));
  assert.equal(
    defaultSiteContent.faq.find((entry) => entry.question === "How do you quote projects?")?.answer,
    NEW_QUOTE_ANSWER,
  );
});

test("dart-openai and dart-nostr case studies are evergreen with references", () => {
  const banned = /stars|downloads|20\d\d|v\d+\.\d+\.\d+|pub points|likes/i;
  const expected: Record<string, { signal: string; firstResult: string }> = {
    "dart-openai": {
      signal: "Typed Dart & Flutter SDK for OpenAI-compatible APIs",
      firstResult: "Typed clients for Responses, Chat, Realtime, Videos, Batch and fine-tuning",
    },
    "dart-nostr": {
      signal: "Nostr protocol library for Dart & Flutter",
      firstResult: "Relay connections, signing and typed subscription streams",
    },
  };
  for (const [slug, want] of Object.entries(expected)) {
    const project = defaultSiteContent.projects.find((item) => item.slug === slug);
    assert.ok(project, slug);
    assert.equal(project.signal, want.signal);
    assert.equal(project.period, undefined);
    assert.equal(project.results[0], want.firstResult);
    assert.ok(!banned.test(JSON.stringify(project)), `${slug} still carries dated proof`);
    assert.ok(project.references && project.references.length >= 3, `${slug} references`);
    for (const reference of project.references ?? []) {
      assert.match(reference.href, /^https:\/\//);
      assert.ok(reference.label.length > 0);
      assert.ok(reference.description.length > 0);
    }
  }
});

test("legacy stored copy refreshes to the rework across both string generations", () => {
  for (const oldSubline of [OLD_SUBLINE_V1, OLD_SUBLINE_V2]) {
    const stored = structuredClone(defaultSiteContent);
    stored.copy.hero.subline = oldSubline;
    stored.copy.services.heading = "Ready to work with you.";
    stored.copy.services.body = "";
    stored.seo.title = OLD_SEO_TITLE;
    stored.seo.description = OLD_SEO_DESCRIPTION;
    stored.personal.headline = OLD_HEADLINE;
    stored.personal.summary = OLD_SUBLINE_V1;
    stored.personal.bio = OLD_BIO;
    stored.copy.workPage.body = OLD_WORK_BODY;
    stored.copy.servicesPage.heading = "Services";
    stored.copy.contactPage.asideSteps[1] = OLD_ASIDE_STEP;
    stored.process = stored.process.map((step, index) => ({
      ...step,
      title: ["Discuss", "Scope", "Build", "Deliver"][index] ?? step.title,
    }));
    stored.problems = ["I need to connect several APIs to my product.", ...stored.problems.slice(1)];
    stored.faq = stored.faq
      .filter((entry) =>
        ["How quickly can you start?", "What do you need from me to get started?", "Who will I actually work with?"].includes(entry.question) === false,
      )
      .map((entry) => (entry.question === "How do you quote projects?" ? { ...entry, answer: OLD_QUOTE_ANSWER } : entry));
    const before = structuredClone(stored);

    const result = refreshPublicCopy(stored);
    assert.equal(result.copy.hero.subline, NEW_SUBLINE);
    assert.equal(result.copy.services.heading, NEW_SERVICES_HEADING);
    assert.equal(result.copy.services.body, defaultSiteContent.copy.services.body);
    assert.equal(result.seo.title, NEW_SEO_TITLE);
    assert.equal(result.seo.description, NEW_SEO_DESCRIPTION);
    assert.equal(result.personal.headline, "AI-supercharged engineer who actually ships.");
    assert.equal(result.personal.summary, NEW_SUMMARY);
    assert.equal(result.personal.bio, NEW_BIO);
    assert.equal(result.copy.workPage.body, NEW_WORK_BODY);
    assert.equal(result.copy.servicesPage.heading, "Engineering services");
    assert.equal(result.copy.contactPage.asideSteps[1], NEW_ASIDE_STEP);
    assert.deepEqual(result.process, defaultSiteContent.process);
    assert.deepEqual(result.problems, defaultSiteContent.problems);
    assert.equal(result.faq.length, defaultSiteContent.faq.length);
    assert.equal(
      result.faq.find((entry) => entry.question === "How do you quote projects?")?.answer,
      NEW_QUOTE_ANSWER,
    );
    assert.equal(result.schemaVersion, 4);
    assert.deepEqual(stored, before);
    assert.deepEqual(refreshPublicCopy(result), result);
  }
});

test("custom dashboard copy survives the rework refresh", () => {
  const stored = structuredClone(defaultSiteContent);
  stored.copy.hero.subline = "My own introduction";
  stored.copy.services.body = "My own services introduction";
  stored.seo.title = "My own title";
  stored.personal.summary = "My own summary";
  stored.personal.bio = "My own bio.";
  stored.process = stored.process.map((step) => ({ ...step, title: `Custom ${step.title}` }));
  stored.problems = ["A custom problem statement."];
  stored.faq = [{ question: "A custom question?", answer: "A custom answer." }];
  const result = refreshPublicCopy(stored);
  assert.equal(result.copy.hero.subline, "My own introduction");
  assert.equal(result.copy.services.body, "My own services introduction");
  assert.equal(result.seo.title, "My own title");
  assert.equal(result.personal.summary, "My own summary");
  assert.equal(result.personal.bio, "My own bio.");
  assert.deepEqual(result.process, stored.process);
  assert.deepEqual(result.problems, stored.problems);
  assert.deepEqual(result.faq, stored.faq);
});

test("old dart-openai and dart-nostr editions refresh to evergreen defaults", () => {
  const stored = structuredClone(defaultSiteContent);
  const openai = stored.projects.find((item) => item.slug === "dart-openai")!;
  openai.signal = "664 GitHub stars / 18k pub downloads";
  openai.period = "Ongoing";
  openai.order = 99;
  openai.featured = false;
  openai.media = openai.media?.map((media) => ({ ...media, alt: "stale alt" }));
  const nostr = stored.projects.find((item) => item.slug === "dart-nostr")!;
  nostr.signal = "51 GitHub stars / 25+ NIPs";
  nostr.period = "Ongoing";
  const before = structuredClone(stored);

  const result = refreshPublicCopy(stored);
  const updatedOpenai = result.projects.find((item) => item.slug === "dart-openai")!;
  const updatedNostr = result.projects.find((item) => item.slug === "dart-nostr")!;
  assert.equal(updatedOpenai.signal, "Typed Dart & Flutter SDK for OpenAI-compatible APIs");
  assert.equal(updatedOpenai.period, undefined);
  assert.equal(updatedOpenai.order, 99);
  assert.equal(updatedOpenai.featured, false);
  assert.equal(updatedOpenai.media?.[0]?.alt, "pub.dev package page for the dart_openai SDK");
  assert.equal(updatedNostr.signal, "Nostr protocol library for Dart & Flutter");
  assert.equal(result.projects.find((item) => item.slug === "reqistry")?.signal, before.projects.find((item) => item.slug === "reqistry")?.signal);
  assert.deepEqual(stored, before);

  const custom = structuredClone(stored);
  custom.projects.find((item) => item.slug === "dart-openai")!.signal = "My own signal";
  assert.equal(refreshPublicCopy(custom).projects.find((item) => item.slug === "dart-openai")?.signal, "My own signal");
});
