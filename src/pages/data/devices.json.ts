import type { APIRoute } from "astro";
import { DEVICE_GROUPS, DEVICE_MODELS, DEVICES_CHECKED, MONITORS, findModel } from "../../data/devices";
import { SITE_URL } from "../../data/site";

// 정적 JSON 데이터 엔드포인트 (/data/devices.json)
// AI 에이전트·개발 도구가 최신 기종 뷰포트·해상도·DPR을 바로 조회하고,
// 각 기종의 상세 페이지 및 PX→VW 변환기 딥링크로 연결할 수 있도록 제공한다.

const payload = {
  source: SITE_URL,
  pageUrl: {
    ko: `${SITE_URL}/screen-sizes.html`,
    en: `${SITE_URL}/en/screen-sizes.html`,
    ja: `${SITE_URL}/ja/screen-sizes.html`,
  },
  checked: DEVICES_CHECKED,
  models: DEVICE_MODELS.map((m) => {
    const { device } = findModel(m.slug);
    return {
      slug: m.slug,
      group: m.group,
      name: m.name,
      year: m.year,
      inch: m.inch ?? device.inch,
      physicalPx: { width: device.phys[0], height: device.phys[1] },
      viewportPx: { width: device.css[0], height: device.css[1] },
      dpr: device.dpr,
      urls: {
        ko: `${SITE_URL}/screen-sizes/${m.slug}.html`,
        en: `${SITE_URL}/en/screen-sizes/${m.slug}.html`,
        ja: `${SITE_URL}/ja/screen-sizes/${m.slug}.html`,
      },
      vwToolUrl: `${SITE_URL}/?base=${device.css[0]}`,
    };
  }),
  groups: DEVICE_GROUPS.map((g) => ({
    id: g.id,
    kind: g.kind,
    title: g.title,
    devices: g.devices.map((d) => ({
      name: d.name,
      nameEn: d.nameEn ?? d.name,
      nameJa: d.nameJa ?? d.nameEn ?? d.name,
      year: d.year,
      inch: d.inch,
      physicalPx: { width: d.phys[0], height: d.phys[1] },
      viewportPx: { width: d.css[0], height: d.css[1] },
      dpr: d.dpr,
      vwToolUrl: `${SITE_URL}/?base=${d.css[0]}`,
    })),
  })),
  monitors: MONITORS.map((m) => ({
    name: m.name,
    width: m.w,
    height: m.h,
    ratio: m.ratio ?? null,
    aspectToolUrl: `${SITE_URL}/aspect-ratio.html?sw=${m.w}&sh=${m.h}`,
  })),
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify(payload, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
