import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFullProfileMarkdown, buildLlmsIndex, buildPublicProfile } from "../lib/public-profile";

test("public profiles link to full text and distinguish hiring PDFs from buyer material", () => {
  const { canonicalUrl, resources } = buildPublicProfile();
  assert.equal(resources.fullProfile, `${canonicalUrl}/llms.md`);
  assert.equal(resources.fullText, `${canonicalUrl}/llms-full.txt`);
  assert.deepEqual(resources.documents.map(({ url }) => url), [
    `${canonicalUrl}/documents/mohamed-anas-fikhi-mobile-sdk.pdf`,
    `${canonicalUrl}/documents/mohamed-anas-fikhi-ai-automation.pdf`,
    `${canonicalUrl}/documents/gwhyyy-capabilities.pdf`,
  ]);
  const index = buildLlmsIndex();
  assert.ok(index.includes(resources.fullText));
  const full = buildFullProfileMarkdown();
  for (const { title, url } of resources.documents) assert.ok(full.includes(`[${title}](${url})`));
});
