/* eslint-disable @typescript-eslint/no-unused-expressions */
async (page) => {
  const base = "http://127.0.0.1:4318"; // Mutating requests are always intercepted, and QA stays local.
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/track", route => route.fulfill({ status: 204 }));
  const payloads = [];
  await page.route("**/api/contact", route => {
    payloads.push(route.request().postDataJSON());
    return route.fulfill({ status: 503, contentType: "application/json", body: '{"ok":false}' });
  });
  await page.goto(`${base}/contact?service=ai-solutions`);
  await page.locator("#name").fill("Synthetic disclosure QA");
  await page.locator("#email").fill("synthetic@example.test");
  await page.locator("#stage").selectOption({ index: 1 });
  await page.locator("#description").fill("Synthetic brief for checking optional disclosure and safe retries.");
  const ai = page.locator("details").filter({ has: page.locator("#aiWorkflow") });
  assert(await ai.count() === 1, "AI technical questions need a native disclosure");
  assert(await ai.getAttribute("open") === null, "AI technical questions must start collapsed");
  assert(await page.locator("#aiWorkflow").isHidden(), "Optional AI fields must not interrupt the required brief");
  assert(await ai.evaluate(element => !!(document.querySelector("#description").compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING)), "Required brief must precede optional details");
  await ai.locator("summary").focus();
  await page.keyboard.press("Enter");
  assert(await page.locator("#aiWorkflow").isVisible(), "Enter must expand AI questions");
  await page.locator("#aiWorkflow").fill("Draft a response for a person to approve.");
  await page.locator("#aiHumanApproval").fill("A person approves every external send.");
  await ai.locator("summary").focus();
  await page.keyboard.press("Space");
  assert(await ai.getAttribute("open") === null, "Space must collapse AI questions");
  await page.locator('input[value="mobile-development"]').check();
  const mobile = page.locator("details").filter({ has: page.locator("#mobilePlatform") });
  assert(await mobile.getAttribute("open") === null, "Mobile details must start collapsed");
  await mobile.locator("summary").click();
  await page.locator("#mobilePlatform").fill("iOS and Android");
  await page.locator('input[value="ai-solutions"]').check();
  await ai.locator("summary").click();
  assert(await page.locator("#aiWorkflow").inputValue() === "Draft a response for a person to approve.", "Service switching lost AI details");
  await ai.locator("summary").click();
  await page.locator('button[type="submit"]').click();
  await page.locator('p[role="alert"]').waitFor();
  assert(payloads.length === 1, "Expected intercepted inquiry");
  assert(payloads[0].serviceDetails.workflow === "Draft a response for a person to approve.", "Collapsed input missing from payload");
  assert(!("platform" in payloads[0].serviceDetails), "Inactive service details entered the payload");
  assert(await page.locator("#description").inputValue() === payloads[0].description, "Error lost brief");
  await page.locator('input[value="mobile-development"]').check();
  await mobile.locator("summary").click();
  assert(await page.locator("#mobilePlatform").inputValue() === "iOS and Android", "Service switching lost mobile details");
  await page.locator('input[value="not-sure"]').check();
  assert(await page.locator("#aiWorkflow, #mobilePlatform").count() === 0, "Not-sure must not add technical questions");
  await page.locator('button[type="submit"]').click();
  await page.locator('p[role="alert"]').waitFor();
  assert(payloads[1].submissionId === payloads[0].submissionId, "Retry changed submission ID");
  assert(Object.keys(payloads[1].serviceDetails).length === 0, "Not-sure detail payload must be empty");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Contact overflow at ${width}`);
  }
  return { disclosure: "keyboard/collapse/service-switch", retained: true, retryId: "stable", currentServiceOnly: true };
};
