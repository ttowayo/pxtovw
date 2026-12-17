export type Lang = "ko" | "en" | "ja";
export const LANGS: Lang[] = ["ko", "en", "ja"];
/** 언어별 경로 접두사 (한국어는 루트) */
export const LANG_PREFIX: Record<Lang, string> = { ko: "", en: "/en", ja: "/ja" };
/** 언어 전환 메뉴에 표시할 이름 */
export const LANG_NAME: Record<Lang, string> = { ko: "한국어", en: "English", ja: "日本語" };
/** 언어별 대응 페이지 경로 */
export type Alternate = Partial<Record<Lang, string>>;

export const SITE_URL = "https://pxtovw.co.kr";
export const VERSION = "v3.10.0";

export type ToolGroup = "units" | "layout" | "style";

export interface Tool {
  id: string;
  /** 한국어 페이지 경로 */
  href: string;
  /** 영문 페이지가 있으면 그 경로 */
  enHref?: string;
  /** 일본어 페이지가 있으면 그 경로 */
  jaHref?: string;
  group: ToolGroup;
  /** 상단 주요 메뉴에 노출 */
  primary?: boolean;
  label: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const TOOLS: Tool[] = [
  {
    id: "vw",
    href: "/",
    enHref: "/en/",
    jaHref: "/ja/",
    group: "units",
    primary: true,
    label: { ko: "PX ↔ VW", en: "PX ↔ VW", ja: "PX ↔ VW" },
    desc: { ko: "시안 px를 vw로 실시간 변환", en: "Pixels to viewport width, live", ja: "デザインのpxをvwにリアルタイム変換" },
  },
  {
    id: "rem",
    href: "/px-to-rem.html",
    enHref: "/en/px-to-rem.html",
    jaHref: "/ja/px-to-rem.html",
    group: "units",
    primary: true,
    label: { ko: "PX ↔ REM", en: "PX ↔ REM", ja: "PX ↔ REM" },
    desc: { ko: "루트 폰트 기준 rem 변환", en: "Root font-size based rem", ja: "ルートfont-size基準のrem変換" },
  },
  {
    id: "em",
    href: "/px-to-em.html",
    enHref: "/en/px-to-em.html",
    jaHref: "/ja/px-to-em.html",
    group: "units",
    primary: true,
    label: { ko: "PX ↔ EM", en: "PX ↔ EM", ja: "PX ↔ EM" },
    desc: { ko: "부모 폰트 기준 em 변환", en: "Parent font-size based em", ja: "親要素font-size基準のem変換" },
  },
  {
    id: "letter-spacing",
    href: "/letter-spacing.html",
    enHref: "/en/letter-spacing.html",
    jaHref: "/ja/letter-spacing.html",
    group: "units",
    primary: true,
    label: { ko: "자간", en: "Letter Spacing", ja: "文字間隔" },
    desc: { ko: "피그마 %·포토샵 자간 → CSS", en: "Figma % / Photoshop tracking → CSS", ja: "Figma %・Photoshopトラッキング → CSS" },
  },
  {
    id: "line-height",
    href: "/line-height.html",
    enHref: "/en/line-height.html",
    jaHref: "/ja/line-height.html",
    group: "units",
    primary: true,
    label: { ko: "행간", en: "Line Height", ja: "行間" },
    desc: { ko: "피그마 px 행간 → 비율·%·em", en: "px line height → unitless", ja: "Figmaの行間(px・%) → 倍率・%・em" },
  },
  {
    id: "clamp",
    href: "/clamp-generator.html",
    enHref: "/en/clamp-generator.html",
    jaHref: "/ja/clamp-generator.html",
    group: "units",
    primary: true,
    label: { ko: "Clamp", en: "Clamp", ja: "Clamp" },
    desc: { ko: "반응형 폰트 clamp() 생성", en: "Fluid clamp() generator", ja: "レスポンシブなclamp()を生成" },
  },
  {
    id: "unit",
    href: "/css-unit-converter.html",
    enHref: "/en/css-unit-converter.html",
    jaHref: "/ja/css-unit-converter.html",
    group: "units",
    label: { ko: "CSS 단위 변환기", en: "CSS Unit Converter", ja: "CSS単位変換" },
    desc: { ko: "px ↔ vw·rem·em·%·pt 한 번에", en: "px ↔ vw, rem, em, %, pt at once", ja: "px ↔ vw・rem・em・%・ptを一括" },
  },
  {
    id: "px-cm",
    href: "/px-to-cm.html",
    enHref: "/en/px-to-cm.html",
    jaHref: "/ja/px-to-cm.html",
    group: "units",
    label: { ko: "픽셀 ↔ cm", en: "PX ↔ CM", ja: "PX ↔ CM" },
    desc: { ko: "DPI로 px를 cm·mm·인치로", en: "Pixels to cm, mm, inches by DPI", ja: "DPIでpxをcm・mm・インチに" },
  },
  {
    id: "pt-px",
    href: "/pt-to-px.html",
    enHref: "/en/pt-to-px.html",
    jaHref: "/ja/pt-to-px.html",
    group: "units",
    label: { ko: "PT ↔ PX", en: "PT ↔ PX", ja: "PT ↔ PX" },
    desc: { ko: "폰트 크기 포인트 ↔ 픽셀", en: "Font points to pixels", ja: "フォントのポイント ↔ ピクセル" },
  },
  {
    id: "dp-sp",
    href: "/dp-sp.html",
    enHref: "/en/dp-sp.html",
    jaHref: "/ja/dp-sp.html",
    group: "units",
    label: { ko: "DP·SP ↔ PX", en: "DP·SP ↔ PX", ja: "DP·SP ↔ PX" },
    desc: { ko: "안드로이드 dp·sp를 밀도별 픽셀로", en: "Android dp·sp to pixels by density", ja: "Androidのdp・spを密度別ピクセルに" },
  },
  {
    id: "tailwind",
    href: "/px-to-tailwind.html",
    enHref: "/en/px-to-tailwind.html",
    jaHref: "/ja/px-to-tailwind.html",
    group: "units",
    label: { ko: "PX ↔ Tailwind", en: "PX ↔ Tailwind", ja: "PX ↔ Tailwind" },
    desc: { ko: "px를 Tailwind 클래스·rem으로", en: "px to Tailwind classes and rem", ja: "pxをTailwindのクラス・remに" },
  },
  {
    id: "flexbox",
    href: "/flexbox-visualizer.html",
    enHref: "/en/flexbox-visualizer.html",
    jaHref: "/ja/flexbox-visualizer.html",
    group: "layout",
    label: { ko: "Flex 레이아웃", en: "Flexbox", ja: "Flexbox" },
    desc: { ko: "Flexbox 속성 시각화", en: "Visual flexbox builder", ja: "Flexboxプロパティを視覚化" },
  },
  {
    id: "grid",
    href: "/grid-generator.html",
    enHref: "/en/grid-generator.html",
    jaHref: "/ja/grid-generator.html",
    group: "layout",
    label: { ko: "Grid 레이아웃", en: "CSS Grid", ja: "CSS Grid" },
    desc: { ko: "그리드 설계·코드 생성", en: "Visual grid generator", ja: "グリッド設計とコード生成" },
  },
  {
    id: "aspect-ratio",
    href: "/aspect-ratio.html",
    enHref: "/en/aspect-ratio.html",
    jaHref: "/ja/aspect-ratio.html",
    group: "layout",
    label: { ko: "화면 비율", en: "Aspect Ratio", ja: "アスペクト比" },
    desc: { ko: "16:9 등 비율·크기 계산", en: "16:9, 4:3 size calculator", ja: "16:9などの比率・サイズ計算" },
  },
  {
    id: "screens",
    href: "/screen-sizes.html",
    enHref: "/en/screen-sizes.html",
    jaHref: "/ja/screen-sizes.html",
    group: "layout",
    label: { ko: "기기별 해상도 표", en: "Device Screen Sizes", ja: "画面サイズ一覧" },
    desc: { ko: "아이폰·갤럭시 뷰포트 크기", en: "iPhone, Galaxy, iPad viewports", ja: "iPhone・Android・iPadのビューポート" },
  },
  {
    id: "paper",
    href: "/paper-size.html",
    enHref: "/en/paper-size.html",
    jaHref: "/ja/paper-size.html",
    group: "layout",
    label: { ko: "용지 사이즈 표", en: "Paper Sizes", ja: "用紙サイズ一覧" },
    desc: { ko: "A4·A3·B5 크기 mm·픽셀", en: "A4, A3, Letter in mm and px", ja: "A4・B5などのmm・ピクセル" },
  },
  {
    id: "divider",
    href: "/divider-generator.html",
    enHref: "/en/divider-generator.html",
    jaHref: "/ja/divider-generator.html",
    group: "layout",
    label: { ko: "섹션 구분선", en: "Section Divider", ja: "セクション区切り" },
    desc: { ko: "SVG 물결·곡선 구분선", en: "SVG wave dividers", ja: "SVGの波・曲線の区切り線" },
  },
  {
    id: "effects",
    href: "/css-generator.html",
    enHref: "/en/css-generator.html",
    jaHref: "/ja/css-generator.html",
    group: "style",
    label: { ko: "그림자·효과", en: "Visual Effects", ja: "シャドウ・エフェクト" },
    desc: { ko: "Box Shadow·글래스모피즘", en: "Shadows, glassmorphism", ja: "box-shadow・グラスモーフィズム" },
  },
  {
    id: "gradient",
    href: "/gradient-generator.html",
    enHref: "/en/gradient-generator.html",
    jaHref: "/ja/gradient-generator.html",
    group: "style",
    label: { ko: "그라데이션", en: "Gradient", ja: "グラデーション" },
    desc: { ko: "CSS 그라데이션 생성", en: "CSS gradient builder", ja: "CSSグラデーション生成" },
  },
  {
    id: "animation",
    href: "/animation-generator.html",
    enHref: "/en/animation-generator.html",
    jaHref: "/ja/animation-generator.html",
    group: "style",
    label: { ko: "애니메이션", en: "Animation", ja: "アニメーション" },
    desc: { ko: "Keyframes·Cubic-Bezier", en: "Keyframes & cubic-bezier", ja: "Keyframes・cubic-bezier" },
  },
  {
    id: "color",
    href: "/color-converter.html",
    enHref: "/en/color-converter.html",
    jaHref: "/ja/color-converter.html",
    group: "style",
    label: { ko: "색상 변환", en: "Color Converter", ja: "カラーコード変換" },
    desc: { ko: "HEX ↔ RGB ↔ HSL", en: "HEX ↔ RGB ↔ HSL", ja: "HEX ↔ RGB ↔ HSL" },
  },
  {
    id: "color-names",
    href: "/color-names.html",
    enHref: "/en/color-names.html",
    jaHref: "/ja/color-names.html",
    group: "style",
    label: { ko: "CSS 색상표", en: "CSS Color Names", ja: "CSSカラー名一覧" },
    desc: { ko: "색상 이름 148개 HEX·RGB 코드", en: "148 named colors with codes", ja: "148色の色名とHEX・RGBコード" },
  },
  {
    id: "contrast",
    href: "/contrast-checker.html",
    enHref: "/en/contrast-checker.html",
    jaHref: "/ja/contrast-checker.html",
    group: "style",
    label: { ko: "명도 대비", en: "Contrast Checker", ja: "コントラスト比" },
    desc: { ko: "WCAG 대비 검사·색상 대비표", en: "WCAG contrast check", ja: "WCAGコントラストチェック" },
  },
  {
    id: "css-tools",
    href: "/css-tools.html",
    enHref: "/en/css-tools.html",
    jaHref: "/ja/css-tools.html",
    group: "style",
    label: { ko: "CSS 압축·정렬", en: "CSS Minifier", ja: "CSS圧縮・整形" },
    desc: { ko: "Minify·Format", en: "Minify & format", ja: "Minify・Format" },
  },
];

export const GROUP_LABEL: Record<ToolGroup, Record<Lang, string>> = {
  units: { ko: "단위 변환", en: "Units", ja: "単位変換" },
  layout: { ko: "레이아웃", en: "Layout", ja: "レイアウト" },
  style: { ko: "스타일", en: "Style", ja: "スタイル" },
};

/** 언어에 맞는 도구 링크 (일본어 페이지가 없으면 영문, 영문도 없으면 한국어 페이지로) */
export function toolHref(tool: Tool, lang: Lang) {
  if (lang === "ja") return tool.jaHref ?? tool.enHref ?? tool.href;
  if (lang === "en") return tool.enHref ?? tool.href;
  return tool.href;
}

/** 기준 너비별 PX→VW 변환표 페이지 */
export interface Base {
  width: number;
  /** 변환표 페이지 소개 문구 */
  note: string;
  /** 영문 변환표 페이지 소개 문구 */
  noteEn: string;
  /** 일본어 변환표 페이지 소개 문구 */
  noteJa: string;
  kind: "mobile" | "tablet" | "desktop";
}

export const BASES: Base[] = [
  { width: 320, kind: "mobile", note: "가장 작은 모바일 화면(구형 iPhone SE 등)까지 대응할 때 쓰는 최소 기준입니다.", noteEn: "The smallest mobile width still worth supporting, such as the original iPhone SE.", noteJa: "旧iPhone SEなど、最も小さいモバイル画面まで対応するときの最小基準です。" },
  { width: 360, kind: "mobile", note: "갤럭시 등 안드로이드 기기의 대표 CSS 너비로, 국내 모바일 시안에서 가장 많이 쓰는 기준입니다.", noteEn: "The most common Android CSS width (Galaxy and others) and the default base for mobile mockups in Korea.", noteJa: "Galaxyなど多くのAndroid端末の代表的なCSS幅です。" },
  { width: 375, kind: "mobile", note: "iPhone SE·mini 계열 너비로, 모바일 시안의 오랜 표준 아트보드 크기입니다.", noteEn: "iPhone SE and mini width, the long-standing standard artboard size for mobile mockups.", noteJa: "iPhone SE・mini系の幅で、スマホ向けデザインカンプで長く使われてきた標準のアートボードサイズです。" },
  { width: 390, kind: "mobile", note: "iPhone 12~14 계열 너비로, 최근 iOS 기준 모바일 시안에서 자주 쓰입니다.", noteEn: "iPhone 12 to 14 width, common for recent iOS-first mobile mockups.", noteJa: "iPhone 12〜14系の幅で、最近のiPhone基準のデザインでよく使われます。" },
  { width: 393, kind: "mobile", note: "iPhone 15·16 계열 너비로, 피그마 최신 iPhone 프레임 기준입니다.", noteEn: "iPhone 15 and 16 width, the latest iPhone frame preset in Figma.", noteJa: "iPhone 15・16系の幅で、Figmaの最新iPhoneフレームの基準です。" },
  { width: 412, kind: "mobile", note: "Pixel 등 큰 화면 안드로이드 기기의 CSS 너비입니다.", noteEn: "The CSS width of large-screen Android phones such as Pixel.", noteJa: "Pixelなど大画面Android端末のCSS幅です。" },
  { width: 430, kind: "mobile", note: "iPhone Pro Max·Plus 계열 너비로, 대화면 모바일 대응 시 쓰입니다.", noteEn: "iPhone Pro Max and Plus width, used for large-phone layouts.", noteJa: "iPhone Pro Max・Plus系の幅で、大画面スマホ対応で使います。" },
  { width: 768, kind: "tablet", note: "iPad 세로 화면 너비로, 태블릿 분기점의 대표 기준입니다.", noteEn: "iPad portrait width and the classic tablet breakpoint.", noteJa: "iPad縦向きの幅で、タブレットのブレークポイントの代表的な基準です。" },
  { width: 1024, kind: "tablet", note: "iPad 가로·소형 노트북 너비로, 태블릿과 데스크톱의 경계 기준입니다.", noteEn: "iPad landscape and small-laptop width, the boundary between tablet and desktop.", noteJa: "iPad横向き・小型ノートPCの幅で、タブレットとデスクトップの境目の基準です。" },
  { width: 1280, kind: "desktop", note: "노트북 화면과 콘텐츠 최대 너비로 많이 쓰는 데스크톱 기준입니다.", noteEn: "A common laptop width and content max-width for desktop layouts.", noteJa: "ノートPCの画面やコンテンツの最大幅によく使われるデスクトップの基準です。" },
  { width: 1366, kind: "desktop", note: "보급형 노트북의 대표 해상도 너비입니다.", noteEn: "The typical screen width of budget laptops.", noteJa: "普及帯ノートPCの代表的な解像度の幅です。" },
  { width: 1440, kind: "desktop", note: "맥북·피그마 Desktop 프레임 기본값으로, 데스크톱 시안에서 가장 흔한 기준 중 하나입니다.", noteEn: "MacBook and Figma Desktop frame default, one of the most common desktop mockup widths.", noteJa: "MacBookやFigmaのDesktopフレームの初期値で、デスクトップのデザインカンプで最も一般的な基準のひとつです。" },
  { width: 1536, kind: "desktop", note: "1920 모니터를 윈도우 125% 배율로 볼 때의 실제 CSS 너비입니다.", noteEn: "The real CSS width of a 1920 monitor at 125% Windows scaling.", noteJa: "1920のモニターをWindowsの125%拡大で表示したときの実際のCSS幅です。" },
  { width: 1600, kind: "desktop", note: "와이드 노트북·모니터 대응 시 쓰는 중간 데스크톱 기준입니다.", noteEn: "A mid-size desktop base for wide laptops and monitors.", noteJa: "ワイドなノートPC・モニター対応で使う中間的なデスクトップ基準です。" },
  { width: 1920, kind: "desktop", note: "FHD 모니터 너비로, 국내 데스크톱 시안의 표준 기준입니다.", noteEn: "Full HD monitor width and the standard desktop mockup width in Korea.", noteJa: "フルHDモニターの幅で、デスクトップのデザインカンプの標準的な基準です。" },
  { width: 2560, kind: "desktop", note: "QHD 모니터 너비로, 대형 화면 대응 시안에서 쓰입니다.", noteEn: "QHD monitor width, used for large-screen mockups.", noteJa: "WQHDモニターの幅で、大画面対応のデザインで使われます。" },
];

export const PRESET_WIDTHS = [360, 375, 390, 768, 1024, 1280, 1440, 1920];

export const basePath = (w: number) => `/px-to-vw/${w}.html`;
export const basePathEn = (w: number) => `/en/px-to-vw/${w}.html`;
export const basePathJa = (w: number) => `/ja/px-to-vw/${w}.html`;

export type GuideCategory = "start" | "vw" | "basics";

export interface Guide {
  href: string;
  title: string;
  desc: string;
  category: GuideCategory;
  /** 작성일 (YYYY-MM-DD) */
  date: string;
  /** 크게 고쳐 쓴 날짜 (YYYY-MM-DD) */
  updated?: string;
  /** 글 끝에 연결할 도구 */
  tool: { href: string; label: string };
}

export const GUIDE_CATEGORY: Record<GuideCategory, Record<Lang, string> & { desc: Record<Lang, string> }> = {
  start: { ko: "시작하기", en: "Getting started", ja: "はじめに", desc: { ko: "변환기를 처음 쓴다면 여기부터", en: "New here? Start with these", ja: "初めて使うならここから" } },
  vw: { ko: "VW 실무", en: "Working with vw", ja: "vwの実務", desc: { ko: "시안을 vw로 옮길 때 실제로 부딪히는 문제들", en: "Real problems when turning designs into vw", ja: "デザインをvwに置き換えるときに実際にぶつかる問題" } },
  basics: { ko: "CSS 기초", en: "CSS basics", ja: "CSSの基礎", desc: { ko: "단위와 반응형 설계의 기본 개념", en: "Core concepts of units and responsive design", ja: "単位とレスポンシブ設計の基本" } },
};

const VW_TOOL = { href: "/", label: "PX to VW 변환기" };
const CLAMP_TOOL = { href: "/clamp-generator.html", label: "CSS Clamp 생성기" };
const REM_TOOL = { href: "/px-to-rem.html", label: "PX ↔ REM 변환기" };

export const GUIDES: Record<Lang, Guide[]> = {
  ko: [
    { href: "/how-to-use.html", title: "PX-VW 변환기 사용법", desc: "기준 너비 설정부터 CSS 일괄 변환까지", category: "start", date: "2025-07-13", updated: "2026-10-14", tool: VW_TOOL },
    { href: "/blog-1440px-conversion.html", title: "1440px 시안 VW 변환 실무", desc: "계산 공식과 큰 화면 크기 제한", category: "vw", date: "2025-07-22", updated: "2026-10-15", tool: { href: "/px-to-vw/1440.html", label: "1440px 기준 변환표" } },
    { href: "/blog-mobile-font-responsive.html", title: "모바일 폰트 반응형 계산법", desc: "기준 너비별 VW 공식과 clamp()", category: "vw", date: "2025-07-23", updated: "2026-10-15", tool: CLAMP_TOOL },
    { href: "/blog-clamp-vs-vw.html", title: "clamp() vs VW 차이와 계산법", desc: "기울기·절편 계산과 rem을 섞는 이유", category: "vw", date: "2025-07-21", updated: "2026-10-15", tool: CLAMP_TOOL },
    { href: "/blog-when-not-to-use-vw.html", title: "VW를 쓰면 안 되는 6가지 경우", desc: "보더·폰트·100vw 가로 스크롤 주의사항", category: "vw", date: "2025-07-20", updated: "2026-10-15", tool: VW_TOOL },
    { href: "/blog-vw-accessibility.html", title: "VW 단위와 웹 접근성", desc: "확대·글꼴 설정 문제 해결법", category: "vw", date: "2025-07-24", updated: "2026-10-15", tool: REM_TOOL },
    { href: "/blog-postcss-px-to-viewport.html", title: "postcss-px-to-viewport 설정법", desc: "px를 vw로 자동 변환: Vite 설정·옵션·한계", category: "vw", date: "2026-12-17", tool: { href: "/", label: "PX to VW 변환기" } },
    { href: "/blog-viewport-units.html", title: "CSS 뷰포트 단위 가이드", desc: "vw·vh와 svh·dvh·lvh 차이", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: VW_TOOL },
    { href: "/blog-css-units.html", title: "CSS 단위 가이드", desc: "px·rem·em·%·vw부터 svh·ch·cqi까지", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: REM_TOOL },
    { href: "/blog-responsive-design.html", title: "반응형 웹 디자인 기초", desc: "뷰포트·미디어 쿼리·컨테이너 쿼리·반응형 이미지", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: CLAMP_TOOL },
    { href: "/blog-mobile-first.html", title: "모바일 퍼스트 CSS 실전 가이드", desc: "min-width 작성 순서와 모바일 UI 패턴", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: { href: "/px-to-vw/360.html", label: "360px 기준 변환표" } },
    { href: "/blog-css-best-practices.html", title: "반응형 CSS 단위 모범 사례", desc: "rem·em·vw·clamp 실무 규칙 10가지", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: REM_TOOL },
    { href: "/blog-breakpoints.html", title: "반응형 브레이크포인트 정하는 법", desc: "프레임워크 기본값·기기 너비·자주 하는 실수", category: "basics", date: "2026-12-17", tool: { href: "/screen-sizes.html", label: "기기별 해상도·뷰포트 크기 표" } },
  ],
  en: [
    { href: "/en/how-to-use.html", title: "How to Use the PX to VW Converter", desc: "Base width, batch CSS conversion and SCSS functions", category: "start", date: "2025-07-13", updated: "2026-10-14", tool: { href: "/en/", label: "PX to VW Converter" } },
    { href: "/en/blog-1440px-conversion.html", title: "Convert a 1440px Design to vw", desc: "The formula, plus capping sizes on big screens", category: "vw", date: "2025-07-22", updated: "2026-11-25", tool: { href: "/en/px-to-vw/1440.html", label: "1440px PX to VW table" } },
    { href: "/en/blog-mobile-font-responsive.html", title: "Responsive Font Size on Mobile", desc: "vw formula per mobile width, plus rem-based clamp()", category: "vw", date: "2025-07-23", updated: "2026-11-25", tool: { href: "/en/clamp-generator.html", label: "CSS Clamp Generator" } },
    { href: "/en/blog-clamp-vs-vw.html", title: "clamp() vs vw", desc: "Slope, intercept and why to mix in rem", category: "vw", date: "2025-07-21", updated: "2026-10-15", tool: { href: "/en/clamp-generator.html", label: "CSS Clamp Generator" } },
    { href: "/en/blog-when-not-to-use-vw.html", title: "When NOT to use vw", desc: "6 cases where viewport units backfire", category: "vw", date: "2025-07-20", updated: "2026-10-15", tool: { href: "/en/", label: "PX to VW Converter" } },
    { href: "/en/blog-vw-accessibility.html", title: "vw Units and Accessibility", desc: "Why vw text ignores zoom, and the rem + clamp() fix", category: "vw", date: "2025-07-24", updated: "2026-11-25", tool: { href: "/en/px-to-rem.html", label: "PX ↔ REM Converter" } },
    { href: "/en/blog-postcss-px-to-viewport.html", title: "postcss-px-to-viewport Setup Guide", desc: "Automatic px to vw: Vite setup, options and limits", category: "vw", date: "2026-12-17", tool: { href: "/en/", label: "PX to VW Converter" } },
    { href: "/en/blog-viewport-units.html", title: "Viewport units explained", desc: "vw, vh, vmin, vmax and svh vs dvh vs lvh", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: { href: "/en/", label: "PX to VW Converter" } },
    { href: "/en/blog-css-units.html", title: "CSS Units Guide", desc: "px, rem, em, %, vw, vh, svh, ch and cqi — what each is relative to", category: "basics", date: "2025-07-11", updated: "2026-10-15", tool: { href: "/en/px-to-rem.html", label: "PX ↔ REM Converter" } },
    { href: "/en/blog-responsive-design.html", title: "Responsive Web Design Basics", desc: "Viewport, media & container queries, srcset, clamp()", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/en/clamp-generator.html", label: "CSS Clamp Generator" } },
    { href: "/en/blog-mobile-first.html", title: "Mobile-First CSS: A Practical Guide", desc: "min-width order, menus, tab bars and mobile forms", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/en/px-to-vw/360.html", label: "360px PX to VW table" } },
    { href: "/en/blog-css-best-practices.html", title: "Responsive CSS Unit Best Practices", desc: "10 rules for rem, em, vw and clamp()", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/en/px-to-rem.html", label: "PX ↔ REM Converter" } },
    { href: "/en/blog-breakpoints.html", title: "Responsive Breakpoints", desc: "Framework defaults, device widths and common mistakes", category: "basics", date: "2026-12-17", tool: { href: "/en/screen-sizes.html", label: "Device Screen Sizes chart" } },
  ],
  ja: [
    { href: "/ja/how-to-use.html", title: "PX to VW変換ツールの使い方", desc: "基準幅の設定からCSS一括変換まで", category: "start", date: "2025-07-13", updated: "2026-11-25", tool: { href: "/ja/", label: "PX to VW 変換ツール" } },
    { href: "/ja/blog-1440px-conversion.html", title: "1440pxのデザインをvwに変換する方法", desc: "計算式と大きな画面でのサイズ上限", category: "vw", date: "2025-07-22", updated: "2026-11-25", tool: { href: "/ja/px-to-vw/1440.html", label: "1440px基準の変換表" } },
    { href: "/ja/blog-mobile-font-responsive.html", title: "スマホのフォントサイズ計算方法", desc: "基準幅ごとのvwの式とclamp()", category: "vw", date: "2025-07-23", updated: "2026-11-25", tool: { href: "/ja/clamp-generator.html", label: "CSS Clampジェネレーター" } },
    { href: "/ja/blog-clamp-vs-vw.html", title: "clamp()とvwの違いと計算方法", desc: "傾き・切片の計算とremを混ぜる理由", category: "vw", date: "2025-07-21", updated: "2026-11-25", tool: { href: "/ja/clamp-generator.html", label: "CSS Clampジェネレーター" } },
    { href: "/ja/blog-when-not-to-use-vw.html", title: "vwを使ってはいけない6つのケース", desc: "ボーダー・フォント・100vwの横スクロール", category: "vw", date: "2025-07-20", updated: "2026-11-25", tool: { href: "/ja/", label: "PX to VW 変換ツール" } },
    { href: "/ja/blog-vw-accessibility.html", title: "vw単位とWebアクセシビリティ", desc: "拡大・フォント設定の問題と解決方法", category: "vw", date: "2025-07-24", updated: "2026-11-25", tool: { href: "/ja/px-to-rem.html", label: "PX ↔ REM 変換ツール" } },
    { href: "/ja/blog-postcss-px-to-viewport.html", title: "postcss-px-to-viewportの設定方法", desc: "pxをvwに自動変換：Viteの設定・オプション・限界", category: "vw", date: "2026-12-17", tool: { href: "/ja/", label: "PX to VW 変換ツール" } },
    { href: "/ja/blog-viewport-units.html", title: "CSSビューポート単位の使い方", desc: "vw・vhとsvh・dvh・lvhの違い", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/ja/", label: "PX to VW 変換ツール" } },
    { href: "/ja/blog-css-units.html", title: "CSS単位の違いと使い分け", desc: "px・rem・em・%・vwからsvh・ch・cqiまで", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/ja/px-to-rem.html", label: "PX ↔ REM 変換ツール" } },
    { href: "/ja/blog-responsive-design.html", title: "レスポンシブWebデザインの基本", desc: "viewport・メディアクエリ・コンテナクエリ・srcset", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/ja/clamp-generator.html", label: "CSS Clampジェネレーター" } },
    { href: "/ja/blog-mobile-first.html", title: "モバイルファーストCSS実践ガイド", desc: "min-widthの書き方とモバイルUIパターン", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/ja/px-to-vw/360.html", label: "360px基準の変換表" } },
    { href: "/ja/blog-css-best-practices.html", title: "レスポンシブCSS単位のベストプラクティス", desc: "rem・em・vw・clampの実務ルール10選", category: "basics", date: "2025-07-11", updated: "2026-11-25", tool: { href: "/ja/px-to-rem.html", label: "PX ↔ REM 変換ツール" } },
    { href: "/ja/blog-breakpoints.html", title: "ブレークポイントの決め方", desc: "フレームワークの標準値・デバイス幅・よくある間違い", category: "basics", date: "2026-12-17", tool: { href: "/ja/screen-sizes.html", label: "画面サイズ・ビューポート一覧" } },
  ],
};

export const findGuide = (href: string) => [...GUIDES.ko, ...GUIDES.en, ...GUIDES.ja].find((g) => g.href === href);

/** 변경 이력. ja가 없는 항목은 일본어 페이지에서 영문으로 표시 */
export const CHANGELOG: { version: string; date: string; items: { ko: string; en: string; ja?: string }[] }[] = [
  {
    version: "v3.10.0",
    date: "2026.12.17",
    items: [
      { ko: "기종별 해상도·뷰포트 상세 페이지 28개 추가: 아이폰 18 Pro·17·16·15, 갤럭시 S26·S25·S24, 픽셀 10, 아이패드의 뷰포트 크기·해상도·DPR·px → vw 변환값", en: "28 new per-device viewport pages: iPhone 18 Pro, 17, 16 and 15, Galaxy S26, S25 and S24, Pixel 10 and iPad, each with viewport size, resolution, DPR and px to vw values", ja: "機種別の画面サイズ・ビューポート詳細ページを28機種追加：iPhone 18 Pro・17・16・15、Galaxy S26・S25・S24、Pixel 10、iPadのビューポートサイズ・解像度・DPR・px → vw変換値" },
      { ko: "PX ↔ Tailwind 변환기 추가: px를 Tailwind 클래스·rem으로 변환하고 스페이싱·글자 크기·둥근 모서리·브레이크포인트 표 제공 (v4·v3 차이 포함)", en: "New PX to Tailwind converter: px to Tailwind classes and rem, with spacing, font size, border radius and breakpoint charts (v4 and v3 differences included)", ja: "PX ↔ Tailwind変換ツールを追加：pxをTailwindのクラス・remに変換し、余白・文字サイズ・角丸・ブレークポイントの早見表を掲載（v4とv3の違いを含む）" },
      { ko: "가이드 2편 추가: 반응형 브레이크포인트 정하는 법, postcss-px-to-viewport 설정법", en: "Two new guides: choosing responsive breakpoints, and the postcss-px-to-viewport setup guide", ja: "ガイドを2本追加：ブレークポイントの決め方、postcss-px-to-viewportの設定方法" },
      { ko: "용지 사이즈 개별 페이지의 '한눈에 보기' 카드에 스타일이 적용되지 않던 문제 수정", en: "Fixed the unstyled 'At a glance' cards on the per-size paper pages", ja: "用紙サイズの個別ページで「ひと目でわかるサイズ」のカードにスタイルが適用されていなかった問題を修正" },
    ],
  },
  {
    version: "v3.9.1",
    date: "2026.12.04",
    items: [
      { ko: "AI 검색용 llms.txt 추가: 도구·가이드·변환표 목록을 AI 검색엔진이 읽기 쉽게 정리", en: "Added /llms.txt for AI search engines: a machine-readable index of every tool, guide and conversion table", ja: "AI検索向けのllms.txtを追加：すべてのツール・ガイド・変換表の一覧" },
      { ko: "robots.txt에 AI 크롤러(GPTBot·ClaudeBot·PerplexityBot 등) 허용을 명시", en: "robots.txt now explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others)", ja: "robots.txtにAIクローラー(GPTBot・ClaudeBot・PerplexityBotなど)の許可を明記" },
    ],
  },
  {
    version: "v3.9.0",
    date: "2026.11.25",
    items: [
      { ko: "일본어판 공개: 모든 도구·변환표·용지 사이즈·가이드 11편을 일본어로 제공 (/ja/)", en: "Japanese version launched: every tool, chart, paper size page and all 11 guides in Japanese (/ja/)", ja: "日本語版を公開：すべてのツール・変換表・用紙サイズ・ガイド11本を日本語で提供 (/ja/)" },
      { ko: "상단 언어 버튼을 한국어·English·日本語 선택 메뉴로 변경", en: "The language button is now a menu: Korean, English, Japanese", ja: "言語ボタンを韓国語・English・日本語の選択メニューに変更" },
      { ko: "레거시 도구의 복사 완료 메시지를 언어에 맞게 표시", en: "Copy confirmations in the older tools now match the page language", ja: "旧ツールのコピー完了メッセージをページの言語で表示" },
      { ko: "A3 용지 설명 오류 수정 (A 계열은 모두 1:√2 비율)", en: "Fixed the A3 paper note (all A sizes share the 1:√2 ratio)", ja: "A3用紙の説明の誤りを修正 (A判はすべて1:√2の比率)" },
    ],
  },
  {
    version: "v3.8.0",
    date: "2026.11.25",
    items: [
      { ko: "영문판 완성: 명도 대비·그라데이션·Grid·Flexbox·구분선·그림자 효과·애니메이션·색상 변환·CSS 압축 도구 9개 영문판 추가", en: "English site complete: Contrast Checker, Gradient, Grid, Flexbox, Section Divider, Visual Effects, Animation, Color Converter and CSS Minifier are now in English" },
      { ko: "영문 가이드 6편 추가: 1440px 변환, 모바일 폰트, VW 접근성, 반응형 기초, 모바일 퍼스트, CSS 단위 모범 사례", en: "Six new English guides: 1440px conversion, mobile font sizes, vw accessibility, responsive basics, mobile-first CSS and CSS unit best practices" },
      { ko: "영문 페이지에서 없는 주소로 들어오면 영문 404 페이지 표시", en: "Missing pages under /en/ now show an English 404 page" },
    ],
  },
  {
    version: "v3.7.0",
    date: "2026.11.22",
    items: [
      { ko: "DP·SP ↔ px 변환기 추가: 안드로이드 밀도 버킷별 dp·sp를 픽셀로 변환하고 px → dp·sp 역변환 (영문판 포함)", en: "New DP·SP to PX converter: Android dp and sp to pixels by density bucket with px → dp·sp reverse (English version too)" },
      { ko: "용지 사이즈 개별 페이지 12개 추가: A4·A3·A5·B5·B4·Letter의 픽셀 크기·도련·용도·FAQ (영문판 포함)", en: "New per-size paper pages: A4, A3, A5, B5, B4 and Letter with pixel sizes, bleed, uses and FAQ (English versions too)" },
      { ko: "영문 가이드 2편 추가: 사용 가이드와 CSS 단위 가이드", en: "Two new English guides: How to Use and the CSS units guide" },
      { ko: "비율 계산기·PX→REM 변환기의 제목과 첫 화면을 검색 의도에 맞게 다듬어 클릭률 개선", en: "Tuned the Aspect Ratio and PX to REM pages' titles and first screens for better search click-through" },
    ],
  },
  {
    version: "v3.6.0",
    date: "2026.11.15",
    items: [
      { ko: "픽셀 ↔ cm 변환기 추가: DPI를 정해 px를 cm·mm·인치로, 가로 × 세로 크기 변환, 여권·증명사진 픽셀 크기표", en: "New PX to CM converter: pixels to cm, mm and inches at any DPI, width × height sizes and ID photo sizes in pixels" },
      { ko: "용지 사이즈 표 추가: A4·A3·B5 등 용지 크기를 mm·인치·해상도별 픽셀로 정리", en: "New paper sizes chart: A4, A3, Letter and more in mm, inches and pixels by resolution" },
      { ko: "PT ↔ PX 변환기와 폰트 크기 변환표 추가", en: "New PT to PX converter with a font size chart" },
      { ko: "기기별 해상도·뷰포트 크기 표 추가: 아이폰·갤럭시·픽셀·아이패드·맥북, 브레이크포인트와 모니터 해상도", en: "New device screen sizes chart: iPhone, Galaxy, Pixel, iPad and MacBook viewports, breakpoints and monitor resolutions" },
      { ko: "CSS 색상표 추가: 색상 이름 148개의 HEX·RGB·HSL 코드, 이름·코드 검색과 복사", en: "New CSS color names chart: HEX, RGB and HSL for all 148 named colors, with search and copy" },
    ],
  },
  {
    version: "v3.5.0",
    date: "2026.10.30",
    items: [
      { ko: "명도 대비 검사기를 새 디자인으로 다시 만들고 흰·검은 배경 기준 색상 대비표, 기준을 통과하는 글자색 추천 추가", en: "Contrast Checker rebuilt with a color contrast table on white and black and suggestions for passing text colors" },
      { ko: "명도 대비 검사기의 AAA 기준 설명(4.5:1 → 7:1)과 첫 화면 대비율 표시 오류 수정", en: "Fixed the AAA requirement text (4.5:1 → 7:1) and the wrong initial ratio in the Contrast Checker" },
      { ko: "화면 비율 계산기를 새로 만들고 해상도로 비율 찾기, 주요 화면 비율표, 가로별 세로 크기표, CSS aspect-ratio 설명 추가 (영문판 포함)", en: "Aspect Ratio Calculator rebuilt with ratio-from-resolution, a common ratio table, a height chart and a CSS aspect-ratio guide" },
      { ko: "PX ↔ REM 변환기에 16px 기준 px → rem, rem → px 변환표 추가", en: "PX ↔ REM converter now includes px → rem and rem → px tables for a 16px base" },
    ],
  },
  {
    version: "v3.4.0",
    date: "2026.10.16",
    items: [
      { ko: "CSS 단위 변환기 추가: px를 vw·rem·em·%·pt로 한 번에 변환 (영문판 포함)", en: "New CSS Unit Converter: px to vw, rem, em, % and pt in one place (English version too)" },
      { ko: "기준 너비별 PX → VW 변환표 16개 영문판 추가", en: "All 16 per-base-width PX → VW tables are now available in English" },
      { ko: "사이트맵의 수정일을 페이지별 실제 마지막 수정일로 표시", en: "Sitemap lastmod now reflects each page's real last change" },
      { ko: "같은 애널리틱스 태그가 두 번 로드되던 문제 수정", en: "Fixed the analytics tag being loaded twice" },
    ],
  },
  {
    version: "v3.3.1",
    date: "2026.10.15",
    items: [
      { ko: "가이드 12편 내용 전면 검토·수정: 사실 오류, 오래된 정보, 깨지는 예제 코드 정정", en: "All 12 guides reviewed and corrected: factual errors, outdated info and broken code examples" },
      { ko: "모바일 100vh 문제를 svh·dvh·lvh 기준으로 다시 설명하고 100vw 스크롤바 문제 추가", en: "Mobile 100vh explained with svh, dvh and lvh; 100vw scrollbar issue added" },
      { ko: "모든 clamp() 예제를 rem을 섞은 접근성 기준으로 수정", en: "Every clamp() example now mixes in rem for accessibility" },
      { ko: "모바일 퍼스트·반응형 기초 글 역할 분리, CSS 모범 사례를 단위 규칙 10가지로 재작성", en: "Mobile-first and responsive guides split by role; CSS best practices rewritten as 10 unit rules" },
    ],
  },
  {
    version: "v3.3.0",
    date: "2026.10.14",
    items: [
      { ko: "가이드 글 디자인 전면 개편: 목차, 읽는 시간, 안내 상자, 관련 글, 도구 바로가기", en: "Guide articles redesigned with a table of contents, reading time, callouts, related posts and tool links" },
      { ko: "가이드 목록을 시작하기·VW 실무·CSS 기초로 분류", en: "Guides grouped into Getting started, Working with vw and CSS basics" },
      { ko: "코드 예시가 한 줄로 뭉쳐 보이던 문제 수정", en: "Fixed code examples collapsing onto a single line" },
      { ko: "사용법 가이드를 새 변환기 화면에 맞게 다시 작성", en: "How-to guide rewritten for the new converter" },
      { ko: "사이트 소개·문의·개인정보처리방침·이용약관 페이지도 새 디자인 적용", en: "About, contact, privacy and terms pages moved to the new design" },
    ],
  },
  {
    version: "v3.2.1",
    date: "2026.10.14",
    items: [
      { ko: "새 로고 기반 파비콘·홈 화면 아이콘으로 교체", en: "New favicon and home-screen icons based on the new logo" },
      { ko: "링크 미리보기(OG) 이미지 교체 (2.2MB → 29KB, 1200×630)", en: "New link preview (OG) image (2.2MB → 29KB, 1200×630)" },
    ],
  },
  {
    version: "v3.2.0",
    date: "2026.10.14",
    items: [
      { ko: "PX ↔ EM 변환기를 실시간 변환 방식으로 새로 제작 (CSS 일괄 변환·SCSS em() 함수 포함)", en: "PX ↔ EM converter rebuilt with live conversion, batch CSS and an SCSS em() function" },
      { ko: "Clamp 생성기 재작성: 화면 너비 슬라이더 미리보기, 여러 크기를 CSS 변수로 한 번에 생성", en: "Clamp generator rebuilt: screen-width slider preview and a whole type scale as CSS variables" },
      { ko: "Clamp: 1.0000rem처럼 붙던 불필요한 0 제거, 화면이 커질수록 작아지는 값도 올바르게 생성", en: "Clamp: no more trailing zeros like 1.0000rem, and sizes that shrink on wider screens now work" },
      { ko: "모바일에서 도구 화면이 가로로 넘치던 문제 수정", en: "Fixed tool pages overflowing horizontally on mobile" },
    ],
  },
  {
    version: "v3.1.0",
    date: "2026.10.14",
    items: [
      { ko: "PX ↔ REM, 자간, 행간 도구를 실시간 변환 방식으로 새로 제작", en: "PX ↔ REM, Letter Spacing and Line Height rebuilt with live conversion" },
      { ko: "REM CSS 일괄 변환: @media 유지, 1px 유지, 원래 값 주석 옵션", en: "REM batch CSS: keeps @media and 1px hairlines, optional original-value comments" },
      { ko: "자간: px·피그마 %·포토샵 VA를 동시에 em·px로 보여주고 미리보기 추가", en: "Letter spacing: px, Figma % and Photoshop VA shown as em and px, with a live preview" },
      { ko: "행간: 피그마 % 입력과 문단 미리보기 추가", en: "Line height: Figma % input and paragraph preview" },
      { ko: "자간·행간 소수점 0자리 설정이 적용되지 않던 오류 수정", en: "Fixed 0 decimal places being ignored in letter spacing and line height" },
    ],
  },
  {
    version: "v3.0.0",
    date: "2026.10.14",
    items: [
      { ko: "사이트 전체 디자인 개편 및 Astro 기반으로 전환", en: "Full site redesign, rebuilt on Astro" },
      { ko: "PX ↔ VW 실시간 변환, 기준 너비·소수점 설정 저장", en: "Live PX ↔ VW conversion with saved settings" },
      { ko: "CSS 일괄 변환 개선: @media 유지, 1px 유지, 원래 값 주석", en: "Better batch CSS: keeps @media, 1px hairlines, optional original-value comments" },
      { ko: "기준 너비별 PX → VW 변환표 페이지 추가 (360·375·1440·1920 등)", en: "Per-base-width PX → VW tables (360, 375, 1440, 1920…)" },
      { ko: "소수점 0자리·4~5자리 설정이 적용되지 않던 오류 수정", en: "Fixed decimal places 0, 4 and 5 being ignored" },
    ],
  },
  {
    version: "v2.2.0",
    date: "2026.08.10",
    items: [
      { ko: "PX ↔ EM 변환기 신규 추가", en: "New PX ↔ EM converter" },
      { ko: "자간(Letter Spacing) 변환기 신규 추가 (피그마 %·포토샵 VA 지원)", en: "New Letter Spacing converter (Figma % and Photoshop VA support)" },
      { ko: "행간(Line Height) 계산기 신규 추가", en: "New Line Height calculator" },
      { ko: "영어 버전 공개 (PX↔VW, PX↔REM, CSS Clamp)", en: "English version released (PX↔VW, PX↔REM, CSS Clamp)" },
      { ko: "주요 도구 페이지 FAQ 섹션 추가", en: "FAQ sections added to major tool pages" },
      { ko: "모바일 화면 확대(핀치 줌) 허용 등 접근성 개선", en: "Accessibility improvements, including pinch-zoom on mobile" },
    ],
  },
  {
    version: "v2.1.0",
    date: "2026.04.24",
    items: [
      { ko: "Section Divider Generator 신규 추가", en: "New Section Divider Generator" },
      { ko: "Aspect Ratio Calculator 신규 추가", en: "New Aspect Ratio Calculator" },
      { ko: "CSS Animation Generator 신규 추가", en: "New CSS Animation Generator" },
    ],
  },
  {
    version: "v2.0.0",
    date: "2026.04.24",
    items: [
      { ko: "CSS Grid Generator 신규 추가", en: "New CSS Grid Generator" },
      { ko: "시각적 그리드 설계 및 자동 코드 생성 기능", en: "Visual grid design with automatic code generation" },
    ],
  },
  {
    version: "v1.6.0",
    date: "2026.04.24",
    items: [
      { ko: "WCAG Contrast Checker 신규 추가", en: "New WCAG Contrast Checker" },
      { ko: "웹 접근성을 위한 컬러 대비 자동 검사", en: "Automatic color-contrast checks for web accessibility" },
    ],
  },
  {
    version: "v1.5.0",
    date: "2026.04.24",
    items: [
      { ko: "CSS Flexbox Visualizer 신규 추가", en: "New CSS Flexbox Visualizer" },
      { ko: "레이아웃 속성 시각화 및 자동 코드 생성", en: "Layout property visualization with automatic code generation" },
    ],
  },
  {
    version: "v1.4.0",
    date: "2026.04.24",
    items: [
      { ko: "CSS Gradient Generator 신규 추가", en: "New CSS Gradient Generator" },
      { ko: "컬러 변환기 시각적 컬러피커 기능 강화", en: "Enhanced visual color picker in the color converter" },
      { ko: "CSS 도구(Minifier) 성능 및 UI 개선", en: "CSS Minifier performance and UI improvements" },
    ],
  },
  {
    version: "v1.3.0",
    date: "2026.04.24",
    items: [
      { ko: "색상 변환기 (HEX ↔ RGB ↔ HSL) 추가", en: "Color converter (HEX ↔ RGB ↔ HSL) added" },
      { ko: "CSS Minifier / Formatter 도구 추가", en: "CSS Minifier / Formatter added" },
      { ko: "CSS Clamp 생성기 UI 디자인 전면 개편", en: "CSS Clamp generator UI redesign" },
    ],
  },
  {
    version: "v1.2.0",
    date: "2026.04.23",
    items: [
      { ko: "CSS 스타일 및 시각화 생성기 추가", en: "CSS style and visualization generators added" },
      { ko: "Box Shadow & Text Shadow 생성기", en: "Box Shadow & Text Shadow generator" },
      { ko: "Border-Radius 생성기 (Liquid Shape)", en: "Border-Radius generator (Liquid Shape)" },
      { ko: "글래스모피즘 & 뉴모피즘 생성기", en: "Glassmorphism & Neumorphism generators" },
    ],
  },
  {
    version: "v1.1.0",
    date: "2026.03.23",
    items: [
      { ko: "PX ↔ REM 변환기 및 CSS Clamp 생성기 기능 추가", en: "PX ↔ REM converter and CSS Clamp generator added" },
      { ko: "상단 내비게이션(GNB) 추가 및 보조 도구 사용성 개선", en: "Top navigation (GNB) added, utility usability improved" },
      { ko: "모바일 환경 UI 최적화(가독성 개편 및 vw 적용 확대)", en: "Mobile UI optimization (readability, wider vw usage)" },
    ],
  },
  {
    version: "v1.0.1",
    date: "2026.03.23",
    items: [
      { ko: 'CSS "속성삭제" 체크 시 주석이 포함된 경우 발생하는 변환 오류 수정', en: 'Fixed a conversion error when "Remove property" was checked on CSS containing comments' },
      { ko: "광고 배너 높이 조정", en: "Adjusted ad banner height" },
    ],
  },
  {
    version: "v1.0.0",
    date: "2024.10.01",
    items: [
      { ko: "PX ↔ VW 양방향 변환 기본 기능 출시", en: "Initial release with two-way PX ↔ VW conversion" },
      { ko: "Breakpoints 프리셋 제공 및 CSS 텍스트 일괄 변환 지원", en: "Breakpoint presets and batch CSS conversion" },
    ],
  },
];
