import { readFile, writeFile } from "node:fs/promises";
import { loadEnv } from "vite";
import { learningPaths, pageMeta, publishedArticles, secureUrl } from "../src/content.ts";

const configured = loadEnv("production", process.cwd());
const site = secureUrl(configured.VITE_SITE_URL);
const settings = JSON.parse(await readFile(".figma/make/site.json", "utf8"));
const indexable = settings.robots?.index !== false;

const robots = ["User-agent: *", indexable ? "Allow: /" : "Disallow: /"];
if (site && indexable) {
  const paths = [
    ...Object.keys(pageMeta),
    ...learningPaths.map(({ slug }) => `/education/${encodeURIComponent(slug)}`),
    ...publishedArticles().map(({ slug }) => `/market-insights/${encodeURIComponent(slug)}`),
  ];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site.origin).href}</loc></url>`);
  await writeFile(
    "dist/sitemap.xml",
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries,
      "</urlset>",
      "",
    ].join("\n"),
  );
  robots.push(`Sitemap: ${site.origin}/sitemap.xml`);
}
await writeFile("dist/robots.txt", `${robots.join("\n")}\n`);
