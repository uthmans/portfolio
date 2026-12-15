// Captures the portrait walkthrough stills (1080x1920) from the dev server on :5180.
// Usage: node scripts/walkthrough/capture-portrait.mjs <out dir>, then build.mjs <out dir> <voiceover> <out.mp4> 1080x1920
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const out = process.argv[2], base = "http://localhost:5180/portfolio/";
const W = 360, H = 640; // 1080x1920 at 3x
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
const p = await ctx.newPage();
const go = async (u) => { await p.goto(base + u, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready); await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" }); };
const top = (sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel);
const yOf = (loc) => loc.evaluate((e) => e.getBoundingClientRect().top + scrollY);
const shotAt = async (name, y) => { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}.png` }); };
const strip = async (name, y, h) => { await p.screenshot({ path: `${out}/${name}.png`, fullPage: true, clip: { x: 0, y, width: W, height: h } }); };
const meta = {};
const card = async (name, html) => {
  await p.evaluate((html) => { const d = document.createElement("div"); d.id = "vcard"; d.innerHTML = html; d.style.cssText = "position:fixed;inset:0;z-index:999;background:#243c31;color:#f4f3ed;display:flex;flex-direction:column;justify-content:center;padding:0 32px;gap:16px;font-family:'DM Sans Variable',sans-serif"; document.body.append(d); }, html);
  await p.waitForTimeout(200); await p.screenshot({ path: `${out}/${name}.png` });
  await p.evaluate(() => document.getElementById("vcard").remove());
};
const logo = `<div style="font-family:'Manrope Variable',sans-serif;font-weight:800;font-size:32px;letter-spacing:-2px">us<span style="color:#dceaaf">.</span></div>`;

await go("");
await card("title", `${logo}<div style="font-size:44px;font-weight:500;letter-spacing:-1.5px;line-height:1.05">Uthman Salama</div><div style="font-size:20px;line-height:1.4;color:#dceaaf">Programme operations &amp; digital systems</div>`);
await card("end", `${logo}<div style="font-size:40px;font-weight:500;letter-spacing:-1px;line-height:1.1">Open to remote roles</div><div style="font-size:18px;color:#dceaaf">uthmans.github.io/portfolio</div>`);
// The phone layout hides the hero's app preview; show it for the video.
await p.addStyleTag({ content: ".hero-art{display:grid!important;margin:24px auto 0!important;max-width:300px!important}" });
await shotAt("hero", (await top(".hero-art")) - 120);
await p.addStyleTag({ content: ".hero-art{display:none!important}" });
const about = (await top("#about")) - 24;
await strip("about", about, H + 900);
const work = (await top("#project-transit, .transit-feature")) - 24;
const biz = (await top("#project-business")) - 24;
await strip("work", work, biz - work + H);
meta.work = biz - work;
await shotAt("contact", (await top("#contact")) + 260);

await go("business/");
await shotAt("ff_hero", 0);
const est = await yOf(p.getByText("Your illustrative estimate", { exact: false }).first());
await shotAt("ff_est_a", est - 40);
await p.selectOption("#quote-rooms", { index: 1 });
await p.getByLabel(/Color palette/).check();
await p.getByLabel(/Feedback session/).check();
await shotAt("ff_est_b", est - 40);

await go("hub/"); await p.evaluate(() => localStorage.clear()); await go("hub/");
await shotAt("hub_a", (await yOf(p.getByText("Project overview", { exact: true }).first())) - 24);
const t = (await yOf(p.getByText("Tasks", { exact: true }).first())) - 220;
await shotAt("hub_t_a", t);
await p.getByRole("checkbox", { name: /Build the estimate calculator/ }).check();
await shotAt("hub_t_b", t);
await p.evaluate(() => localStorage.clear());

await go("survey/");
await shotAt("survey", (await yOf(p.locator(".results-panel"))) - 24);
writeFileSync(`${out}/meta.json`, JSON.stringify(meta));
await b.close();
