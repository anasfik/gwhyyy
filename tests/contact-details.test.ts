import assert from "node:assert/strict";
import { test } from "node:test";
import { formatServiceDetails, normalizeServiceDetails, parseStoredServiceDetails } from "../lib/contact-details";

test("mobile service details accept only mobile fields and trim optional values", () => {
  const result = normalizeServiceDetails("mobile-development", {
    platform: " iOS and Android ",
    appStage: "Live app",
    codebase: "Existing Flutter repo",
    storeStatus: "",
    workflow: "",
  });
  assert.ok(result.ok);
  if (result.ok) {
    assert.deepEqual(result.details, {
      platform: "iOS and Android",
      appStage: "Live app",
      codebase: "Existing Flutter repo",
    });
  }
  const stray = normalizeServiceDetails("mobile-development", { workflow: "Should be rejected" });
  assert.equal(stray.ok, false);
});

test("AI service details accept only AI fields and enforce length limits", () => {
  const result = normalizeServiceDetails("ai-solutions", {
    workflow: "Classify support tickets",
    inputsOutputs: "Ticket text -> category and confidence",
    humanApproval: "Refunds need an agent",
    platform: "",
  });
  assert.ok(result.ok);
  if (result.ok) assert.equal(Object.keys(result.details).length, 3);
  const tooLong = normalizeServiceDetails("ai-solutions", { workflow: "x".repeat(501) });
  assert.equal(tooLong.ok, false);
  const notSure = normalizeServiceDetails("not-sure", { workflow: "Should be rejected" });
  assert.equal(notSure.ok, false);
});

test("stored details render defensively and omit unknown or malformed values", () => {
  assert.deepEqual(parseStoredServiceDetails("not json"), {});
  assert.deepEqual(parseStoredServiceDetails("[]"), {});
  const stored = JSON.stringify({ platform: "Android", appStage: "MVP", unknown: "drop", workflow: 123 });
  assert.deepEqual(parseStoredServiceDetails(stored), { platform: "Android", appStage: "MVP" });
  assert.deepEqual(formatServiceDetails(stored), ["Mobile platform: Android", "App stage: MVP"]);
});
