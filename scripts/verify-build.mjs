import assert from "node:assert/strict";
import { readFile, access, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { surveyProject, hubProject } from "../src/content.ts";

const base = "/portfolio/";
for (const route of [
  "index.html",
  "survey/index.html",
  "hub/index.html",
]) {
  const html = await readFile(`dist/${route}`, "utf8");
  assert.ok(!html.includes("/src/"), `${route} must contain compiled code`);
  const assetLinks = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.ok(
    assetLinks.some((url) => url.endsWith(".js")),
    `${route} has a JavaScript entry`,
  );
  for (const url of assetLinks) {
    assert.ok(url.startsWith(base), `${route}: unexpected asset base ${url}`);
    await access(`dist/${url.slice(base.length)}`);
  }
}
assert.equal(surveyProject.status, "Working demo");
assert.equal(surveyProject.demoUrl, "survey/");
assert.equal(hubProject.status, "Working demo");
assert.equal(hubProject.demoUrl, "hub/");
for (const file of ["make-scenario", "fillout-form", "airtable-table", "airtable-status-field", "make-router-filters"]) {
  await access(`dist/media/make-demo/${file}.png`);
}
// GitHub Pages serves this for any missing path below /portfolio/.
assert.match(await readFile("dist/404.html", "utf8"), /Page not found/);
const commit =
  process.env.GITHUB_SHA ||
  execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const deployment = {
  commit,
  builtAt: new Date().toISOString(),
  routes: [
    base,
    `${base}survey/`,
    `${base}hub/`,
  ],
  surveyStatus: surveyProject.status,
  hubStatus: hubProject.status,
};
await writeFile(
  "dist/deployment.json",
  `${JSON.stringify(deployment, null, 2)}\n`,
);
console.log(
  `Verified all three production pages, their assets and the 404 page. Deployment revision: ${commit}`,
);
