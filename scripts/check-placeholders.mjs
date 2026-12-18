// Fails if a built page still contains an unfilled placeholder such as [YOU FILL], [ADD: …] or [placeholder].
// Case-study text is rendered from JavaScript, so the built .js files are scanned as well as the HTML.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : /\.(html|js)$/.test(name) ? [path] : [];
  });
// Upper-case words inside brackets ([YOU FILL], [ADD: …], [DECIDE: …]) or the word "placeholder" in brackets.
const pattern = /\[(?:[A-Z][A-Z ]{2,}(?:[:\]])|[^\]\n]{0,40}\bplaceholder\b)[^\]\n]{0,80}\]?/gi;
const upper = /\[[A-Z][A-Z ]{2,}[:\]]/;
const found = [];
for (const file of walk("dist")) {
  for (const match of readFileSync(file, "utf8").matchAll(pattern)) {
    if (upper.test(match[0]) || /placeholder/i.test(match[0])) found.push(`${file}: ${match[0].slice(0, 90)}`);
  }
}
if (found.length) {
  console.error(`Unfilled placeholders on built pages (${found.length}). Fill them before pushing:\n${found.join("\n")}`);
  process.exit(1);
}
console.log("No placeholders on built pages.");
