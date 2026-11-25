// 화면 비율 계산

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** 1920, 1080 → [16, 9]. 소수는 셋째 자리까지 살려 약분 */
export function simplify(w: number, h: number): [number, number] {
  const a = Math.round(w * 1000);
  const b = Math.round(h * 1000);
  const g = gcd(a, b) || 1;
  return [a / g, b / g];
}

export const heightFor = (width: number, rw: number, rh: number) => (width * rh) / rw;
export const widthFor = (height: number, rw: number, rh: number) => (height * rw) / rh;

/** padding-top 방식에 쓰는 % 값 */
export const paddingPercent = (rw: number, rh: number) => (rh / rw) * 100;

export interface CommonRatio {
  w: number;
  h: number;
  /** 정수 비율로 부르지 않는 경우의 이름 (예: 1.91:1) */
  label?: string;
  use: { ko: string; en: string; ja: string };
  example: string;
}

/** 자주 쓰는 화면 비율 (가로가 짧은 것부터) */
export const RATIOS: CommonRatio[] = [
  { w: 9, h: 16, use: { ko: "쇼츠·릴스·스토리 세로 영상, 스마트폰 세로 화면", en: "Shorts, Reels and Stories, phones in portrait", ja: "ショート・リール・ストーリーズの縦型動画、スマホの縦画面" }, example: "1080×1920" },
  { w: 4, h: 5, use: { ko: "인스타그램 세로 피드", en: "Instagram portrait posts", ja: "Instagramの縦長フィード投稿" }, example: "1080×1350" },
  { w: 1, h: 1, use: { ko: "정사각형 썸네일·프로필·인스타그램 피드", en: "Square thumbnails, avatars, Instagram posts", ja: "正方形のサムネイル・プロフィール画像・Instagramのフィード" }, example: "1080×1080" },
  { w: 4, h: 3, use: { ko: "아이패드, 스마트폰 카메라 사진, 구형 모니터", en: "iPad, phone camera photos, older monitors", ja: "iPad、スマホカメラの写真、旧型モニター" }, example: "1024×768, 4032×3024" },
  { w: 3, h: 2, use: { ko: "DSLR·미러리스 사진, 서피스 노트북", en: "DSLR and mirrorless photos, Surface laptops", ja: "一眼レフ・ミラーレスの写真、SurfaceのノートPC" }, example: "6000×4000, 2880×1920" },
  { w: 16, h: 10, use: { ko: "맥북 등 노트북 화면", en: "MacBooks and other laptops", ja: "MacBookなどのノートPCの画面" }, example: "1440×900, 2560×1600" },
  { w: 16, h: 9, use: { ko: "유튜브 영상, FHD·4K 모니터와 TV", en: "YouTube video, Full HD and 4K monitors and TVs", ja: "YouTube動画、フルHD・4KのモニターとTV" }, example: "1920×1080, 3840×2160" },
  { w: 40, h: 21, label: "1.91:1", use: { ko: "링크 미리보기(OG) 이미지", en: "Link preview (Open Graph) images", ja: "リンクプレビュー（OGP）画像" }, example: "1200×630" },
  { w: 21, h: 9, use: { ko: "울트라와이드 모니터, 시네마 영상", en: "Ultrawide monitors, cinema footage", ja: "ウルトラワイドモニター、映画の映像" }, example: "2560×1080, 3440×1440" },
];

export const ratioLabel = (r: Pick<CommonRatio, "w" | "h" | "label">) => r.label ?? `${r.w}:${r.h}`;

/**
 * 3% 안쪽으로 맞는 자주 쓰는 비율 (예: 1366×768 → 16:9).
 * 21:9 모니터는 실제로 2560×1080(약 2.37)·3440×1440(약 2.39)이라 여유를 둠
 */
export function nearestCommon(w: number, h: number) {
  const x = w / h;
  return RATIOS.find((r) => Math.abs(r.w / r.h - x) / x < 0.03) ?? null;
}
