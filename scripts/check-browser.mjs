import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
const resourceErrors = [];
page.on("pageerror", (error) => errors.push(error.message));
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:5173/portfolio/";
page.on("response", (response) => {
  if (
    response.status() >= 400 &&
    new URL(response.url()).origin === new URL(base).origin
  ) {
    resourceErrors.push(`${response.status()} ${response.url()}`);
  }
});
await page.goto(base);
const favicon = await page.locator('link[rel="icon"]').getAttribute("href");
assert.ok(
  favicon?.startsWith("/portfolio/"),
  "Favicon uses the Pages base path",
);
assert.equal(
  (await page.request.get(new URL(favicon, base).href)).status(),
  200,
);
const cvLink = page.getByRole("link", { name: "Download my CV", exact: true });
assert.notEqual(await cvLink.getAttribute("download"), null);
const cv = await page.request.get(new URL(await cvLink.getAttribute("href"), base).href);
assert.equal(cv.status(), 200, "CV download resolves successfully");
assert.equal((await cv.body()).subarray(0, 5).toString(), "%PDF-", "CV is a PDF, not a fallback HTML page");
await page.evaluate(() => document.fonts.ready);
assert.equal(await page.locator("h1").count(), 1);
assert.equal(await page.locator(".featured-project").count(), 1);
// Operations case studies first, then the demo tools.
assert.deepEqual(
  await page.locator("#work article").evaluateAll((items) => items.map((item) => item.id)),
  ["project-airtable", "project-recruitment", "project-programmes", "project-make", "project-survey"],
);
const forbidden = /\b(developer|engineer|israel|cyprus)\b/i;
assert.doesNotMatch(await page.locator("body").innerText(), forbidden);
assert.equal(await page.locator('a[href*="business/"]').count(), 0);
assert.equal(await page.locator("#project-make img.more-work-preview").count(), 1);
assert.equal(await page.locator("#roadmap").count(), 0);
// Freelance services are off the home page while the portfolio targets roles.
assert.equal(await page.locator("#services").count(), 0);
// Project Hub was removed (verify-build checks dist/hub/ is gone); nothing links to it.
assert.equal(await page.locator('a[href*="hub/"]').count(), 0);
// Impact figures sit under the hero, and case studies show their result on the card.
assert.equal(await page.locator(".hero-impact dt").count(), 4);
for (const id of ["project-airtable", "project-recruitment", "project-programmes"])
  assert.equal(await page.locator(`#${id} .card-points dt`).count(), 3, `${id}: card points`);
