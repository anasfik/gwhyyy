// Run sequentially with Playwright MCP browser_run_code_unsafe against the isolated QA server.
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
async (page) => {
  const base = "http://127.0.0.1:4318";
  const failures = [];
  const check = (value, message) => { if (!value) failures.push(message); };
  const context = await page.context().browser().newContext({ viewport: { width: 390, height: 844 } });
  const p = await context.newPage();
  let release;
  try {
    await p.goto(`${base}/`);
    check(await p.locator(".showcase-slide img").first().getAttribute("fetchpriority") === "high", "Hero image lacks high fetch priority");
    for (const path of ["/privacy/sandouk", "/privacy/flutterguard", "/privacy/flutterguard/security"]) {
      await p.emulateMedia({ colorScheme: "light" });
      await p.goto(`${base}${path}`);
      const light = await p.locator("body").evaluate(e => getComputedStyle(e).color);
      await p.emulateMedia({ colorScheme: "dark" });
      await p.waitForTimeout(100);
      check(await p.locator("body").evaluate(e => getComputedStyle(e).color) !== light, `${path} ignores system dark mode`);
    }
    await p.goto(`${base}/contact?service=ai-engineering&from=reqistry`);
    check((await p.title()).startsWith("Reach out"), "Contact title still uses old CTA");
    await p.locator("#name").fill("QA isolated form");
    await p.locator("#email").fill("qa@example.invalid");
    await p.locator("#stage").selectOption({ index: 1 });
    const description = "A QA-only test of safe submission failure and retry behavior.";
    await p.locator("#description").fill(description);
    const ids = [];
    await p.route("**/api/contact", async route => {
      ids.push(route.request().postDataJSON().submissionId);
      await route.fulfill({ status: 503, contentType: "application/json", body: '{"error":"QA outage"}' });
    });
    await p.getByRole("button", { name: "Send inquiry", exact: true }).click();
    await p.locator("p[role=alert]").waitFor();
    check(await p.locator("p[role=alert]").evaluate(e => document.activeElement === e), "Submission error is not focused");
    check(await p.locator("#description").inputValue() === description, "Failure erased the inquiry");
    await p.unroute("**/api/contact");
    const gate = new Promise(resolve => { release = resolve; });
    await p.route("**/api/contact", async route => {
      ids.push(route.request().postDataJSON().submissionId);
      await gate;
      // Closing a timed-out request may already have disposed its intercepted route.
      await route.abort().catch(() => {});
    });
    await p.getByRole("button", { name: "Send inquiry", exact: true }).click();
    try {
      await p.locator("p[role=alert]").waitFor({ timeout: 22000 });
      check(await p.getByRole("button", { name: "Send inquiry", exact: true }).isEnabled(), "Timeout blocks retry");
    } catch {
      failures.push("Stalled submission did not recover within 22 seconds");
    }
    release();
    await p.unroute("**/api/contact");
    check(ids.length === 2 && ids[0] === ids[1], "Retry changed the deduplication ID");
    if (!failures.length) {
      await p.route("**/api/contact", route => route.fulfill({ status: 201, contentType: "application/json", body: '{"ok":true,"id":1}' }));
      await p.getByRole("button", { name: "Send inquiry", exact: true }).click();
      const success = p.locator('div[role="status"]');
      await success.waitFor();
      check(await success.evaluate(e => document.activeElement === e), "Success confirmation is not focused");
    }
  } finally {
    release?.();
    await context.close();
  }
  if (failures.length) throw new Error(failures.join("\n"));
  return { pass: true, timeout: true, retry: true, focus: true, policies: 3, heroPriority: true };
}
