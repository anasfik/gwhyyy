/* eslint-disable @typescript-eslint/no-unused-expressions */
// Run with the existing async(page) browser harness; QA_BASE_URL defaults to isolated port 4318.
async (page) => {
  const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:4318";
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  await page.route("**/api/track", route => route.fulfill({ status: 204 }));
  await page.route("**/api/contact", route => route.abort());
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const cases = [
    { slug: "mobile-development", title: "Freelance Flutter Developer for iOS & Android", h1: "Flutter app development for iOS and Android.", question: "Can you improve an existing Flutter app?" },
    { slug: "ai-solutions", title: "AI Integration & MCP Development Services", h1: "AI integration for real product workflows.", question: "Can you add AI to our existing product?" },
  ];
  const results = [];
  for (const service of cases) {
    const response = await page.goto(`${base}/services/${service.slug}`);
    assert(response.status() === 200, `${service.slug}: HTTP status`);
    const html = await response.text();
    assert(html.includes(service.question), `${service.slug}: buying answers missing from server HTML`);
    assert((await page.title()).startsWith(service.title), `${service.slug}: commercial title`);
    assert(await page.locator("h1").count() === 1 && await page.locator("h1").innerText() === service.h1, `${service.slug}: H1`);
    assert(await page.locator('link[rel="canonical"]').getAttribute("href") === `https://gwhyyy.com/services/${service.slug}`, `${service.slug}: canonical`);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    assert(description.length >= 100 && description.length <= 165, `${service.slug}: useful concise description`);
    assert(await page.locator('meta[property="og:description"]').getAttribute("content") === description, `${service.slug}: social description`);
    const questions = page.locator('section[aria-labelledby="buying-questions-title"] details');
    assert(await questions.count() === 4, `${service.slug}: four buying questions`);
    await questions.first().locator("summary").focus();
    await page.keyboard.press("Enter");
    assert(await questions.first().getAttribute("open") !== null, `${service.slug}: keyboard disclosure`);
    assert(await page.locator(`main a[href="/contact?service=${service.slug}"]`).count() >= 2, `${service.slug}: selected inquiry path`);
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    assert(schemas.some(value => JSON.parse(value)["@graph"]?.some(node => node["@type"] === "Service")), `${service.slug}: Service schema`);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${service.slug}: overflow at ${width}`);
      if (width === 390 || width === 1440) {
        await page.screenshot({ path: `/tmp/opencode/gwhyyy-seo-${service.slug}-${width}.png`, fullPage: true });
      }
    }
    results.push({ service: service.slug, description, questions: 4, widths: [320, 390, 768, 1440] });
  }
  const missing = await page.goto(`${base}/services/not-a-service`);
  assert(missing.status() === 404, "Unknown service must remain 404");
  assert((await page.locator('meta[name="robots"]').evaluateAll(nodes => nodes.map(node => node.content))).some(value => value.includes("noindex")), "404 must remain noindex");
  assert(errors.length === 0, `Page errors: ${errors.join("; ")}`);
  return { results, errors };
};
