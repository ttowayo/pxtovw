// 기기별 화면 해상도와 CSS 뷰포트 크기 (세로 방향 기준)
// 출처를 두 곳 이상 대조했거나, 제조사 공식 해상도와 맞아떨어지는 값만 실었다.
// 출처마다 값이 갈리는 기종(갤럭시 S25·S26 플러스/울트라, Z 플립·폴드 최신 기종, 갤럭시 A 시리즈)은 일부러 뺐다.
// 출처: apple.com 기술 사양, ios-resolution.com, Chrome DevTools·Playwright 기기 목록, AOSP 기기 설정, blisk.io, yesviz.com

/** 값을 확인한 시점 (페이지에 표시) */
export const DEVICES_CHECKED = "2026-11";

export interface Device {
  /** 같은 값을 가진 기종을 한 줄로 묶음. 최신 기종을 앞에 */
  name: string;
  nameEn?: string;
  nameJa?: string;
  /** 출시 연도 (묶음이면 범위) */
  year: string;
  /** 화면 대각선 (인치) */
  inch: string;
  /** 물리 해상도 [가로, 세로] */
  phys: [number, number];
  /** CSS 뷰포트 [가로, 세로] */
  css: [number, number];
  dpr: number;
}

type L10n = { ko: string; en: string; ja: string };

export interface DeviceGroup {
  id: string;
  kind: "phone" | "tablet" | "laptop";
  /** 바로가기 칩에 쓰는 짧은 이름 */
  title: L10n;
  heading: L10n;
  note?: L10n;
  /** 자주 묻는 질문으로 만들 대표 기기 (device는 devices의 name과 같아야 함) */
  faq?: { device: string; label: L10n };
  devices: Device[];
}

