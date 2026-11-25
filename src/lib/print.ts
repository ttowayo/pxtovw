// 화면 단위(px)와 인쇄 단위(mm·cm·inch·pt) 변환. DPI(PPI) = 1인치에 들어가는 픽셀 수

import type { Lang } from "../data/site";

export const MM_PER_INCH = 25.4;
export const PT_PER_INCH = 72;

/** 길이 단위. 값은 1단위가 몇 인치인지 */
export const INCH_PER = { cm: 1 / 2.54, mm: 1 / MM_PER_INCH, in: 1, pt: 1 / PT_PER_INCH } as const;
export type LengthUnit = keyof typeof INCH_PER;
export type PrintUnit = "px" | LengthUnit;

export const toInch = (value: number, unit: PrintUnit, dpi: number) => (unit === "px" ? value / dpi : value * INCH_PER[unit]);
export const fromInch = (inch: number, unit: PrintUnit, dpi: number) => (unit === "px" ? inch * dpi : inch / INCH_PER[unit]);

/** 단위 변환. convert(35, "mm", "px", 300) → 413.39 */
export const convert = (value: number, from: PrintUnit, to: PrintUnit, dpi: number) => fromInch(toInch(value, from, dpi), to, dpi);

/** mm → 정수 px (인쇄 파일을 만들 때 쓰는 반올림값) */
export const mmToPx = (mm: number, dpi: number) => Math.round((mm / MM_PER_INCH) * dpi);

/** CSS 기준(96 DPI) pt ↔ px: 1pt = 1/72in, 1px = 1/96in */
export const ptToPx = (pt: number) => (pt * 96) / 72;
export const pxToPt = (px: number) => (px * 72) / 96;

export const DPIS = [72, 96, 150, 300] as const;

/** 언어별 용지 이름 (한국어 이름만 있는 용지는 nameEn·nameJa로 대체) */
export const paperName = (paper: Paper, lang: Lang) =>
  lang === "ja" ? (paper.nameJa ?? paper.nameEn ?? paper.name) : lang === "en" ? (paper.nameEn ?? paper.name) : paper.name;

export interface Paper {
  id: string;
  name: string;
  /** 영문 페이지에서 쓸 이름 (name이 한국어일 때) */
  nameEn?: string;
  /** 일본어 페이지에서 쓸 이름 (name이 한국어일 때) */
  nameJa?: string;
  /** 짧은 변 mm */
  w: number;
  /** 긴 변 mm */
  h: number;
  use?: Record<Lang, string>;
}

export const A_SERIES: Paper[] = [
  { id: "a0", name: "A0", w: 841, h: 1189, use: { ko: "대형 포스터·도면", en: "Large posters, drawings", ja: "大判ポスター・図面" } },
  { id: "a1", name: "A1", w: 594, h: 841, use: { ko: "포스터·도면", en: "Posters, drawings", ja: "ポスター・図面" } },
  { id: "a2", name: "A2", w: 420, h: 594, use: { ko: "포스터·달력", en: "Posters, calendars", ja: "ポスター・カレンダー" } },
  { id: "a3", name: "A3", w: 297, h: 420, use: { ko: "도면·대형 출력물 (A4 두 장)", en: "Drawings, large prints (two A4)", ja: "図面・大きめの印刷物（A4の2倍）" } },
  { id: "a4", name: "A4", w: 210, h: 297, use: { ko: "문서·복사용지 표준", en: "Standard documents", ja: "書類・コピー用紙の標準" } },
  { id: "a5", name: "A5", w: 148, h: 210, use: { ko: "책자·다이어리·전단", en: "Booklets, flyers", ja: "冊子・手帳・チラシ" } },
  { id: "a6", name: "A6", w: 105, h: 148, use: { ko: "엽서·수첩", en: "Postcards, pocket notebooks", ja: "ポストカード・手帳" } },
  { id: "a7", name: "A7", w: 74, h: 105, use: { ko: "소형 카드·메모", en: "Small cards, memos", ja: "小さなカード・メモ" } },
  { id: "a8", name: "A8", w: 52, h: 74, use: { ko: "명함 크기 카드", en: "Card-sized prints", ja: "名刺サイズのカード" } },
];

/** 국내에서 B4·B5로 파는 용지 (JIS B 규격과 같은 크기) */
export const B_SERIES_JIS: Paper[] = [
  { id: "b0", name: "B0", w: 1030, h: 1456 },
  { id: "b1", name: "B1", w: 728, h: 1030 },
  { id: "b2", name: "B2", w: 515, h: 728 },
  { id: "b3", name: "B3", w: 364, h: 515 },
  { id: "b4", name: "B4", w: 257, h: 364, use: { ko: "시험지·도면·신문 광고", en: "Exam sheets, drawings", ja: "試験問題・図面・プリント" } },
  { id: "b5", name: "B5", w: 182, h: 257, use: { ko: "노트·교재·잡지", en: "Notebooks, textbooks", ja: "ノート・教科書・雑誌" } },
  { id: "b6", name: "B6", w: 128, h: 182, use: { ko: "단행본·수첩", en: "Paperbacks, notebooks", ja: "単行本・手帳" } },
];

