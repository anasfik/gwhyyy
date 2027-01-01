import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = process.cwd();
const required = [
  "docs/business/README.md",
  "docs/business/IDENTITY.md",
  "docs/business/ROADMAP.md",
  "public/documents/mohamed-anas-fikhi-mobile-sdk.pdf",
  "public/documents/mohamed-anas-fikhi-ai-automation.pdf",
  "public/documents/gwhyyy-capabilities.pdf",
  "public/brand/gwhyyy-mark.svg",
  "public/brand/gwhyyy-wordmark-on-light.svg",
  "public/brand/gwhyyy-wordmark-on-dark.svg",
  "public/brand/gwhyyy-mark-16.png",
  "public/brand/gwhyyy-mark-32.png",
  "public/brand/gwhyyy-mark-64.png",
  "public/brand/gwhyyy-mark-180.png",
  "public/brand/gwhyyy-mark-512.png",
  "public/brand/social-avatar.png",
  "public/brand/og-template.png",
];

test("rebrand docs and identity exports are present", () => {
  for (const file of required) {
    const target = path.join(root, file);
    assert.ok(fs.existsSync(target), `missing ${file}`);
    assert.ok(fs.statSync(target).size > 100, `empty ${file}`);
  }
});

test("identity, CV, and README keep the independent practice positioning", () => {
  const identity = fs.readFileSync(path.join(root, "docs/business/IDENTITY.md"), "utf8");
  assert.match(identity, /Independent Product & AI Execution Partner/);
  const cv = fs.readFileSync(path.join(root, "CV.md"), "utf8");
  assert.match(cv, /Independent Product & AI Execution Partner/);
  assert.match(cv, /not (?:affiliated with or )?endorsed by OpenAI/i);
  assert.match(cv, /dart_nostr/);
  assert.match(cv, /https:\/\/pub\.dev\/packages\/replicate\/versions\/2\.0\.0/);
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /two service pillars.*Mobile Development.*AI Solutions.*Freedom Tech/i);
  assert.match(readme, /not an agency/i);
  assert.match(readme, /schemaVersion: 7/);
  assert.match(readme, /legacy/i);
});

test("public CV distinguishes unofficial, team, prototype, and licensing claims", () => {
  const cv = fs.readFileSync(path.join(root, "CV.md"), "utf8");
  for (const label of ["Unofficial", "team role", "Prototype", "license", "dart_nostr", "No production adoption is claimed"]) {
    assert.ok(cv.toLowerCase().includes(label.toLowerCase()), `missing ${label}`);
  }
});
