import type { APIRoute } from "astro";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { BASES, GUIDES, SITE_URL, basePath, basePathEn, basePathJa } from "../data/site";
import { PAPER_DETAIL_IDS } from "../lib/print";
import { DEVICE_SLUGS } from "../data/devices";

// src/pages의 모든 페이지를 모아 sitemap.xml 생성 (기존 URL과 동일한 /sitemap.xml 유지)
// lastmod는 페이지 파일과 그 페이지가 import하는 본문·도구 컴포넌트 파일의 마지막 git 커밋 날짜

const pages = import.meta.glob("./**/*.astro");

const HIDDEN = new Set([
  "/404.html",
  "/en/404.html",
  "/ja/404.html",
  "/privacy.html",
  "/terms.html",
  "/en/privacy.html",
  "/en/terms.html",
  "/ja/privacy.html",
  "/ja/terms.html",
]);
/** git 정보를 얻지 못할 때 쓰는 날짜 (v3 리뉴얼 배포일) */
const FALLBACK = "2026-10-14";
const TODAY = new Date().toISOString().slice(0, 10);
const ROOT = process.cwd();

function toPath(file: string) {
  const p = file.replace(/^\.\//, "/").replace(/\.astro$/, ".html");
  if (p.endsWith("/index.html")) return p.slice(0, -"index.html".length);
  return p;
}

function priority(path: string) {
  if (path === "/") return "1.0";
  if (path === "/en/" || path === "/ja/") return "0.9";
  if (/^\/((en|ja)\/)?(blog-|about|privacy|terms|contact|changelog|guides|how-to-use)/.test(path)) return "0.5";
  if (path.startsWith("/en/px-to-vw/") || path.startsWith("/ja/px-to-vw/")) return "0.6";
  if (path.startsWith("/px-to-vw/")) return "0.7";
  return "0.8";
}

/** 파일별 마지막 커밋 날짜 (저장소 기준 상대 경로 → YYYY-MM-DD) */
function loadGitDates() {
  const map = new Map<string, string>();
  try {
    const out = execSync("git log --format=%cs --name-only -- src", { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    let date = "";
    for (const raw of out.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line;
      else if (!map.has(line)) map.set(line, date); // 처음 나온 날짜가 가장 최근 커밋
    }
  } catch {
    // git이 없거나 저장소가 아니면 FALLBACK 사용
  }
  return map;
}

const gitDates = loadGitDates();

/** 페이지 파일이 import하는 로컬 파일 (본문 HTML, 도구 컴포넌트, 변환 로직). 레이아웃·공통 컴포넌트는 제외 */
function depsOf(pageFile: string) {
  const self = posix.join("src/pages", pageFile.replace(/^\.\//, ""));
  const deps = [self];
  let src = "";
  try {
    src = readFileSync(join(ROOT, self), "utf8");
  } catch {
    return deps;
  }
  for (const m of src.matchAll(/from\s+"(\.[^"]+)"/g)) {
    const spec = m[1].replace(/\?raw$/, "");
    if (/\/(layouts|data)\//.test(spec) || /\/(Header|Footer|GuideList|Changelog)\.astro$/.test(spec)) continue;
    let file = posix.normalize(posix.join(posix.dirname(self), spec));
    if (!/\.(astro|html|ts)$/.test(file)) file += ".ts";
    deps.push(file);
    if (file.startsWith("src/components/")) {
      try {
        for (const c of readFileSync(join(ROOT, file), "utf8").matchAll(/from\s+"(\.\.\/lib\/[^"]+)"/g)) {
          deps.push(posix.normalize(posix.join(posix.dirname(file), c[1])) + ".ts");
        }
      } catch {}
    }
  }
  return deps;
}

function lastmodOf(pageFile: string, path: string) {
  const dates = depsOf(pageFile)
    .map((f, i) => gitDates.get(f) ?? (i === 0 ? TODAY : "")) // 아직 커밋되지 않은 새 페이지는 오늘
    .filter(Boolean);
  const guide = [...GUIDES.ko, ...GUIDES.en, ...GUIDES.ja].find((g) => g.href === path);
  if (guide) dates.push(guide.updated ?? guide.date);
  if (/^\/((en|ja)\/)?changelog\.html$/.test(path)) dates.push(gitDates.get("src/data/site.ts") ?? "");
  const latest = dates.filter(Boolean).sort().at(-1);
  return latest && latest <= TODAY ? latest : FALLBACK;
}

export const GET: APIRoute = () => {
  const entries = Object.keys(pages)
    .filter((f) => !f.includes("["))
    .map((f) => ({ path: toPath(f), file: f }))
    .concat(BASES.map((b) => ({ path: basePath(b.width), file: "./px-to-vw/[base].astro" })))
    .concat(BASES.map((b) => ({ path: basePathEn(b.width), file: "./en/px-to-vw/[base].astro" })))
    .concat(PAPER_DETAIL_IDS.map((id) => ({ path: `/paper-size/${id}.html`, file: "./paper-size/[size].astro" })))
    .concat(PAPER_DETAIL_IDS.map((id) => ({ path: `/en/paper-size/${id}.html`, file: "./en/paper-size/[size].astro" })))
    .concat(pages["./ja/px-to-vw/[base].astro"] ? BASES.map((b) => ({ path: basePathJa(b.width), file: "./ja/px-to-vw/[base].astro" })) : [])
    .concat(pages["./ja/paper-size/[size].astro"] ? PAPER_DETAIL_IDS.map((id) => ({ path: `/ja/paper-size/${id}.html`, file: "./ja/paper-size/[size].astro" })) : [])
    .concat(
      ["", "/en", "/ja"].flatMap((p) => {
        const file = `.${p}/screen-sizes/[device].astro`;
        return pages[file] ? DEVICE_SLUGS.map((slug) => ({ path: `${p}/screen-sizes/${slug}.html`, file })) : [];
      }),
    )
    .filter((e) => !HIDDEN.has(e.path))
    .sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) => `  <url>\n    <loc>${SITE_URL}${e.path}</loc>\n    <lastmod>${lastmodOf(e.file, e.path)}</lastmod>\n    <priority>${priority(e.path)}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
