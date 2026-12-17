import type { APIRoute } from "astro";
import { BASES, GUIDES, SITE_URL, TOOLS, toolHref } from "../data/site";
import { PAPER_DETAIL_IDS } from "../lib/print";
import { DEVICE_MODELS } from "../data/devices";

// llms.txt (llmstxt.org): ChatGPT·Perplexity 같은 AI 검색이 사이트 구조를 빠르게 파악하도록 돕는 목록
// TOOLS·GUIDES·BASES에서 자동 생성되므로 페이지를 추가해도 따로 고칠 필요가 없다

const lines = [
  "# PX to VW — CSS Unit Converter",
  "",
  "> Free browser tools that convert pixels to vw, rem, em, pt, dp/sp and other units,",
  "> plus reference tables for screen sizes, paper sizes and CSS color codes.",
  "> 웹 디자이너와 프론트엔드 개발자를 위한 무료 CSS 단위 변환 도구. 한국어 · English · 日本語.",
  "",
  "## Tools — English",
  ...TOOLS.map((t) => `- [${t.label.en}](${SITE_URL}${toolHref(t, "en")}): ${t.desc.en}`),
  "",
  "## 도구 — 한국어",
  ...TOOLS.map((t) => `- [${t.label.ko}](${SITE_URL}${toolHref(t, "ko")}): ${t.desc.ko}`),
  "",
  "## ツール — 日本語",
  ...TOOLS.map((t) => `- [${t.label.ja}](${SITE_URL}${toolHref(t, "ja")}): ${t.desc.ja}`),
  "",
  "## Guides — English",
  ...GUIDES.en.map((g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.desc}`),
  "",
  "## 가이드 — 한국어",
  ...GUIDES.ko.map((g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.desc}`),
  "",
  "## ガイド — 日本語",
  ...GUIDES.ja.map((g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.desc}`),
  "",
  "## Conversion tables",
  `- [PX to VW tables by base width](${SITE_URL}/px-to-vw/1920.html): ${BASES.map((b) => b.width).join(", ")}px (same paths under /en/ and /ja/)`,
  `- [Paper size detail pages](${SITE_URL}/paper-size/a4.html): ${PAPER_DETAIL_IDS.join(", ")} in mm, inches and px at 72–300 DPI`,
  `- [Viewport size pages by device](${SITE_URL}/en/screen-sizes/${DEVICE_MODELS[0].slug}.html): ${DEVICE_MODELS.map((m) => m.name.en).join(", ")} — CSS viewport, resolution, DPR and px to vw values (same paths without /en/ and under /ja/)`,
  "",
  "## Optional",
  `- [Sitemap](${SITE_URL}/sitemap.xml): every page including per-width and per-paper-size URLs`,
  `- [Figma plugin source](https://github.com/ttowayo/pxtovw): the same conversion logic used on this site`,
];

export const GET: APIRoute = () =>
  new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
