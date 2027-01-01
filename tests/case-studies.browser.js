// Run with the Playwright MCP browser_run_code_unsafe filename option.
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
async (page) => {
  const base = "http://127.0.0.1:4318";
  const artifacts = "/tmp/opencode/gwhyyy-case-studies";
  const assert = (value, message) => { if (!value) throw new Error(message); };
  const results = [];
  for (const width of [1440, 390]) {
    const context = await page.context().browser().newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
      recordVideo: { dir: artifacts, size: { width, height: 900 } },
    });
    const tab = await context.newPage();
    const video = tab.video();
    const errors = [];
    tab.on("pageerror", error => errors.push(error.message));
    try {
      for (const theme of ["light", "dark"]) {
        await tab.emulateMedia({ colorScheme: theme });
        for (const slug of ["reqistry", "flutterguard"]) {
          const response = await tab.goto(`${base}/work/${slug}`);
          assert(response.status() === 200, `${slug} failed`);
          const main = tab.locator("main");
          const prose = await main.innerText();
          assert(!/\b(?:v\d+\.\d+|stars?|downloads?|last month|at the time)\b/i.test(prose), `${slug}: dated adoption claim`);
          assert(await main.locator("dt").filter({ hasText: /^Role$/ }).count() === 1, `${slug}: role missing`);
          const references = tab.locator('section[aria-labelledby="references-title"]');
          const links = references.locator("a");
          assert(await links.count() > 0, `${slug}: missing references`);
          for (const link of await links.all()) {
            assert((await link.getAttribute("href")).startsWith("https://"), "Non-HTTPS reference");
            assert(await link.getAttribute("target") === "_blank", "Reference does not open separately");
            assert((await link.getAttribute("rel")).includes("noopener"), "Reference lacks opener protection");
          }
          await links.first().focus();
          assert(await links.first().evaluate(el => getComputedStyle(el).outlineStyle !== "none"), "Reference focus invisible");
          assert(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Page overflow");
          if (slug === "flutterguard") {
            for (const term of ["CLI", "shared engine", "SARIF", "confirmed", "does not verify"]) assert(prose.includes(term), `Missing ${term}`);
          }
          for (let y = 0; y < await tab.evaluate(() => document.body.scrollHeight); y += 800) {
            await tab.evaluate(y => window.scrollTo(0, y), y);
          }
          await tab.screenshot({ path: `${artifacts}/${slug}-${width}-${theme}.png`, fullPage: true });
           results.push({ slug, width, theme, references: await links.count() });
        }
      }
      assert(errors.length === 0, errors.join("\n"));
    } finally {
      await context.close();
      await video.saveAs(`${artifacts}/case-studies-${width}.webm`);
    }
  }
  return { pass: true, pages: results };
}
