import { fmt } from "./vw.js";

export interface ClampInput {
  /** 이 화면 너비(px)부터 크기가 변하기 시작 */
  minVp: number;
  /** 이 화면 너비(px)에서 변화가 끝남 */
  maxVp: number;
  /** minVp에서의 크기(px) */
  minSize: number;
  /** maxVp에서의 크기(px) */
  maxSize: number;
  /** rem 변환 기준 루트 폰트 크기 */
  root: number;
  unit: "rem" | "px";
  decimals: number;
}

export interface ClampResult {
  css: string;
  /** 1px 화면 너비당 크기 변화량 */
  slope: number;
  /** 화면 너비 0일 때의 크기(px) */
  intercept: number;
}

/** 두 화면 너비 사이에서 크기가 선형으로 변하는 clamp() 값을 만든다. 입력이 잘못되면 null */
export function buildClamp(o: ClampInput): ClampResult | null {
  const { minVp, maxVp, minSize, maxSize, root, unit, decimals } = o;
  if (![minVp, maxVp, minSize, maxSize, root].every(Number.isFinite) || minVp === maxVp || root <= 0) return null;

  const slope = (maxSize - minSize) / (maxVp - minVp);
  const intercept = minSize - slope * minVp;
  const size = (px: number) => (unit === "rem" ? fmt(px / root, decimals) : fmt(px, decimals)) + unit;

  // 화면이 커질수록 작아지는 경우(minSize > maxSize)에도 clamp의 최소·최대 순서를 지킴
  const lo = size(Math.min(minSize, maxSize));
  const hi = size(Math.max(minSize, maxSize));

  const vw = fmt(slope * 100, Math.max(decimals, 2)) + "vw";
  const icpt = unit === "rem" ? intercept / root : intercept;
  let preferred: string;
  if (fmt(icpt, decimals) === "0" || fmt(icpt, decimals) === "-0") preferred = vw;
  else if (slope < 0) preferred = `${fmt(icpt, decimals)}${unit} - ${vw.replace(/^-/, "")}`;
  else preferred = `${fmt(icpt, decimals)}${unit} + ${vw}`;
  if (slope === 0) preferred = size(minSize);

  return { css: `clamp(${lo}, ${preferred}, ${hi})`, slope, intercept };
}

/** 특정 화면 너비에서 clamp()가 계산하는 실제 크기(px) */
export function sizeAt(width: number, o: Pick<ClampInput, "minSize" | "maxSize">, r: ClampResult) {
  const lo = Math.min(o.minSize, o.maxSize);
  const hi = Math.max(o.minSize, o.maxSize);
  return Math.min(hi, Math.max(lo, r.intercept + r.slope * width));
}
