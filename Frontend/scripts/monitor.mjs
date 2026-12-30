import { setTimeout as pause } from "node:timers/promises";

const base = new URL(process.env.MONITOR_URL || "https://www.vortexcubes.com")
  .origin;
const full = process.argv.includes("--links");
const pages = new Set(["/", "/contact", "/work"]);
const failures = [];
async function check(path, marker) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const url = new URL(path, base);
      if (url.origin !== base) throw Error("Unexpected origin");
      const r = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        redirect: "manual",
        headers: { "user-agent": "VortexcubesSiteCheck/1.0" },
      });
      if (!r.ok) {
        await r.body?.cancel();
        throw Error("HTTP " + r.status);
      }
      const text = await r.text();
      if (!marker.test(text)) throw Error("Missing page content");
      return text;
    } catch (error) {
      if (attempt) failures.push(path + " - " + error.message);
      else await pause(1500);
    }
  }
  return "";
}
const sitemap = await check("/sitemap.xml", /<urlset\b/);
if (full) {
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const target = new URL(url);
    if (target.origin !== base && !base.startsWith("http://127.0.0.1"))
      throw Error("Unexpected sitemap domain");
    pages.add(target.pathname);
  }
  if (pages.size < 20) failures.push("Sitemap is incomplete");
}
const checked = new Set();
async function visit(path) {
  const html = await check(path, /<main\b[^>]*id="main-content"/);
  if (!full) return;
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
    const target = new URL(href, new URL(path, base));
    if (
      target.origin !== base ||
      /^\/(api|admin|_next)(\/|$)/.test(target.pathname)
    )
      continue;
    if (!/\.[a-z0-9]{2,5}$/i.test(target.pathname)) pages.add(target.pathname);
  }
}
while (checked.size < pages.size) {
  if (pages.size > 500) throw Error("Unexpected link count");
  const batch = [...pages].filter((path) => !checked.has(path)).slice(0, 4);
  batch.forEach((path) => checked.add(path));
  await Promise.all(batch.map(visit));
}
console.log("Checked sitemap and " + checked.size + " pages");
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
