/** 숫자를 소수점 자릿수에 맞춰 반올림하고 불필요한 0은 제거 (5.00 → "5") */
export function fmt(n: number, decimals: number): string {
  if (!Number.isFinite(n)) return "";
  const s = n.toFixed(decimals);
  return decimals > 0 ? s.replace(/\.?0+$/, "") : s;
}

export const pxToVw = (px: number, base: number) => (px / base) * 100;
export const vwToPx = (vw: number, base: number) => (vw * base) / 100;

export const pxToRem = (px: number, root: number) => px / root;
export const remToPx = (rem: number, root: number) => rem * root;

export interface UnitCssOptions {
  /** 찾을 단위 (예: "px") */
  from: string;
  /** 바꿀 단위 (예: "vw") */
  to: string;
  convert: (n: number) => number;
  decimals: number;
  /** from이 px일 때, 절댓값이 이 값 이하인 px는 변환하지 않음 (1px 보더 등). 0이면 모두 변환 */
  keepBelow: number;
  /** 변환한 선언 뒤에 원래 값을 주석으로 남김 */
  comment: boolean;
  /** 변환된 선언만 남기고 나머지 선언은 삭제 */
  onlyChanged: boolean;
}

export interface CssOptions extends Omit<UnitCssOptions, "from" | "to" | "convert"> {
  direction: "px-vw" | "vw-px";
  base: number;
}

// 식별자 중간(예: icon-12px, --space-8px)은 건너뛰고, 음수(-12px)는 부호까지 포함
const NUM = String.raw`(?<![\w.\-])(-?\d*\.?\d+)`;

/** 선언 값 안의 단위를 변환. 변환한 값이 없으면 null */
function convertValue(value: string, o: UnitCssOptions): string | null {
  const re = new RegExp(NUM + o.from + String.raw`\b`, "g");
  let changed = false;
  const out = value.replace(re, (m, num: string) => {
    const n = parseFloat(num);
    if (o.from === "px" && o.keepBelow > 0 && Math.abs(n) <= o.keepBelow) return m;
    changed = true;
    return fmt(o.convert(n), o.decimals) + o.to;
  });
  return changed ? out : null;
}

/** CSS 코드 안의 px ↔ vw 값을 일괄 변환 */
export function convertCss(css: string, o: CssOptions): string {
  if (!o.base) return css;
  const toVw = o.direction === "px-vw";
  return convertCssUnits(css, {
    ...o,
    from: toVw ? "px" : "vw",
    to: toVw ? "vw" : "px",
    convert: (n) => (toVw ? pxToVw(n, o.base) : vwToPx(n, o.base)),
  });
}

/**
 * CSS 코드 안의 단위를 일괄 변환.
 * 주석과 @media 등 at-rule 조건부는 그대로 두고, 선언(속성: 값) 단위로 처리한다.
 */
export function convertCssUnits(css: string, o: UnitCssOptions): string {
  // 1 주석 | 2 at-rule 조건부 | 3 구두점 | 4 공백 | 5 그 밖의 텍스트(셀렉터 또는 선언)
  const token = /(\/\*[\s\S]*?\*\/)|(@[^{;]*)|([{};])|(\s+)|((?:[^{};/\s]|\/(?!\*))(?:[^{};/]|\/(?!\*))*)/g;
  const hasBlocks = css.includes("{");
  let out = "";
  let depth = 0;
  let pending: string | null = null; // 다음 ; 뒤에 붙일 원래 값 주석
  let dropSemicolon = false;
  const flush = () => {
    if (pending === null) return;
    const ws = /\s*$/.exec(out)![0];
    out = out.slice(0, out.length - ws.length) + ` /* ${pending} */` + ws;
    pending = null;
  };

  for (const m of css.matchAll(token)) {
    const [whole, comment, atRule, punct, space, text] = m;
    if (comment || atRule || space) {
      out += whole;
    } else if (punct) {
      if (punct === ";") {
        if (dropSemicolon) {
          dropSemicolon = false;
          continue;
        }
        out += ";";
        flush();
      } else {
        flush();
        dropSemicolon = false;
        depth += punct === "{" ? 1 : -1;
        out += punct;
      }
    } else if (text) {
      dropSemicolon = false;
      if (nextSignificant(css, m.index! + text.length) === "{" || !text.includes(":")) {
        out += text; // 셀렉터 등
        continue;
      }
      const converted = convertDeclaration(text, o);
      if (converted) {
        out += converted.text;
        if (o.comment) pending = converted.original;
      } else if (o.onlyChanged && (depth > 0 || !hasBlocks)) {
        dropSemicolon = true; // 변환 대상이 아닌 선언 삭제
      } else {
        out += text;
      }
    }
  }
  flush();

  if (o.onlyChanged) {
    for (let i = 0; i < 3; i++) out = out.replace(/[^{};]*\{\s*\}/g, ""); // 빈 규칙 제거
    out = out
      .replace(/^[ \t]*\n/gm, "") // 삭제로 생긴 빈 줄 정리
      .replace(/([{;])[ \t]{2,}/g, "$1 ")
      .trim();
  }
  return out;
}

/** 위치 i부터 공백과 주석을 건너뛴 다음 글자 */
function nextSignificant(css: string, i: number) {
  while (i < css.length) {
    if (/\s/.test(css[i])) i++;
    else if (css.startsWith("/*", i)) {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 2;
    } else return css[i];
  }
  return "";
}

function convertDeclaration(decl: string, o: UnitCssOptions) {
  const i = decl.indexOf(":");
  const value = decl.slice(i + 1);
  const v = convertValue(value, o);
  if (v === null) return null;
  const trailing = /\s*$/.exec(v)![0];
  return { text: decl.slice(0, i + 1) + v.slice(0, v.length - trailing.length) + trailing, original: value.trim() };
}

/** 변환표에 쓰는 대표 px 값 */
export const TABLE_PX = [
  1, 2, 4, 6, 8, 10, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 30, 32, 36, 40, 44, 48, 50, 56, 60, 64, 72, 80, 90, 96, 100,
  120, 140, 160, 180, 200, 240, 280, 300, 320, 360, 400, 480, 500, 600, 640, 720, 800, 960, 1000, 1200,
];
