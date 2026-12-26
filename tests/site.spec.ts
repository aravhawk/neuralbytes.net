import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const headline = "Building AI-integrated experiences and experiments";

test.beforeEach(async ({ page }) => {
  // This script is served by Vercel only on deployed sites.
  await page.route("**/_vercel/insights/script.js*", route => route.fulfill({ body: "" }));
});

for (const path of ["/", "/old"]) {
  test(`${path} prints the heading without background graphics`, async ({ page }) => {
    await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).not.toHaveCSS("-webkit-text-fill-color", "rgba(0, 0, 0, 0)");
  });

  test(`${path} has readable text and accessible landmarks`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // Measure final colors after any finite entrance animations.
    await page.evaluate(() => Promise.all(document.getAnimations()
      .filter(animation => animation.effect?.getTiming().iterations !== Infinity)
      .map(animation => animation.finished)));
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => ({
      id, failures: nodes.map(node => node.failureSummary),
    }))).toEqual([]);
  });

  test(`${path} fits a 320px viewport`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // WebKit reserves space for a scrollbar on desktop.
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });

  test(`${path} has consistent metadata and working social images`, async ({ page, request }) => {
    const canonical = "https://neuralbytes.net" + (path === "/" ? "" : path);
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
    for (const type of ["opengraph", "twitter"]) {
      const selector = type === "opengraph" ? 'property="og:image"' : 'name="twitter:image"';
      const src = new URL((await page.locator(`meta[${selector}]`).getAttribute("content"))!);
      expect(src.origin + src.pathname).toBe(`${canonical}/${type}-image`);
      const response = await request.get(src.pathname + src.search);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/png");
    }
  });
}

test("a direct link to the archive heading clears the sticky header", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/old#main_page_header");
  await expect(page.locator("h1:target")).toBeInViewport();
  const gap = await page.evaluate(() =>
    document.querySelector("h1")!.getBoundingClientRect().top -
    document.querySelector("header")!.getBoundingClientRect().bottom);
  expect(gap).toBeGreaterThanOrEqual(0);
});

test("the archive fits a narrow screen with enlarged text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/old");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished)));
  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the archive still displays its heading", async ({ page }) => {
    await page.goto("/old");
    expect(await page.locator("h1").innerText()).toContain(headline);
  });
});

test("reduced motion shows the complete heading without scrolling or entrance animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/old");
  expect(await page.locator("h1").innerText()).toContain(headline);
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("changing motion preference stops typing and blinking", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/old");
  const title = page.locator("h1");
  await expect(title).toHaveText(/^Build.*▌$/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(title).toHaveText(headline, { timeout: 1000 });
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("keyboard navigation reaches the archive and skips retired forms", async ({ page, browserName }) => {
  const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.keyboard.press(tab);
  await expect(page.getByRole("link", { name: /Join the blog/ })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(page.locator('a[href="/old"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/old");
  await expect(page.locator("form")).toHaveCount(2);
  await expect(page.locator("form :enabled")).toHaveCount(0);
  await page.getByRole("link", { name: "AlphaPredict" }).focus();
  await page.keyboard.press(tab);
  await expect(page.getByRole("link", { name: "LinkedIn" })).toBeFocused();
  await page.getByRole("link", { name: /Back/ }).press("Enter");
  await expect(page).toHaveURL("/");
  expect(errors).toEqual([]);
});

test("the cursor stops when typing finishes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/old");
  const title = page.locator("h1");
  await expect(title).toHaveText(/^Build.*▌$/);
  await expect(title).toHaveText(headline, { timeout: 7000 });
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("documents and metadata responses declare their types and disable MIME sniffing", async ({ request }) => {
  for (const [path, type] of [
    ["/", "text/html"],
    ["/old", "text/html"],
    ["/robots.txt", "text/plain"],
    ["/sitemap.xml", "application/xml"],
    ["/manifest.webmanifest", "application/manifest+json"],
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type);
    expect.soft(response.headers()["x-content-type-options"], path).toBe("nosniff");
  }
});

test("typing does not move the archive content on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/old");
  const title = page.locator("h1");
  await expect(title).toHaveText(/^Build.*▌$/);
  // The section itself translates during entry. Measure within it.
  const top = () => page.locator("section").first().evaluate(section =>
    Math.round(section.querySelector("p")!.getBoundingClientRect().top - section.getBoundingClientRect().top));
  const initial = await top();
  await expect(title).toHaveText(headline, { timeout: 7000 });
  expect(await top()).toBe(initial);
});

test("the last cursor frame does not add a line to the archive heading", async ({ page }) => {
  // At this width “experiments” fits, but “experiment▌” can wrap.
  await page.setViewportSize({ width: 340, height: 640 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto("/old");
  const title = page.locator("h1");
  await expect(title).toHaveText("▌");
  const tickMs = 80;
  await page.clock.runFor((headline.length - 1) * tickMs);
  await expect(title).toHaveText(headline.slice(0, -1) + "▌");
  const height = await title.evaluate(el => el.clientHeight);
  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  await page.clock.runFor(tickMs);
  await expect(title).toHaveText(headline);
  expect(await title.evaluate(el => el.clientHeight)).toBe(height);
});
