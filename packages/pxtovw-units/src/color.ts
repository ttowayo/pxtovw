// 명도 대비 계산 (WCAG 2.x 상대 휘도 기준)

export type Rgb = [number, number, number];

/** "#abc", "abc", "#aabbcc" → [r, g, b]. 형식이 틀리면 null */
export function parseHex(input: string): Rgb | null {
  let h = input.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.replace(/./g, (c) => c + c);
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
}

export const toHex = (rgb: Rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();

/** 상대 휘도 (0 = 검정, 1 = 흰색) */
export function luminance([r, g, b]: Rgb) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/** 두 색의 대비율 (1 ~ 21). 순서와 관계없이 같은 값 */
export function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG 2.x 최소 대비율 */
export const LEVELS = {
  aa: 4.5,
  aaa: 7,
  largeAa: 3,
  largeAaa: 4.5,
  ui: 3,
} as const;

/** 4.499를 4.50으로 올려 통과처럼 보이지 않게 소수 둘째 자리에서 버림 */
export const ratioText = (r: number) => (Math.floor(r * 100) / 100).toFixed(2) + ":1";

/** 표에 쓰는 등급 이름 */
export function grade(r: number): "AAA" | "AA" | "AA18" | "fail" {
  if (r >= LEVELS.aaa) return "AAA";
  if (r >= LEVELS.aa) return "AA";
  if (r >= LEVELS.largeAa) return "AA18";
  return "fail";
}

/**
 * 배경색은 두고 글자색만 검정 또는 흰색 쪽으로 섞어 target 대비를 맞춘 가장 가까운 색.
 * 이미 통과하면 그대로, 어느 쪽으로도 맞출 수 없으면 null
 */
export function nearestPassing(fg: Rgb, bg: Rgb, target: number): Rgb | null {
  if (contrast(fg, bg) >= target) return fg;
  let best: { rgb: Rgb; t: number } | null = null;
  for (const to of [0, 255]) {
    const mix = (t: number) => fg.map((v) => v + (to - v) * t) as Rgb;
    if (contrast(mix(1), bg) < target) continue;
    // 섞는 비율 t가 커질수록 한 번 기준을 넘으면 계속 통과하므로 이분 탐색
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mix(mid), bg) >= target) hi = mid;
      else lo = mid;
    }
    // 정수로 맞출 때 기준 아래로 떨어지지 않게 섞는 방향으로 올림·내림
    const rgb = mix(hi).map((v) => (to === 0 ? Math.floor(v) : Math.ceil(v))) as Rgb;
    if (!best || hi < best.t) best = { rgb, t: hi };
  }
  return best?.rgb ?? null;
}

/** [r, g, b] → [h(0~360), s(0~100), l(0~100)] 정수 */
export function rgbToHsl([r, g, b]: Rgb): [number, number, number] {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, Math.round(l * 100)];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  return [h % 360, Math.round(s * 100), Math.round(l * 100)];
}
