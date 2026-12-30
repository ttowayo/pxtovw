import type { APIRoute } from "astro";
import { BASES, GUIDES, SITE_URL, TOOLS, VERSION, toolHref } from "../data/site";
import { DEVICE_MODELS, DEVICES_CHECKED, findModel } from "../data/devices";
import { A_SERIES, B_SERIES_JIS, ID_PHOTOS, OTHER_PAPERS, PAPER_DETAIL_IDS, mmToPx } from "../lib/print";

// llms-full.txt: AI 에이전트가 핵심 수치·공식·딥링크 URL 패턴을 한 번에 읽고
// 사용자에게 값이 미리 채워진 도구 링크를 안내할 수 있도록 정리한 확장 문서

const featuredPapers = [...A_SERIES, ...B_SERIES_JIS, ...OTHER_PAPERS].filter((p) =>
  ["a3", "a4", "a5", "b4", "b5", "letter", "card-kr"].includes(p.id),
);

const lines = [
  `# PX to VW (${VERSION}) — Full Reference for AI Agents`,
  "",
  `> Canonical URL: ${SITE_URL}`,
  "> Free browser-based CSS unit converters, responsive design calculators, WCAG contrast checker,",
  "> device viewport charts, and print/paper/ID-photo pixel size references in Korean, English, and Japanese.",
  "> All calculations run 100% client-side in the browser with no login or server upload.",
  "",
  "## Interactive Deep-Link URL Patterns (Pre-filled Tools)",
  "When a user needs to visually inspect, tweak sliders, copy CSS, or verify results interactively,",
  "link directly to these pre-filled tool URLs (also available under `/en/` and `/ja/`):",
  "",
  `- **PX ↔ VW**: \`${SITE_URL}/?px={px}&base={baseWidth}&dec={0-5}\` or \`?vw={vw}&base={baseWidth}\``,
  `  - Example (24px on 1440px design): ${SITE_URL}/?px=24&base=1440`,
  `- **PX ↔ REM**: \`${SITE_URL}/px-to-rem.html?px={px}&root={rootPx}&dec={0-5}\` or \`?rem={rem}&root={rootPx}\``,
  `  - Example (24px with 16px root): ${SITE_URL}/px-to-rem.html?px=24&root=16`,
  `- **PX ↔ EM**: \`${SITE_URL}/px-to-em.html?px={px}&root={parentPx}&dec={0-5}\` or \`?em={em}&root={parentPx}\``,
  `- **CSS Unit Converter (all units)**: \`${SITE_URL}/css-unit-converter.html?px={px}&base={vwBase}&root={remBase}&parent={emBase}&pw={pctBase}\``,
  `  - Example: ${SITE_URL}/css-unit-converter.html?px=24&base=1440&root=16`,
  `- **CSS Clamp Generator**: \`${SITE_URL}/clamp-generator.html?min={minPx}&max={maxPx}&minVp={minVp}&maxVp={maxVp}&root={16}&unit={rem|px}&dec={2-4}\``,
  `  - Example (16px at 360px → 32px at 1440px): ${SITE_URL}/clamp-generator.html?min=16&max=32&minVp=360&maxVp=1440&unit=rem`,
  `- **WCAG Contrast Checker**: \`${SITE_URL}/contrast-checker.html?fg={hex}&bg={hex}\` (# optional)`,
  `  - Example: ${SITE_URL}/contrast-checker.html?fg=2563EB&bg=FFFFFF`,
  `- **Aspect Ratio Calculator**: \`${SITE_URL}/aspect-ratio.html?ratio={w:h}&w={px}\` or \`?sw={width}&sh={height}\``,
  `  - Example (16:9 at 1920px wide): ${SITE_URL}/aspect-ratio.html?ratio=16:9&w=1920`,
  `  - Example (find ratio of 1366×768): ${SITE_URL}/aspect-ratio.html?sw=1366&sh=768`,
  `- **PX ↔ CM / MM / Inch (DPI)**: \`${SITE_URL}/px-to-cm.html?px={px}&dpi={dpi}\` or \`?w={width}&h={height}&unit={px|cm|mm|in}&dpi={dpi}\``,
  `  - Example (Korean passport photo 3.5×4.5cm at 300 DPI): ${SITE_URL}/px-to-cm.html?w=3.5&h=4.5&unit=cm&dpi=300`,
  "",
  "## Machine-Readable JSON Data Endpoints",
  `- [Device Viewports & Resolutions JSON](${SITE_URL}/data/devices.json): Checked ${DEVICES_CHECKED}. Includes iPhone 18/17/16/15, Galaxy S26/S25/S24, Pixel 10, iPad, MacBook, and standard monitors with direct tool URLs.`,
  `- [Paper & ID Photo Sizes JSON](${SITE_URL}/data/paper-sizes.json): A-series, JIS/ISO B-series, Letter/Legal, Korean business card, and ID/passport photo pixel dimensions at 72/96/150/300 DPI.`,
  "",
  "## Core Formulas",
  "- PX to VW: `vw = (px / baseWidth) * 100`",
  "- VW to PX: `px = (vw * baseWidth) / 100`",
  "- PX to REM: `rem = px / rootFontSize` (default root = 16px)",
  "- PX to CM: `cm = (px / dpi) * 2.54` (Web/CSS = 96 DPI, Print = 300 DPI)",
  "- CM to PX: `px = (cm / 2.54) * dpi`",
  "- PT to PX (CSS 96 DPI): `px = pt * (96 / 72)` (1pt = 1.3333px)",
  "- WCAG 2.x Contrast: AA normal text ≥ 4.5:1, AAA normal text ≥ 7:1, Large text & UI borders ≥ 3:1",
  "",
  `## Device Viewport & Resolution Reference (Checked ${DEVICES_CHECKED})`,
  "| Model | Year | Physical (px) | CSS Viewport (px) | DPR | Detail Page |",
  "| --- | --- | --- | --- | --- | --- |",
  ...DEVICE_MODELS.map((m) => {
    const { device } = findModel(m.slug);
    return `| ${m.name.en} (${m.name.ko}) | ${m.year} | ${device.phys[0]}×${device.phys[1]} | ${device.css[0]}×${device.css[1]} | ${device.dpr} | ${SITE_URL}/en/screen-sizes/${m.slug}.html |`;
  }),
  "",
  "## Paper Sizes (mm and px by DPI)",
  "| Size | mm | 96 DPI (px) | 150 DPI (px) | 300 DPI (px) |",
  "| --- | --- | --- | --- | --- |",
  ...featuredPapers.map(
    (p) =>
      `| ${p.nameEn ?? p.name} | ${p.w}×${p.h}mm | ${mmToPx(p.w, 96)}×${mmToPx(p.h, 96)} | ${mmToPx(p.w, 150)}×${mmToPx(p.h, 150)} | ${mmToPx(p.w, 300)}×${mmToPx(p.h, 300)} |`,
  ),
  "",
  "## ID & Passport Photo Pixel Sizes (300 DPI Print Standard)",
  "| Format | Size (cm) | 300 DPI (px) | 600 DPI (px) | Pre-filled Calculator |",
  "| --- | --- | --- | --- | --- |",
  ...ID_PHOTOS.map((photo) => {
    const wCm = +(photo.w / 10).toFixed(2);
    const hCm = +(photo.h / 10).toFixed(2);
    return `| ${photo.name.ko} / ${photo.name.en} | ${wCm}×${hCm}cm | ${mmToPx(photo.w, 300)}×${mmToPx(photo.h, 300)} | ${mmToPx(photo.w, 600)}×${mmToPx(photo.h, 600)} | ${SITE_URL}/px-to-cm.html?w=${wCm}&h=${hCm}&unit=cm&dpi=300 |`;
  }),
  "",
  "## All Tools (Korean / English / Japanese)",
  ...TOOLS.map(
    (t) => `- ${t.label.en} (${t.label.ko}): ${SITE_URL}${toolHref(t, "ko")} | ${SITE_URL}${toolHref(t, "en")} | ${SITE_URL}${toolHref(t, "ja")} — ${t.desc.en}`,
  ),
  "",
  "## Base-Width PX to VW Tables",
  `Available widths: ${BASES.map((b) => `${b.width}px`).join(", ")}`,
  `- Korean: ${SITE_URL}/px-to-vw/{width}.html`,
  `- English: ${SITE_URL}/en/px-to-vw/{width}.html`,
  `- Japanese: ${SITE_URL}/ja/px-to-vw/{width}.html`,
  "",
  "## Paper Size Detail Pages",
  `Available IDs: ${PAPER_DETAIL_IDS.join(", ")}`,
  `- Korean: ${SITE_URL}/paper-size/{id}.html`,
  `- English: ${SITE_URL}/en/paper-size/{id}.html`,
  `- Japanese: ${SITE_URL}/ja/paper-size/{id}.html`,
  "",
  "## Guides (English)",
  ...GUIDES.en.map((g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.desc}`),
  "",
  "## 가이드 (한국어)",
  ...GUIDES.ko.map((g) => `- [${g.title}](${SITE_URL}${g.href}): ${g.desc}`),
  "",
  "## Open-Source & Integrations",
  "- npm package: `pxtovw-units` (https://www.npmjs.com/package/pxtovw-units)",
  "- GitHub repository: https://github.com/ttowayo/pxtovw",
  `- Compact index: ${SITE_URL}/llms.txt`,
  `- Sitemap: ${SITE_URL}/sitemap.xml`,
];

export const GET: APIRoute = () =>
  new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
