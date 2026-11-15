// 안드로이드 밀도 독립 단위(dp·sp) ↔ 물리 픽셀(px) 변환
// dp = density-independent pixel: 160dpi(mdpi) 화면에서 1dp = 1px
// sp = scalable pixel: dp와 같은 크기지만 사용자의 글꼴 크기 설정을 따라 커짐

export interface DensityBucket {
  id: string;
  /** 화면 밀도 (dpi) */
  dpi: number;
  /** mdpi(160dpi) 기준 배율. px = dp × scale */
  scale: number;
}

export const DENSITY_BUCKETS: DensityBucket[] = [
  { id: "ldpi", dpi: 120, scale: 0.75 },
  { id: "mdpi", dpi: 160, scale: 1 },
  { id: "hdpi", dpi: 240, scale: 1.5 },
  { id: "xhdpi", dpi: 320, scale: 2 },
  { id: "xxhdpi", dpi: 480, scale: 3 },
  { id: "xxxhdpi", dpi: 640, scale: 4 },
];

export const dpToPx = (dp: number, scale: number) => dp * scale;
export const pxToDp = (px: number, scale: number) => px / scale;
