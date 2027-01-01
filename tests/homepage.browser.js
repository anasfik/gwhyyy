// Evaluate with an existing Playwright page against the isolated QA server.
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
async (page) => {
  const assert = (value, message) => { if (!value) throw new Error(message); };
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("http://127.0.0.1:4318");
  assert(await page.locator("h1").innerText() === "Mobile Developer & AI Solutions Engineer", "Canonical hero missing");
  const carousel = page.getByRole("region", { name: "Project showcase", exact: true });
  await page.waitForFunction(() => document.querySelector('[aria-label="Project showcase"] button[aria-label="Play showcase"]:not([disabled])'));
  assert(await carousel.getByRole("button", { name: "Play showcase", exact: true }).count() === 1, "Showcase autoplayed without consent");
  const initial = await carousel.getAttribute("data-active-project");
  await carousel.getByRole("button", { name: "Next project", exact: true }).focus();
  await page.keyboard.press("Enter");
  assert(await carousel.getAttribute("data-active-project") !== initial, "Keyboard next failed");
  await carousel.getByRole("button", { name: "Previous project", exact: true }).click();
  assert(await carousel.getAttribute("data-active-project") === initial, "Previous failed");
  const belt = page.getByRole("region", { name: "Projects and teams", exact: true });
  const hrefs = await belt.locator("a").evaluateAll(links => links.map(link => link.getAttribute("href")));
  assert(hrefs.length === new Set(hrefs).size, "Duplicated project index");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}`);
    await page.screenshot({ path: `/tmp/opencode/gwhyyy-home-${width}.png`, fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const menuButton = page.getByRole("button", { name: "Open navigation", exact: true });
  await menuButton.click();
  await page.keyboard.press("Escape");
  assert(await page.locator("#mobile-navigation").count() === 0, "Escape did not close navigation");
  assert(await menuButton.evaluate(element => element === document.activeElement), "Menu focus not restored");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  assert(await page.getByRole("button", { name: /Play showcase/ }).isDisabled(), "Reduced motion allows rotation");
  assert(errors.length === 0, `Browser errors: ${errors.join("; ")}`);
  return { pass: true, widths: [320, 390, 768, 1440], browserErrors: errors };
}
