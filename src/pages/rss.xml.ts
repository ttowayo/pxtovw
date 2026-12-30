import type { APIRoute } from "astro";
import { execSync } from "node:child_process";
import { GUIDES, SITE_URL, TOOLS } from "../data/site";

// 네이버 서치어드바이저 및 RSS 리더용 피드 (/rss.xml)
// 한국어 주요 도구와 가이드를 최신 수정일 순으로 제공하여 색인 수집을 돕는다.

const ROOT = process.cwd();
const FALLBACK_DATE = "2026-10-14";

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(ymd: string) {
  const safe = /^\d{4}-\d{2}-\d{2}$/.test(ymd) ? ymd : FALLBACK_DATE;
  return new Date(`${safe}T09:00:00+09:00`).toUTCString();
}

function loadPageGitDates() {
  const map = new Map<string, string>();
  try {
    const out = execSync("git log --format=%cs --name-only -- src/pages", {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    let date = "";
    for (const raw of out.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line;
      else if (!map.has(line)) map.set(line, date);
    }
  } catch {
    // git 사용 불가 시 FALLBACK_DATE 사용
  }
  return map;
}

function hrefToPageFile(href: string) {
  if (href === "/") return "src/pages/index.astro";
  return `src/pages${href.replace(/\.html$/, ".astro")}`;
}

export const GET: APIRoute = () => {
  const gitDates = loadPageGitDates();

  const items = [
    ...GUIDES.ko.map((g) => ({
      title: g.title,
      link: SITE_URL + g.href,
      description: g.desc,
      date: g.updated ?? g.date,
    })),
    ...TOOLS.map((t) => ({
      title: `${t.label.ko} — PX to VW 변환기`,
      link: SITE_URL + t.href,
      description: t.desc.ko,
      date: gitDates.get(hrefToPageFile(t.href)) ?? FALLBACK_DATE,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date) || a.link.localeCompare(b.link));

  const lastBuildDate = toRfc822(items[0]?.date ?? FALLBACK_DATE);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PX to VW 변환기 — 반응형 웹 개발 도구 &amp; 가이드</title>
    <link>${SITE_URL}/</link>
    <description>디자이너와 퍼블리셔를 위한 PX·VW·REM·EM·Tailwind 단위 변환기, 기기별 해상도 표, 반응형 CSS 실무 가이드</description>
    <language>ko</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${toRfc822(item.date)}</pubDate>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
