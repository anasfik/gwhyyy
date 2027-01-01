/* eslint-disable @typescript-eslint/no-unused-expressions */
// SEO metadata regression: per-page social tags, lengths, heading order.
// Run via cached Playwright runner against isolated local server (or QA_BASE_URL).
async (page) => {
  const assert = (cond, msg) => { if (!cond) throw new Error(msg); };
  const base = (typeof process !== "undefined" && process.env.QA_BASE_URL) || "http://127.0.0.1:4318";
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.route("**/api/track", (r) => r.fulfill({ status: 204, body: "" }));
  await page.route("**/api/contact", (r) => r.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  const pages = ["/", "/services", "/work", "/about", "/contact", "/resume", "/privacy"];
  const seen = [];
  for (const path of pages) {
    const resp = await page.goto(base + path, { waitUntil: "networkidle" });
    assert(resp.status() === 200, `${path} status ${resp.status()}`);
    const d = await page.evaluate(() => {
      const meta = (s) => document.querySelector(s)?.getAttribute("content") ?? null;
      const heads = [...document.querySelectorAll("h1,h2,h3")].map((e) => +e.tagName[1]);
      return {
        title: document.title,
        desc: meta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
        twTitle: meta('meta[name="twitter:title"]'),
        twDesc: meta('meta[name="twitter:description"]'),
        ogTitle: meta('meta[property="og:title"]'),
        ogDesc: meta('meta[property="og:description"]'),
        heads,
      };
    });
    seen.push({ path, ...d });
    if (path !== "/") assert(d.twTitle && d.twTitle !== "Mohamed Anas Fikhi — Mobile Developer & AI Solutions Engineer" && d.twTitle !== "Mohamed Anas Fikhi — Flutter Mobile Developer & AI Solutions Engineer", `${path} twitter:title is homepage fallback: ${d.twTitle}`);
    assert(d.twDesc === d.desc, `${path} twitter:description differs from meta description`);
    assert(d.ogDesc === d.desc, `${path} og:description differs from meta description`);
    assert(d.title.length <= 65, `${path} title too long (${d.title.length}): ${d.title}`);
    assert(d.desc.length <= 160, `${path} description too long (${d.desc.length}): ${d.desc}`);
    assert(d.heads[0] === 1, `${path} first heading is not h1`);
    for (let i = 1; i < d.heads.length; i++) assert(d.heads[i] <= d.heads[i - 1] + 1, `${path} heading level skipped at ${i}: ${d.heads.join(",")}`);
  }
  // Case-page meta description length (source = project summary).
  await page.goto(base + "/work/flutter-copilot", { waitUntil: "networkidle" });
  const copilotDesc = await page.evaluate(() => document.querySelector('meta[name="description"]')?.getAttribute("content") ?? null);
  assert(copilotDesc && copilotDesc.length <= 160, `copilot description too long (${copilotDesc?.length}): ${copilotDesc}`);
  // Homepage main content must link to /about (internal linking, not nav/footer only).
  await page.goto(base + "/", { waitUntil: "networkidle" });
  const aboutLinks = await page.evaluate(() => document.querySelectorAll('main a[href="/about"]').length);
  assert(aboutLinks >= 1, "homepage main content has no link to /about");
  // Sitemap lastmod for template-changed pages must be at least 2026-12-28.
  const sm = await (await page.request.get(base + "/sitemap.xml")).text();
  const lm = Object.fromEntries([...sm.matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [new URL(m[1]).pathname, m[2]]));
  for (const p of ["/", "/services", "/work", "/about", "/resume", "/contact"]) {
    assert(lm[p] && lm[p] >= "2026-12-28", `sitemap lastmod stale for ${p}: ${lm[p]}`);
  }
  for (const p of ["/services/mobile-development", "/services/ai-solutions"]) {
    assert(lm[p] && lm[p] >= "2026-12-26", `sitemap lastmod stale for ${p}: ${lm[p]}`);
  }
  assert(errors.length === 0, `page errors: ${errors.join("; ")}`);
  return { base, pages: seen, lastmods: lm };
}
