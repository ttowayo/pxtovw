export const ADSENSE_CLIENT = "ca-pub-4275974341995601";

/**
 * 구글 애드센스 > 광고 > 광고 단위 기준에서 만든 슬롯 ID(10자리 숫자)를 넣으면
 * 해당 위치에 수동 광고가 자동으로 활성화됩니다.
 * 빈 문자열("")인 슬롯은 렌더링되지 않아 빈 여백이나 콘솔 오류가 생기지 않습니다.
 */
export const AD_SLOTS = {
  /** 도구 결과 바로 아래 (도구와 설명문 사이 · 수평 반응형 디스플레이 권장) */
  belowTool: "8662245454",
  /** 가이드/참고표 본문 하단 (수평 반응형 또는 인아티클 권장) */
  inArticle: "9578430820",
  /** 데스크톱(1560px+) 우측 고정 사이드바 (수직 반응형 디스플레이 권장) */
  desktopSide: "6376039642",
} as const;

export type AdSlotKey = keyof typeof AD_SLOTS;
