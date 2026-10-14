import type { APIRoute } from "astro";
import { BASES, SITE_URL, basePath } from "../data/site";

// src/pages의 모든 페이지를 모아 sitemap.xml 생성 (기존 URL과 동일한 /sitemap.xml 유지)
const pages = import.meta.glob("./**/*.astro");

const HIDDEN = new Set(["/404.html"]);

function toPath(file: string) {
  const p = file.replace(/^\.\//, "/").replace(/\.astro$/, ".html");
  if (p.endsWith("/index.html")) return p.slice(0, -"index.html".length);
  return p;
}

function priority(path: string) {
  if (path === "/") return "1.0";
  if (path === "/en/") return "0.9";
  if (/^\/(en\/)?(blog-|about|privacy|terms|contact|changelog|guides|how-to-use)/.test(path)) return "0.5";
  if (path.startsWith("/px-to-vw/")) return "0.7";
  return "0.8";
}

export const GET: APIRoute = () => {
  const paths = Object.keys(pages)
    .filter((f) => !f.includes("["))
    .map(toPath)
    .concat(BASES.map((b) => basePath(b.width)))
    .filter((p) => !HIDDEN.has(p))
    .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
