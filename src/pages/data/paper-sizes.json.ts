import type { APIRoute } from "astro";
import { SITE_URL } from "../../data/site";
import { A_SERIES, B_SERIES_ISO, B_SERIES_JIS, DPIS, ID_PHOTOS, MM_PER_INCH, OTHER_PAPERS, PAPER_DETAIL_IDS, mmToPx, type Paper } from "../../lib/print";

// 정적 JSON 데이터 엔드포인트 (/data/paper-sizes.json)
// A/B 용지 규격과 국내·미국 증명·여권 사진 픽셀 규격 + 딥링크 제공

const detailSet = new Set<string>(PAPER_DETAIL_IDS);

function serializePaper(p: Paper) {
  const pxByDpi = Object.fromEntries(DPIS.map((dpi) => [String(dpi), { width: mmToPx(p.w, dpi), height: mmToPx(p.h, dpi) }]));
  return {
    id: p.id,
    name: { ko: p.name, en: p.nameEn ?? p.name, ja: p.nameJa ?? p.nameEn ?? p.name },
    mm: { width: p.w, height: p.h },
    cm: { width: +(p.w / 10).toFixed(2), height: +(p.h / 10).toFixed(2) },
    inch: { width: +(p.w / MM_PER_INCH).toFixed(2), height: +(p.h / MM_PER_INCH).toFixed(2) },
    pxByDpi,
    use: p.use ?? null,
    detailUrls: detailSet.has(p.id)
      ? {
          ko: `${SITE_URL}/paper-size/${p.id}.html`,
          en: `${SITE_URL}/en/paper-size/${p.id}.html`,
          ja: `${SITE_URL}/ja/paper-size/${p.id}.html`,
        }
      : null,
    toolUrl: `${SITE_URL}/px-to-cm.html?w=${p.w}&h=${p.h}&unit=mm&dpi=300`,
  };
}

const payload = {
  source: SITE_URL,
  pageUrl: {
    ko: `${SITE_URL}/paper-size.html`,
    en: `${SITE_URL}/en/paper-size.html`,
    ja: `${SITE_URL}/ja/paper-size.html`,
  },
  dpis: [...DPIS],
  series: {
    a: A_SERIES.map(serializePaper),
    bJis: B_SERIES_JIS.map(serializePaper),
    bIso: B_SERIES_ISO.map(serializePaper),
    other: OTHER_PAPERS.map(serializePaper),
  },
  idPhotos: ID_PHOTOS.map((photo) => {
    const wCm = +(photo.w / 10).toFixed(2);
    const hCm = +(photo.h / 10).toFixed(2);
    return {
      name: photo.name,
      mm: { width: photo.w, height: photo.h },
      cm: { width: wCm, height: hCm },
      pxAt300Dpi: { width: mmToPx(photo.w, 300), height: mmToPx(photo.h, 300) },
      pxAt600Dpi: { width: mmToPx(photo.w, 600), height: mmToPx(photo.h, 600) },
      toolUrl: `${SITE_URL}/px-to-cm.html?w=${wCm}&h=${hCm}&unit=cm&dpi=300`,
    };
  }),
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify(payload, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
