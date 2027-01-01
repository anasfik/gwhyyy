// Isolated QA only: start port 4318 with ADMIN_PASSWORD=isolated-qa-only-password.
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
async (page) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("http://127.0.0.1:4318/login?callbackUrl=/dashboard/analytics");
  await page.locator("#admin-password").fill("isolated-qa-only-password");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL("**/dashboard/analytics");
  await page.getByRole("heading", { name: "Inquiries by service area" }).waitFor();
  const table = page.getByRole("table", { name: "Accepted and qualified inquiries by service area" });
  if (await table.locator("tbody tr").count() !== 3) throw new Error("Missing canonical pillar rows");
  for (const days of [7, 90]) {
    const response = page.waitForResponse(response => response.url().endsWith(`/api/analytics?days=${days}`));
    await page.getByLabel("Reporting window").selectOption(String(days));
    const data = await (await response).json();
    if (data.windowDays !== days || data.serviceInquiries.length !== 3) throw new Error("Wrong pillar reporting window");
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await table.scrollIntoViewIfNeeded();
    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) throw new Error(`Analytics overflows at ${width}`);
    await page.screenshot({ path: `/tmp/opencode/gwhyyy-analytics-${width}.png` });
  }
  if (errors.length) throw new Error(errors.join("\n"));
  return { pass: true, authenticated: true, pillarRows: 3, windows: [7, 90], widths: [390, 1440], errors };
}