export const DEVICE_GROUPS: DeviceGroup[] = [
  {
    id: "iphone",
    kind: "phone",
    title: { ko: "아이폰", en: "iPhone", ja: "iPhone" },
    heading: { ko: "아이폰 해상도·뷰포트 크기", en: "iPhone resolution and viewport sizes", ja: "iPhoneの解像度・ビューポートサイズ" },
    note: {
      ko: "iOS '디스플레이 확대/축소'가 기본값(표준)일 때의 크기입니다. 값이 같은 기종은 한 줄로 묶었습니다.",
      en: "Sizes with iOS Display Zoom set to Default. Models that share the same values are grouped on one row.",
      ja: "iOSの「画面表示の拡大」が「デフォルト」のときのサイズです。値が同じ機種は1行にまとめています。",
    },
    faq: { device: "iPhone 18 Pro · 17 Pro · 17 · 16 Pro", label: { ko: "아이폰 17·17 Pro", en: "iPhone 17 and 17 Pro", ja: "iPhone 17・17 Pro" } },
    devices: [
      { name: "iPhone Duo (펼친 화면)", nameEn: "iPhone Duo (inner display)", nameJa: "iPhone Duo（内側の画面）", year: "2026", inch: "7.6", phys: [1878, 2670], css: [626, 890], dpr: 3 },
      { name: "iPhone Duo (외부 화면)", nameEn: "iPhone Duo (outer display)", nameJa: "iPhone Duo（外側の画面）", year: "2026", inch: "5.4", phys: [1398, 2034], css: [466, 678], dpr: 3 },
      { name: "iPhone 18 Pro Max · 17 Pro Max · 16 Pro Max", year: "2024~2026", inch: "6.9", phys: [1320, 2868], css: [440, 956], dpr: 3 },
      { name: "iPhone 18 Pro · 17 Pro · 17 · 16 Pro", year: "2024~2026", inch: "6.3", phys: [1206, 2622], css: [402, 874], dpr: 3 },
      { name: "iPhone Air", year: "2025", inch: "6.5", phys: [1260, 2736], css: [420, 912], dpr: 3 },
      { name: "iPhone 16 Plus · 15 Pro Max · 15 Plus · 14 Pro Max", year: "2022~2024", inch: "6.7", phys: [1290, 2796], css: [430, 932], dpr: 3 },
      { name: "iPhone 16 · 15 Pro · 15 · 14 Pro", year: "2022~2024", inch: "6.1", phys: [1179, 2556], css: [393, 852], dpr: 3 },
      { name: "iPhone 17e · 16e · 14 · 13 · 13 Pro · 12 · 12 Pro", year: "2020~2026", inch: "6.1", phys: [1170, 2532], css: [390, 844], dpr: 3 },
      { name: "iPhone 14 Plus · 13 Pro Max · 12 Pro Max", year: "2020~2022", inch: "6.7", phys: [1284, 2778], css: [428, 926], dpr: 3 },
      { name: "iPhone 13 mini · 12 mini", year: "2020~2021", inch: "5.4", phys: [1080, 2340], css: [375, 812], dpr: 3 },
      { name: "iPhone 11 Pro Max · XS Max", year: "2018~2019", inch: "6.5", phys: [1242, 2688], css: [414, 896], dpr: 3 },
      { name: "iPhone 11 · XR", year: "2018~2019", inch: "6.1", phys: [828, 1792], css: [414, 896], dpr: 2 },
      { name: "iPhone 11 Pro · XS · X", year: "2017~2019", inch: "5.8", phys: [1125, 2436], css: [375, 812], dpr: 3 },
      { name: "iPhone 8 Plus · 7 Plus · 6s Plus · 6 Plus", year: "2014~2017", inch: "5.5", phys: [1080, 1920], css: [414, 736], dpr: 3 },
      { name: "iPhone SE (2·3세대) · 8 · 7 · 6s · 6", nameEn: "iPhone SE (2nd, 3rd gen) · 8 · 7 · 6s · 6", nameJa: "iPhone SE（第2・第3世代） · 8 · 7 · 6s · 6", year: "2014~2022", inch: "4.7", phys: [750, 1334], css: [375, 667], dpr: 2 },
      { name: "iPhone SE (1세대)", nameEn: "iPhone SE (1st gen)", nameJa: "iPhone SE（第1世代）", year: "2016", inch: "4.0", phys: [640, 1136], css: [320, 568], dpr: 2 },
    ],
  },
  {
    id: "galaxy",
    kind: "phone",
    title: { ko: "갤럭시", en: "Galaxy", ja: "Galaxy" },
    heading: { ko: "갤럭시 해상도·뷰포트 크기", en: "Samsung Galaxy resolution and viewport sizes", ja: "Galaxyの解像度・ビューポートサイズ" },
    note: {
      ko: "출고 기본 설정 기준입니다. 플러스·울트라 모델은 기본 화면 해상도가 FHD+라서 DPR을 그 기준으로 적었고, 설정에서 WQHD+로 올려도 뷰포트 크기는 그대로입니다. 갤럭시 S25·S26의 플러스·울트라와 Z 플립, 최신 Z 폴드는 공개 자료마다 너비가 384px과 412px로 갈려 싣지 않았습니다. 이 기종들은 360~412px 범위로 보고 확인하세요.",
      en: "Factory default settings. Plus and Ultra models ship with the screen resolution set to FHD+, so the DPR is given for that setting; switching to WQHD+ keeps the same viewport size. The S25 and S26 Plus and Ultra models, the Z Flip line and recent Z Fold models are left out because public sources disagree on their width (384px or 412px). Treat those as somewhere in the 360–412px range and test.",
      ja: "工場出荷時の初期設定での値です。Plus・Ultraモデルは画面解像度の初期設定がFHD+のため、DPRはその設定での値を記載しています。設定でWQHD+に上げてもビューポートサイズは変わりません。Galaxy S25・S26のPlus・Ultra、Z Flipシリーズ、最新のZ Foldは公開資料によって幅が384pxと412pxに分かれるため掲載していません。これらの機種は360〜412pxの範囲と考えて実機で確認してください。",
    },
    faq: { device: "Galaxy S26 · S25 · S24", label: { ko: "갤럭시 S25·S26 기본 모델", en: "Galaxy S25 and S26 (base models)", ja: "Galaxy S25・S26（標準モデル）" } },
    devices: [
      { name: "Galaxy S26 · S25 · S24", year: "2024~2026", inch: "6.2~6.3", phys: [1080, 2340], css: [360, 780], dpr: 3 },
      { name: "Galaxy S23 · S22", year: "2022~2023", inch: "6.1", phys: [1080, 2340], css: [360, 780], dpr: 3 },
      { name: "Galaxy S24 Ultra · S24+", year: "2024", inch: "6.7~6.8", phys: [1440, 3120], css: [384, 832], dpr: 2.8125 },
      { name: "Galaxy S23+ · S22+", year: "2022~2023", inch: "6.6", phys: [1080, 2340], css: [384, 832], dpr: 2.8125 },
      { name: "Galaxy S23 Ultra · S22 Ultra", year: "2022~2023", inch: "6.8", phys: [1440, 3088], css: [384, 824], dpr: 2.8125 },
      { name: "Galaxy Z Fold5 (커버 화면)", nameEn: "Galaxy Z Fold5 (cover display)", nameJa: "Galaxy Z Fold5（カバー画面）", year: "2023", inch: "6.2", phys: [904, 2316], css: [344, 882], dpr: 2.625 },
      { name: "Galaxy Z Fold5 (펼친 화면)", nameEn: "Galaxy Z Fold5 (main display)", nameJa: "Galaxy Z Fold5（メイン画面）", year: "2023", inch: "7.6", phys: [1812, 2176], css: [690, 829], dpr: 2.625 },
    ],
  },
  {
    id: "pixel",
    kind: "phone",
    title: { ko: "픽셀", en: "Pixel", ja: "Pixel" },
    heading: { ko: "구글 픽셀 해상도·뷰포트 크기", en: "Google Pixel resolution and viewport sizes", ja: "Google Pixelの解像度・ビューポートサイズ" },
    note: {
      ko: "DPR은 패널의 최대 해상도 기준입니다. Pro 모델은 기본 렌더링 해상도가 더 낮게 설정되어 있지만 뷰포트 크기는 같습니다.",
      en: "DPR is given for the panel's full resolution. Pro models render at a lower resolution by default, but the viewport size is the same.",
      ja: "DPRはパネルの最大解像度での値です。Proモデルは初期設定ではより低い解像度で描画されますが、ビューポートサイズは同じです。",
    },
    devices: [
      { name: "Pixel 10 Pro XL · 9 Pro XL · 8 Pro", year: "2023~2025", inch: "6.7~6.8", phys: [1344, 2992], css: [448, 997], dpr: 3 },
      { name: "Pixel 10 Pro · 9 Pro", year: "2024~2025", inch: "6.3", phys: [1280, 2856], css: [427, 952], dpr: 3 },
      { name: "Pixel 10 · 9 · 9a", year: "2024~2025", inch: "6.3", phys: [1080, 2424], css: [412, 924], dpr: 2.625 },
      { name: "Pixel 8 · 8a · 7 · 7a", year: "2022~2024", inch: "6.1~6.3", phys: [1080, 2400], css: [412, 915], dpr: 2.625 },
      { name: "Pixel 7 Pro", year: "2022", inch: "6.7", phys: [1440, 3120], css: [412, 892], dpr: 3.5 },
    ],
  },
  {
    id: "ipad",
    kind: "tablet",
    title: { ko: "아이패드", en: "iPad", ja: "iPad" },
    heading: { ko: "아이패드 해상도·뷰포트 크기", en: "iPad resolution and viewport sizes", ja: "iPadの解像度・ビューポートサイズ" },
    note: {
      ko: "세로 방향 기준입니다. 가로로 돌리면 두 값이 바뀌고, Split View나 Stage Manager로 창을 나누면 뷰포트는 더 좁아집니다.",
      en: "Portrait orientation. Landscape swaps the two values, and Split View or Stage Manager windows make the viewport narrower.",
      ja: "縦向きでの値です。横向きにすると縦横の値が入れ替わり、Split Viewやステージマネージャでウインドウを分けるとビューポートはさらに狭くなります。",
    },
    faq: { device: "iPad Air 11″ (M2 이후) · iPad (A16)", label: { ko: "아이패드 에어 11", en: "iPad Air 11-inch", ja: "iPad Air 11インチ" } },
    devices: [
      { name: "iPad Pro 13″ (M4·M5)", year: "2024~2025", inch: "13", phys: [2064, 2752], css: [1032, 1376], dpr: 2 },
      { name: "iPad Pro 11″ (M4·M5)", year: "2024~2025", inch: "11", phys: [1668, 2420], css: [834, 1210], dpr: 2 },
      { name: "iPad Air 13″ (M2 이후)", nameEn: "iPad Air 13″ (M2 and later)", nameJa: "iPad Air 13″（M2以降）", year: "2024~", inch: "13", phys: [2048, 2732], css: [1024, 1366], dpr: 2 },
      { name: "iPad Air 11″ (M2 이후) · iPad (A16)", nameEn: "iPad Air 11″ (M2 and later) · iPad (A16)", nameJa: "iPad Air 11″（M2以降） · iPad（A16）", year: "2024~", inch: "11", phys: [1640, 2360], css: [820, 1180], dpr: 2 },
      { name: "iPad 10세대 · iPad Air 4·5", nameEn: "iPad (10th gen) · iPad Air 4, 5", nameJa: "iPad（第10世代） · iPad Air（第4・第5世代）", year: "2020~2022", inch: "10.9", phys: [1640, 2360], css: [820, 1180], dpr: 2 },
      { name: "iPad mini (A17 Pro) · mini 6", year: "2021~2024", inch: "8.3", phys: [1488, 2266], css: [744, 1133], dpr: 2 },
      { name: "iPad Pro 12.9″ (1~6세대)", nameEn: "iPad Pro 12.9″ (1st–6th gen)", nameJa: "iPad Pro 12.9″（第1〜第6世代）", year: "2015~2022", inch: "12.9", phys: [2048, 2732], css: [1024, 1366], dpr: 2 },
      { name: "iPad Pro 11″ (1~4세대)", nameEn: "iPad Pro 11″ (1st–4th gen)", nameJa: "iPad Pro 11″（第1〜第4世代）", year: "2018~2022", inch: "11", phys: [1668, 2388], css: [834, 1194], dpr: 2 },
      { name: "iPad 7·8·9세대", nameEn: "iPad (7th–9th gen)", nameJa: "iPad（第7〜第9世代）", year: "2019~2021", inch: "10.2", phys: [1620, 2160], css: [810, 1080], dpr: 2 },
      { name: "iPad Pro 10.5″ · iPad Air 3", year: "2017~2019", inch: "10.5", phys: [1668, 2224], css: [834, 1112], dpr: 2 },
      { name: "iPad 5·6세대 · iPad Air 1·2 · iPad mini 2~5", nameEn: "iPad (5th, 6th gen) · iPad Air 1, 2 · iPad mini 2–5", nameJa: "iPad（第5・第6世代） · iPad Air 1・2 · iPad mini 2〜5", year: "2013~2019", inch: "7.9~9.7", phys: [1536, 2048], css: [768, 1024], dpr: 2 },
    ],
  },
  {
    id: "macbook",
    kind: "laptop",
    title: { ko: "맥북", en: "MacBook", ja: "MacBook" },
    heading: { ko: "맥북 해상도·기본 화면 크기", en: "MacBook resolution and default screen sizes", ja: "MacBookの解像度・デフォルトの画面サイズ" },
    note: {
      ko: "뷰포트 열은 디스플레이 설정이 기본값일 때의 화면 전체 크기(CSS px)입니다. 실제 뷰포트는 브라우저 창 크기와 도구 막대만큼 더 작습니다.",
      en: "The viewport column is the full screen size in CSS px at the default display setting. The real viewport is smaller by the browser window size and toolbars.",
      ja: "ビューポートの列は、ディスプレイ設定がデフォルトのときの画面全体のサイズ（CSS px）です。実際のビューポートは、ブラウザのウインドウサイズやツールバーの分だけ小さくなります。",
    },
    devices: [
      { name: "MacBook Pro 16″ (2021 이후)", nameEn: "MacBook Pro 16″ (2021 and later)", nameJa: "MacBook Pro 16″（2021年以降）", year: "2021~", inch: "16.2", phys: [3456, 2234], css: [1728, 1117], dpr: 2 },
      { name: "MacBook Pro 14″ (2021 이후)", nameEn: "MacBook Pro 14″ (2021 and later)", nameJa: "MacBook Pro 14″（2021年以降）", year: "2021~", inch: "14.2", phys: [3024, 1964], css: [1512, 982], dpr: 2 },
      { name: "MacBook Air 15″ (M2 이후)", nameEn: "MacBook Air 15″ (M2 and later)", nameJa: "MacBook Air 15″（M2以降）", year: "2023~", inch: "15.3", phys: [2880, 1864], css: [1710, 1107], dpr: 2 },
      { name: "MacBook Air 13″ (M2 이후)", nameEn: "MacBook Air 13″ (M2 and later)", nameJa: "MacBook Air 13″（M2以降）", year: "2022~", inch: "13.6", phys: [2560, 1664], css: [1470, 956], dpr: 2 },
    ],
  },
];

/** 표준 모니터 해상도 (ratio가 없으면 약분한 비율을 표시) */
export const MONITORS: { name: string; w: number; h: number; ratio?: string }[] = [
  { name: "HD (720p)", w: 1280, h: 720 },
  { name: "WXGA", w: 1366, h: 768, ratio: "≈ 16:9" },
  { name: "HD+", w: 1600, h: 900 },
  { name: "FHD (1080p)", w: 1920, h: 1080 },
  { name: "WUXGA", w: 1920, h: 1200, ratio: "16:10" },
  { name: "UWFHD", w: 2560, h: 1080, ratio: "≈ 21:9" },
  { name: "QHD (1440p)", w: 2560, h: 1440 },
  { name: "WQXGA", w: 2560, h: 1600, ratio: "16:10" },
  { name: "UWQHD", w: 3440, h: 1440, ratio: "≈ 21:9" },
  { name: "4K UHD (2160p)", w: 3840, h: 2160 },
  { name: "5K", w: 5120, h: 2880 },
  { name: "8K UHD", w: 7680, h: 4320 },
];
