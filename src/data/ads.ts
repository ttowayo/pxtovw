export const ADSENSE_CLIENT = "ca-pub-4275974341995601";

/**
 * 구글 애드센스 > 광고 > 광고 단위 기준에서 만든 슬롯 ID(10자리 숫자)를 넣으면
 * 해당 위치에 수동 광고가 자동으로 활성화됩니다.
 * 빈 문자열("")인 슬롯은 렌더링되지 않아 빈 여백이나 콘솔 오류가 생기지 않습니다.
 */
export const AD_SLOTS = {
  /** 도구 결과 바로 아래 (현재 비활성화 — 자동 광고만 사용) */
  belowTool: "",
  /** 가이드/참고표 본문 하단 (현재 비활성화 — 자동 광고만 사용) */
  inArticle: "",
  /** 데스크톱 우측 사이드바 (현재 비활성화 — 자동 광고만 사용) */
  desktopSide: "",
} as const;

export type AdSlotKey = keyof typeof AD_SLOTS;
