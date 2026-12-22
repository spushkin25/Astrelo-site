// Writes the content that assets/site.js builds into the HTML of each page,
// so search engines and AI crawlers that do not run scripts can read it.
// Runs on GitHub before publishing. The source files in the repo are not changed.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const SRC = process.cwd(), OUT = path.join(SRC, "_site");
const SKIP = new Set([".git", ".github", "node_modules", "_site", "package.json", "package-lock.json"]);
// Parts of a page that site.js fills with innerHTML/textContent from CONFIG
const IDS = ["hd", "ft", "svc", "svc-list", "strip", "legend", "stats", "ptable", "pnote"];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of fs.readdirSync(SRC)) if (!SKIP.has(f)) fs.cpSync(path.join(SRC, f), path.join(OUT, f), { recursive: true });

const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(OUT, p);
  if (!file.startsWith(OUT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const BASE = "http://localhost:" + server.address().port;

const pages = [...fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8").matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map(m => m[1]);
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let failed = 0;
for (const url of pages) {
  const rel = url.endsWith("/") ? url + "index.html" : url;
  const file = path.join(OUT, rel);
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  try {
    await page.goto(BASE + rel, { waitUntil: "domcontentloaded", timeout: 20000 });
    await page.waitForFunction(() => { const h = document.getElementById("hd"); return h && h.children.length > 0; }, null, { timeout: 15000 });
    await page.waitForTimeout(400);
    const got = await page.evaluate(ids => ({
      parts: Object.fromEntries(ids.map(id => [id, document.getElementById(id)]).filter(([, el]) => el).map(([id, el]) => [id, el.innerHTML])),
      data: Object.fromEntries([...document.querySelectorAll("[data-c]")].map(el => [el.dataset.c, el.textContent]))
    }), IDS);
    let html = fs.readFileSync(file, "utf8"), n = 0;
    for (const [id, inner] of Object.entries(got.parts)) {
      if (!inner.trim()) continue;
      const re = new RegExp('(<([a-z]+)\\b[^>]*\\bid="' + id + '"[^>]*>)(</\\2>)');
      html = html.replace(re, (m, open, tag, close) => { n++; return open + inner + close; });
    }
    for (const [key, text] of Object.entries(got.data)) {
      if (!text) continue;
      const re = new RegExp('(<([a-z]+)\\b[^>]*\\bdata-c="' + key + '"[^>]*>)(</\\2>)', "g");
      html = html.replace(re, (m, open, tag, close) => { n++; return open + esc(text) + close; });
    }
    fs.writeFileSync(file, html);
    console.log("ok", rel, n + " parts", errors.length ? "script errors: " + errors.join(" | ") : "");
  } catch (e) {
    failed++;
    console.log("kept as is", rel, String(e).split("\n")[0]);
  }
  await page.close();
}
await browser.close();
server.close();
console.log(failed ? failed + " page(s) published without written-out content" : "all pages written out");
