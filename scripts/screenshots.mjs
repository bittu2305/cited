// Visual regression snapshots without extra runtime dependencies.
// Serves ./dist with a tiny static server, then captures desktop and mobile
// screenshots with Playwright. Run locally with:
//   npm run build
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/screenshots.mjs

import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const ROOT = join(process.cwd(), "dist");
const OUT = join(process.cwd(), "screenshots");
const PORT = 4322;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";
    const filePath = normalize(join(ROOT, pathname));
    if (!filePath.startsWith(ROOT)) throw new Error("outside root");
    const body = await readFile(filePath);
    res.writeHead(200, {
      "content-type": MIME[extname(filePath)] ?? "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

await new Promise(resolve => server.listen(PORT, resolve));
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const pages = [
  { name: "home", path: "/" },
  { name: "post", path: "/posts/how-to-get-cited-by-chatgpt-and-ai-overviews/" },
  { name: "topics", path: "/topics/" },
];

for (const viewport of [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const target of pages) {
    await page.goto(`http://localhost:${PORT}${target.path}`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: join(OUT, `${target.name}-${viewport.label}.png`),
      fullPage: viewport.label === "desktop",
    });
    console.log(`captured ${target.name}-${viewport.label}`);
  }

  await context.close();
}

await browser.close();
await new Promise(resolve => server.close(resolve));