for (const [title, headings] of [
  ["One Airtable system for a whole organisation", ["The problem", "What I built", "How it worked", "Result", "Tools"]],
  ["From a colour-coded spreadsheet to a recruitment pipeline", ["The problem", "What I built", "How a status moved an applicant", "Result"]],
  ["Running residential seminars and alumni programmes", ["The work", "Logistics and people", "Budgets and reporting", "A tight deadline"]],
  ["Duplicate-proof applications: Fillout, Airtable and Make", ["The idea", "How it works", "What I tested", "What I learned", "Tools", "Limits, stated honestly"]],
]) {
  await page.getByRole("button", { name: `Read case study: ${title}`, exact: true }).click();
  const study = page.getByRole("dialog");
  for (const heading of headings)
    assert.equal(await study.getByRole("heading", { name: heading, exact: true }).count(), 1, `${title}: ${heading}`);
  assert.doesNotMatch(await study.innerText(), forbidden, `${title}: wording`);
  for (const image of await study.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    assert.ok(await image.evaluate(async (img) => { await img.decode(); return img.naturalWidth > 0 && img.alt.length > 20; }), `${title}: screenshot loads with alt text`);
  }
  assert.equal(await study.locator("img").count(), title.startsWith("Duplicate-proof") ? 5 : 0, `${title}: screenshot count`);
  for (const link of await study.locator(".case-study-gallery a").all())
    assert.equal((await page.request.get(new URL(await link.getAttribute("href"), base).href)).status(), 200, `${title}: full-size link`);
  await page.setViewportSize({ width: 375, height: 812 });
  assert.equal(await study.evaluate((element) => element.scrollWidth <= element.clientWidth), true, `${title}: mobile overflow`);
  await page.addScriptTag({ content: await readFile(new URL("../node_modules/axe-core/axe.min.js", import.meta.url), "utf8") });
  assert.deepEqual(
    await page.evaluate(async () => (await window.axe.run(document.querySelector("dialog"))).violations.map((v) => v.id)),
    [],
    `${title}: case study accessibility`,
  );
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 1440, height: 1000 });
}
const opener = page.getByRole("button", {
  name: "Read case study: Duplicate-proof applications: Fillout, Airtable and Make",
  exact: true,
});
await opener.click();
assert.equal(await page.getByRole("dialog").isVisible(), true);
assert.equal(
  await page.getByRole("dialog").getAttribute("aria-labelledby"),
  "project-detail-title",
);
await page.keyboard.press("Tab");
assert.equal(
  await page.evaluate(() =>
    document.querySelector("dialog").contains(document.activeElement),
  ),
  true,
);
await page.keyboard.press("Escape");
assert.equal(await page.getByRole("dialog").count(), 0);
assert.equal(
  await opener.evaluate((element) => element === document.activeElement),
  true,
);
for (const [title, route] of [
  ["Survey Insights Studio", "survey/"],
]) {
  await page
    .getByRole("button", { name: `Read case study: ${title}`, exact: true })
    .click();
  const study = page.getByRole("dialog");
  await study.getByRole("link", { name: "Try the demo", exact: true }).focus();
  await page.keyboard.press("Tab");
  assert.equal(
    await study
      .locator("summary")
      .evaluate((element) => element === document.activeElement),
    true,
    "Feature disclosure is reachable by keyboard",
  );
  await page.keyboard.press("Space");
  assert.equal(await study.locator("details").getAttribute("open"), "");
  await page.keyboard.press("Space");
  for (const heading of [
    "The problem",
    "What it does today",
    "Try the workflow",
    "My role & AI assistance",
    "Key decisions & limitations",
    "How it was checked",
  ]) {
    assert.equal(
      await study.getByRole("heading", { name: heading, exact: true }).count(),
      1,
    );
  }
  assert.equal(
    await study
      .getByRole("link", { name: "Try the demo", exact: true })
      .getAttribute("href"),
    route,
  );
  assert.equal(await study.locator("ol li").count(), 4);
  assert.doesNotMatch(await study.innerText(), forbidden, `${title}: wording`);
  await page.setViewportSize({ width: 375, height: 812 });
  assert.equal(
    await study.evaluate(
      (element) => element.scrollWidth <= element.clientWidth,
    ),
    true,
    `${title}: mobile case study overflow`,
  );
  await page.addScriptTag({
    content: await readFile(
      new URL("../node_modules/axe-core/axe.min.js", import.meta.url),
      "utf8",
    ),
  });
  const studyViolations = await page.evaluate(async () =>
    (await window.axe.run(document.querySelector("dialog"))).violations.map(
      (v) => v.id,
    ),
  );
  assert.deepEqual(studyViolations, [], `${title}: case study accessibility`);
  if (route === "survey/")
    await study.screenshot({ path: "test-results/case-study-mobile.png" });
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 1440, height: 1000 });
}
assert.equal(await page.locator('a[href=""], a[href="mailto:"]').count(), 0);
assert.match(
  await page.getByRole("link", { name: "Email me", exact: true }).getAttribute("href"),
  /^mailto:.+@/,
);
assert.equal(await page.locator("form, video").count(), 0);
assert.equal(await page.getByText("Contact details coming soon").count(), 0);
await page.addScriptTag({
  content: await readFile(
    new URL("../node_modules/axe-core/axe.min.js", import.meta.url),
    "utf8",
  ),
});
const violations = await page.evaluate(async () =>
  (await window.axe.run()).violations.map(({ id, impact, nodes }) => ({
    id,
    impact,
    nodes: nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
  })),
);
console.log("Desktop accessibility:", JSON.stringify(violations));
await page.evaluate(() => {
  document.activeElement.blur();
  window.scrollTo({ top: 0, behavior: "instant" });
});
await page.screenshot({ path: "test-results/desktop.png", fullPage: true });
await page
  .locator(".featured-project")
  .first()
  .screenshot({ path: "test-results/homepage-project-card.png" });
for (const width of [320, 375, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
    true,
    `Overflow at ${width}px`,
  );
}
await page.setViewportSize({ width: 375, height: 812 });
await page.goto(base);
const menu = page.getByRole("button", { name: /Menu/ });
await menu.click();
assert.equal(await page.locator("#site-navigation").isVisible(), true);
await page
  .getByRole("navigation", { name: "Main navigation" })
  .getByRole("link", { name: "Work", exact: true })
  .click();
assert.equal(new URL(page.url()).hash, "#work");
assert.equal(await page.locator("#site-navigation").isVisible(), false);
assert.ok(
  (await page.evaluate(() => document.documentElement.scrollHeight)) < 10000,
  "Mobile home page stays trimmed",
);
await menu.click();
await page
  .getByRole("navigation", { name: "Main navigation" })
  .getByRole("link", { name: "About", exact: true })
  .click();
assert.equal(await page.locator("#site-navigation").isVisible(), false);
assert.equal(new URL(page.url()).hash, "#about");
await page
  .getByRole("button", {
    name: "Read case study: Running residential seminars and alumni programmes",
  })
  .click();
assert.equal(await page.getByRole("dialog").isVisible(), true);
await page.keyboard.press("Escape");
await page.emulateMedia({ reducedMotion: "reduce" });
assert.equal(
  await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  ),
  "auto",
);
await page.goto(base);
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => {
  document.activeElement.blur();
  window.scrollTo({ top: 0, behavior: "instant" });
});
await page.screenshot({ path: "test-results/mobile.png", fullPage: true });
await page.addScriptTag({
  content: await readFile(
    new URL("../node_modules/axe-core/axe.min.js", import.meta.url),
    "utf8",
  ),
});
const mobileViolations = await page.evaluate(async () =>
  (await window.axe.run()).violations.map(({ id, impact, nodes }) => ({
    id,
    impact,
    nodes: nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
  })),
);
console.log("Mobile accessibility:", JSON.stringify(mobileViolations));
assert.deepEqual(errors, []);
assert.deepEqual(resourceErrors, []);
assert.deepEqual(violations, []);
assert.deepEqual(mobileViolations, []);
console.log(
  "PASS: five projects in order (three case studies, two demos), impact figures, card results, case-study dialogs, demo links, focus restoration, mobile menu, five viewport widths, reduced motion, no page errors, and axe accessibility checks.",
);
await browser.close();
