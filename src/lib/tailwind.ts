// Tailwind CSS 기본 테마 값과 px ↔ 클래스 변환
// 값의 출처: tailwindlabs/tailwindcss의 packages/tailwindcss/theme.css (v4 기본 테마), v3 기본 설정
import { fmt } from "./vw";

/** 스페이싱 숫자 1 = 0.25rem (v4의 --spacing) */
export const SPACING_REM = 0.25;

/** v3 기본 스페이싱 스케일에 있던 숫자. v4에서는 0.25 단위의 모든 숫자를 쓸 수 있다 */
const V3_SPACING = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96];

export const SPACING: { key: string; rem: number }[] = [
  { key: "0", rem: 0 },
  { key: "px", rem: 1 / 16 },
  ...V3_SPACING.slice(1).map((n) => ({ key: String(n), rem: n * SPACING_REM })),
];

/** 글자 크기. lh는 기본 행간(rem), null이면 행간 1 */
export const TEXT: { key: string; rem: number; lh: number | null }[] = [
  { key: "xs", rem: 0.75, lh: 1 },
  { key: "sm", rem: 0.875, lh: 1.25 },
  { key: "base", rem: 1, lh: 1.5 },
  { key: "lg", rem: 1.125, lh: 1.75 },
  { key: "xl", rem: 1.25, lh: 1.75 },
  { key: "2xl", rem: 1.5, lh: 2 },
  { key: "3xl", rem: 1.875, lh: 2.25 },
  { key: "4xl", rem: 2.25, lh: 2.5 },
  { key: "5xl", rem: 3, lh: null },
  { key: "6xl", rem: 3.75, lh: null },
  { key: "7xl", rem: 4.5, lh: null },
  { key: "8xl", rem: 6, lh: null },
  { key: "9xl", rem: 8, lh: null },
];

/** 둥근 모서리. v4에서 이름이 한 칸씩 밀렸다 (v3 rounded-sm → v4 rounded-xs) */
export const RADIUS: { v4: string; v3: string | null; rem: number }[] = [
  { v4: "rounded-xs", v3: "rounded-sm", rem: 0.125 },
  { v4: "rounded-sm", v3: "rounded", rem: 0.25 },
  { v4: "rounded-md", v3: "rounded-md", rem: 0.375 },
  { v4: "rounded-lg", v3: "rounded-lg", rem: 0.5 },
  { v4: "rounded-xl", v3: "rounded-xl", rem: 0.75 },
  { v4: "rounded-2xl", v3: "rounded-2xl", rem: 1 },
  { v4: "rounded-3xl", v3: "rounded-3xl", rem: 1.5 },
  { v4: "rounded-4xl", v3: null, rem: 2 },
];

export const BREAKPOINTS: { key: string; rem: number }[] = [
  { key: "sm", rem: 40 },
  { key: "md", rem: 48 },
  { key: "lg", rem: 64 },
  { key: "xl", rem: 80 },
  { key: "2xl", rem: 96 },
];

export const CONTAINERS: { key: string; rem: number }[] = [
  { key: "3xs", rem: 16 },
  { key: "2xs", rem: 18 },
  { key: "xs", rem: 20 },
  { key: "sm", rem: 24 },
  { key: "md", rem: 28 },
  { key: "lg", rem: 32 },
  { key: "xl", rem: 36 },
  { key: "2xl", rem: 42 },
  { key: "3xl", rem: 48 },
  { key: "4xl", rem: 56 },
  { key: "5xl", rem: 64 },
  { key: "6xl", rem: 72 },
  { key: "7xl", rem: 80 },
];

export const LEADING: { key: string; value: string }[] = [
  { key: "none", value: "1" },
  { key: "tight", value: "1.25" },
  { key: "snug", value: "1.375" },
  { key: "normal", value: "1.5" },
  { key: "relaxed", value: "1.625" },
  { key: "loose", value: "2" },
];

export const TRACKING: { key: string; value: string }[] = [
  { key: "tighter", value: "-0.05em" },
  { key: "tight", value: "-0.025em" },
  { key: "normal", value: "0em" },
  { key: "wide", value: "0.025em" },
  { key: "wider", value: "0.05em" },
  { key: "widest", value: "0.1em" },
];

/** 변환기에서 고르는 속성 접두사 */
export const PREFIXES = ["p", "m", "gap", "w", "h", "size", "inset"];

/** 0.25 단위로 딱 떨어지는 숫자인지 (v4에서 클래스로 쓸 수 있는 값) */
const isStep = (n: number) => Number.isInteger(Math.round(n * 4 * 1e6) / 1e6);

/** px에 딱 맞는 스페이싱 클래스. 0.25 단위가 아니면 null (예: 13.5px) */
export function spacingClass(prefix: string, px: number): string | null {
  if (!Number.isFinite(px) || px < 0) return null;
  if (px === 1) return `${prefix}-px`;
  const n = px / 4;
  return isStep(n) ? `${prefix}-${fmt(n, 2)}` : null;
}

/** 대괄호 임의 값 표기 */
export const arbitraryClass = (prefix: string, px: number) => `${prefix}-[${fmt(px, 3)}px]`;

/** 이 숫자가 v3 기본 스케일에 있는지 */
export const inV3Scale = (n: number) => V3_SPACING.includes(n) || n === 0.25;

/** px에 맞는 글자 크기 클래스. 기본 스케일에 없으면 임의 값 */
export function textClass(px: number): string {
  const hit = TEXT.find((t) => Math.abs(t.rem * 16 - px) < 1e-6);
  return hit ? `text-${hit.key}` : `text-[${fmt(px, 3)}px]`;
}