export const B_SERIES_ISO: Paper[] = [
  { id: "iso-b0", name: "B0", w: 1000, h: 1414 },
  { id: "iso-b1", name: "B1", w: 707, h: 1000 },
  { id: "iso-b2", name: "B2", w: 500, h: 707 },
  { id: "iso-b3", name: "B3", w: 353, h: 500 },
  { id: "iso-b4", name: "B4", w: 250, h: 353 },
  { id: "iso-b5", name: "B5", w: 176, h: 250 },
  { id: "iso-b6", name: "B6", w: 125, h: 176 },
];

export const OTHER_PAPERS: Paper[] = [
  { id: "letter", name: "Letter", w: 215.9, h: 279.4, use: { ko: "미국·캐나다 문서 표준 (8.5 × 11 in)", en: "US and Canada standard (8.5 × 11 in)", ja: "米国・カナダの書類の標準（8.5×11in）" } },
  { id: "legal", name: "Legal", w: 215.9, h: 355.6, use: { ko: "미국 법률 문서 (8.5 × 14 in)", en: "US legal documents (8.5 × 14 in)", ja: "米国の法務書類（8.5×14in）" } },
  { id: "tabloid", name: "Tabloid", w: 279.4, h: 431.8, use: { ko: "미국 타블로이드 (11 × 17 in)", en: "US tabloid (11 × 17 in)", ja: "米国のタブロイド（11×17in）" } },
  { id: "card-kr", name: "명함 (90 × 50)", nameEn: "Business card, Korea (90 × 50)", nameJa: "韓国の名刺（90×50）", w: 50, h: 90, use: { ko: "국내 일반 명함", en: "Korean business card", ja: "韓国で一般的な名刺" } },
  { id: "postcard", name: "엽서 (100 × 148)", nameEn: "Postcard (100 × 148)", nameJa: "はがき（100×148）", w: 100, h: 148, use: { ko: "일반 엽서", en: "Postcard", ja: "はがき・ポストカード" } },
  { id: "photo-4x6", name: "사진 4 × 6", nameEn: "Photo 4 × 6", nameJa: "写真 4×6インチ", w: 101.6, h: 152.4, use: { ko: "일반 인화 사진 (4 × 6 in)", en: "Standard photo print (4 × 6 in)", ja: "一般的な写真プリント（4×6in）" } },
  { id: "photo-5x7", name: "사진 5 × 7", nameEn: "Photo 5 × 7", nameJa: "写真 5×7インチ", w: 127, h: 177.8, use: { ko: "중형 인화 사진 (5 × 7 in)", en: "Medium photo print (5 × 7 in)", ja: "中サイズの写真プリント（5×7in）" } },
  { id: "photo-8x10", name: "사진 8 × 10", nameEn: "Photo 8 × 10", nameJa: "写真 8×10インチ", w: 203.2, h: 254, use: { ko: "대형 인화 사진 (8 × 10 in)", en: "Large photo print (8 × 10 in)", ja: "大きめの写真プリント（8×10in）" } },
];

/** 개별 상세 페이지를 만드는 용지 (국내 기준 JIS B 시리즈 사용) */
export const PAPER_DETAIL_IDS = ["a4", "a3", "a5", "b5", "b4", "letter"] as const;
export type PaperDetailId = (typeof PAPER_DETAIL_IDS)[number];

export const findPaper = (id: string): Paper | undefined =>
  [...A_SERIES, ...B_SERIES_JIS, ...OTHER_PAPERS].find((p) => p.id === id);

/** 국내 증명사진 규격 (가로 × 세로 mm) */
export const ID_PHOTOS: { name: Record<Lang, string>; w: number; h: number }[] = [
  { name: { ko: "여권 사진", en: "Korean passport photo", ja: "パスポート写真（3.5×4.5cm）" }, w: 35, h: 45 },
  { name: { ko: "주민등록증·운전면허증 사진", en: "Korean ID card / driver's license photo", ja: "韓国の住民登録証・運転免許証の写真" }, w: 35, h: 45 },
  { name: { ko: "반명함판 사진", en: "Half business-card size (3 × 4 cm)", ja: "証明写真（3×4cm）" }, w: 30, h: 40 },
  { name: { ko: "증명사진", en: "ID photo (2.5 × 3 cm)", ja: "証明写真（2.5×3cm）" }, w: 25, h: 30 },
  { name: { ko: "명함판 사진", en: "Business-card size photo (5 × 7 cm)", ja: "写真（5×7cm）" }, w: 50, h: 70 },
  { name: { ko: "미국 비자 사진 (2 × 2 in)", en: "US visa photo (2 × 2 in)", ja: "米国ビザ写真（2×2in）" }, w: 50.8, h: 50.8 },
];
