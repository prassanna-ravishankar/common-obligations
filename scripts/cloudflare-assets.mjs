// Adds what Cloudflare needs to dist: headers, /health and the redirects.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("dist");
const files = fs
  .readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)))
  .sort();

const redirects = ["/ /index.html 200", "/404.html /404 200"];
// Earlier editions' paths. Fragments on the old single page are resolved by the home page.
for (const old of ["renewal", "prototype", "composition"])
  redirects.push(`/${old} / 301`, `/${old}/ / 301`);
for (const file of files.filter((name) => name.endsWith("/index.html"))) {
  const page = `/${path.dirname(file)}`;
  redirects.push(`${page} ${page}/ 301`, `${page}/ /${file} 200`);
}

// Named one by one: a /_astro/* rule would also mark its 404s immutable.
const cache = {
  _astro: "public, max-age=31536000, immutable",
  fonts: "public, max-age=31536000, immutable",
  og: "public, max-age=31536000, immutable",
  assets: "public, max-age=86400",
};
const headers = files
  .filter((file) => cache[file.split("/")[0]])
  .map(
    (file) =>
      `/${file}\n  ! Cache-Control\n  Cache-Control: ${cache[file.split("/")[0]]}\n`,
  );
const base = fs.readFileSync("deploy/_headers", "utf8");
const count = base.match(/^\//gm).length + headers.length;
assert.ok(count <= 100, `${count} header rules, Cloudflare allows 100`);

fs.writeFileSync(path.join(root, "_redirects"), redirects.join("\n") + "\n");
fs.writeFileSync(path.join(root, "_headers"), base + "\n" + headers.join("\n"));
fs.writeFileSync(path.join(root, "health"), "ok\n");
