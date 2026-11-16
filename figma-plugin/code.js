// PX to VW·REM·EM — CSS Unit Converter
// https://pxtovw.co.kr
//
// - 선택한 레이어/텍스트의 px 값을 vw·rem·em으로 변환
// - 모바일+데스크톱 텍스트 2개 선택 → clamp() 자동 생성
// - Dev Mode Inspect 패널에서 변환된 CSS 스니펫 제공 (codegen)

const DEFAULT_SETTINGS = { base: 0, root: 16, unit: "vw", decimals: 3, lang: "ko" };

// ---------- 공통 유틸 ----------
function round(n, p) {
  const f = Math.pow(10, p == null ? 4 : p);
  return Math.round(n * f) / f;
}
function trim(n, p) {
  let s = String(round(n, p));
  s = s.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  return s === "-0" || s === "" ? "0" : s;
}
const isContainer = (n) =>
  ["FRAME", "COMPONENT", "COMPONENT_SET", "INSTANCE", "SECTION"].includes(n.type);

// 기준 너비 = 노드가 속한 최상위 아트보드(페이지 직속 프레임)의 width
// 노드 자신이 아트보드면 자기 width
function baseWidthOf(node) {
  if (!node) return null;
  let top = node;
  while (top.parent && top.parent.type !== "PAGE" && top.parent.type !== "DOCUMENT") {
    top = top.parent;
  }
  if ((isContainer(top) || top.type === "GROUP") && isFinite(top.width) && top.width > 0) {
    return Math.round(top.width * 100) / 100;
  }
  return null;
}

const isMixed = (v) => v === figma.mixed;

// ---------- 색상·효과 ----------
const to255 = (v) => Math.round(v * 255);
const hexOf = (c) =>
  "#" + [c.r, c.g, c.b].map((x) => to255(x).toString(16).padStart(2, "0")).join("");
const rgbaOf = (c) =>
  "rgba(" + to255(c.r) + ", " + to255(c.g) + ", " + to255(c.b) + ", " +
  trim(c.a == null ? 1 : c.a, 3) + ")";

function solidColors(paints) {
  const out = [];
  try {
    if (paints && !isMixed(paints)) {
      for (const p of paints) {
        if (p && p.type === "SOLID" && p.visible !== false) out.push(hexOf(p.color));
      }
    }
  } catch (e) { /* fills 없는 타입 */ }
  return out;
}

function shadowsOf(node) {
  const out = [];
  try {
    for (const e of node.effects || []) {
      if (e.visible === false) continue;
      if (e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW") {
        out.push(
          (e.type === "INNER_SHADOW" ? "inset " : "") +
          trim(e.offset.x, 2) + "px " + trim(e.offset.y, 2) + "px " +
          trim(e.radius, 2) + "px" +
          (e.spread ? " " + trim(e.spread, 2) + "px" : "") + " " + rgbaOf(e.color)
        );
      }
    }
  } catch (e) { /* effects 없는 타입 */ }
  return out;
}

// ---------- 명도 대비 (WCAG) ----------
function luminance(hex) {
  const f = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastRatio(fg, bg) {
  const l1 = luminance(fg), l2 = luminance(bg);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
// 상위 노드에서 첫 단색 배경 탐색
function bgOf(node) {
  let p = node.parent;
  while (p && p.type !== "PAGE" && p.type !== "DOCUMENT") {
    const fills = solidColors(p.fills);
    if (fills.length) return fills[0];
    p = p.parent;
  }
  return null;
}

// ---------- 선택 노드 분석 ----------
function analyzeText(node) {
  const t = { fontSize: null, fontSizeMixed: false, family: null, style: null,
    lineHeight: null, letterSpacing: null };
  if (node.type !== "TEXT") return t;

  if (isMixed(node.fontSize)) t.fontSizeMixed = true;
  else t.fontSize = node.fontSize;

  if (!isMixed(node.fontName)) {
    t.family = node.fontName.family;
    t.style = node.fontName.style;
  }

  const lh = node.lineHeight;
  if (lh && !isMixed(lh)) t.lineHeight = { unit: lh.unit, value: lh.value };

  const ls = node.letterSpacing;
  if (ls && !isMixed(ls)) t.letterSpacing = { unit: ls.unit, value: ls.value };

  return t;
}

const BOX_PROPS = [
  ["width", "width", "width"],
  ["height", "height", "height"],
  ["paddingTop", "padding-top", "paddingTop"],
  ["paddingRight", "padding-right", "paddingRight"],
  ["paddingBottom", "padding-bottom", "paddingBottom"],
  ["paddingLeft", "padding-left", "paddingLeft"],
  ["itemSpacing", "gap", "gap"],
  ["cornerRadius", "border-radius", "radius"],
];

function analyzeNode(node) {
  const rows = [];
  for (const [key, css, label] of BOX_PROPS) {
    try {
      const v = node[key];
      if (typeof v === "number" && isFinite(v) && !(key === "cornerRadius" && v === 0)) {
        rows.push({ key, css, label, px: Math.round(v * 100) / 100 });
      }
    } catch (e) { /* 해당 타입에 없는 속성 */ }
  }
  const text = node.type === "TEXT" ? analyzeText(node) : null;
  if (text && text.fontSize != null) {
    rows.push({ key: "fontSize", css: "font-size", label: "font-size", px: text.fontSize });
  }

  const colors = solidColors(node.fills);
  const strokeColors = solidColors(node.strokes);
  let strokeWeight = null;
  try {
    if (typeof node.strokeWeight === "number" && node.strokeWeight > 0) {
      strokeWeight = node.strokeWeight;
    }
  } catch (e) { /* mixed 또는 없음 */ }
  let opacity = null;
  try {
    if (typeof node.opacity === "number" && node.opacity < 1) opacity = round(node.opacity, 3);
  } catch (e) { /* 없음 */ }

  let contrast = null;
  if (node.type === "TEXT" && colors.length) {
    const bg = bgOf(node);
    if (bg) {
      const r = contrastRatio(colors[0], bg);
      contrast = { fg: colors[0], bg, ratio: round(r, 2), aa: r >= 4.5, aaa: r >= 7 };
    }
  }

  return {
    name: node.name,
    type: node.type,
    base: baseWidthOf(node),
    rows,
    text,
    colors,
    strokeColors,
    strokeWeight,
    opacity,
    shadows: shadowsOf(node),
    contrast,
  };
}

// ---------- clamp() 생성 ----------
// 같은 요소의 모바일 시안 텍스트 + 데스크톱 시안 텍스트 2개 선택 시
function buildClamp(a, b, root) {
  const A = { size: a.fontSize, w: a.base };
  const B = { size: b.fontSize, w: b.base };
  if (A.size == null || B.size == null || A.size === B.size) return null;
  if (!isFinite(A.w) || !isFinite(B.w) || !A.w || !B.w || A.w === B.w) return null;

  const min = A.size < B.size ? A : B;
  const max = A.size < B.size ? B : A;
  const slope = (max.size - min.size) / (max.w - min.w); // px / px
  const intercept = min.size - slope * min.w; // px (뷰포트 0에서의 크기)

  const vwPart = slope * 100;
  const remPart = intercept / root;
  let preferred;
  if (Math.abs(remPart) < 0.0001) {
    preferred = trim(vwPart) + "vw";
  } else if (remPart > 0) {
    preferred = trim(remPart) + "rem + " + trim(vwPart) + "vw";
  } else {
    preferred = trim(vwPart) + "vw - " + trim(-remPart) + "rem";
  }
  if (vwPart < 0 && remPart > 0) {
    preferred = trim(remPart) + "rem - " + trim(-vwPart) + "vw";
  }

  return {
    minRem: trim(min.size / root),
    maxRem: trim(max.size / root),
    preferred,
    css: "clamp(" + trim(min.size / root) + "rem, " + preferred + ", " + trim(max.size / root) + "rem)",
    minPx: min.size, maxPx: max.size, minW: min.w, maxW: max.w,
    slope, intercept,
  };
}

// 선택 노드 내부를 재귀 탐색해 타이포·간격·색상 토큰 수집
function scanAll(node) {
  const sizes = {}, spacing = {}, colors = {};
  let total = 0;
  const bump = (obj, key) => { obj[key] = (obj[key] || 0) + 1; };
  (function walk(n) {
    try {
      if (n.type === "TEXT") {
        total++;
        if (!isMixed(n.fontSize)) bump(sizes, Math.round(n.fontSize * 100) / 100);
      }
      if (n.layoutMode && n.layoutMode !== "NONE") {
        for (const v of [n.itemSpacing, n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft]) {
          if (typeof v === "number" && v > 0) bump(spacing, Math.round(v * 100) / 100);
        }
      }
      for (const hex of solidColors(n.fills)) bump(colors, hex);
      if ("children" in n) for (const c of n.children) walk(c);
    } catch (e) { /* 접근 불가 노드 무시 */ }
  })(node);
  const sortNum = (obj) =>
    Object.keys(obj).map((k) => ({ v: k, count: obj[k] })).sort((a, b) => b.count - a.count);
  return {
    total,
    sizes: Object.keys(sizes).map((k) => ({ px: Number(k), count: sizes[k] })).sort((a, b) => a.px - b.px),
    spacing: sortNum(spacing).slice(0, 12),
    colors: sortNum(colors).slice(0, 12),
  };
}

// ---------- CSS 문자열 생성 ----------
const FONT_WEIGHTS = {
  thin: 100, hairline: 100, ultralight: 200, extralight: 200, light: 300,
  regular: 400, normal: 400, book: 400, medium: 500, semibold: 600,
  demibold: 600, bold: 700, extrabold: 800, ultrabold: 800, black: 900, heavy: 900,
};
function weightOf(style) {
  if (!style) return null;
  const s = style.toLowerCase().replace(/[\s-]/g, "");
  for (const k in FONT_WEIGHTS) if (s.includes(k)) return FONT_WEIGHTS[k];
  return null;
}

function lineHeightCss(text) {
  if (!text || !text.lineHeight || !text.fontSize) return null;
  const lh = text.lineHeight;
  if (lh.unit === "AUTO") return "normal";
  if (lh.unit === "PERCENT") return trim(lh.value / 100);
  return trim(lh.value / text.fontSize); // PIXELS → unitless
}

function letterSpacingCss(text) {
  if (!text || !text.letterSpacing || !text.fontSize) return null;
  const ls = text.letterSpacing;
  if (ls.unit === "PERCENT") return trim(ls.value / 100) + "em";
  return trim(ls.value / text.fontSize) + "em";
}

function declsFor(node, root, mode) {
  // mode: "vwrem" | "px"
  const info = analyzeNode(node);
  const base = info.base;
  const decls = [];
  for (const r of info.rows) {
    let val, comment;
    if (mode === "px" || r.key === "fontSize") {
      if (r.key === "fontSize" && mode !== "px") {
        val = trim(r.px / root) + "rem";
      } else {
        val = trim(r.px, 2) + "px";
      }
    } else if (base) {
      val = trim((r.px / base) * 100) + "vw";
      comment = r.px + "px";
    } else {
      val = trim(r.px, 2) + "px";
    }
    decls.push({ prop: r.css, val, comment });
  }
  if (info.text) {
    const t = info.text;
    if (t.family) decls.push({ prop: "font-family", val: "'" + t.family + "'" });
    const w = weightOf(t.style);
    if (w) decls.push({ prop: "font-weight", val: String(w) });
    const lh = lineHeightCss(t);
    if (lh) decls.push({ prop: "line-height", val: lh });
    const ls = letterSpacingCss(t);
    if (ls && ls !== "0em") decls.push({ prop: "letter-spacing", val: ls });
    if (info.colors.length) decls.push({ prop: "color", val: info.colors[0] });
  } else if (info.colors.length) {
    decls.push({ prop: "background", val: info.colors[0] });
  }
  if (info.strokeColors.length && info.strokeWeight) {
    decls.push({ prop: "border", val: trim(info.strokeWeight, 2) + "px solid " + info.strokeColors[0] });
  }
  if (info.shadows.length) decls.push({ prop: "box-shadow", val: info.shadows.join(", ") });
  if (info.opacity != null) decls.push({ prop: "opacity", val: String(info.opacity) });
  return decls;
}

function cssBlock(node, root, mode) {
  const decls = declsFor(node, root, mode);
  if (!decls.length) return "/* 변환할 수치가 없습니다 */";
  const base = baseWidthOf(node);
  const lines = ["/* " + node.name + (base ? " · base " + base + "px" : "") + " */"];
  for (const d of decls) {
    lines.push(d.prop + ": " + d.val + ";" + (d.comment ? " /* " + d.comment + " */" : ""));
  }
  return lines.join("\n");
}

// ---------- Dev Mode codegen ----------
// editorType 체크 없이 등록 — 디자인 에디터에서는 generate가 불리지 않아 무해
try {
  figma.codegen.on("generate", (event) => {
    try {
      const node = event.node;
      const mode = event.language === "css-px" ? "px" : "vwrem";
      return [{
        title: "PX to VW · pxtovw.co.kr",
        language: "CSS",
        code: cssBlock(node, DEFAULT_SETTINGS.root, mode),
      }];
    } catch (e) {
      return [{ title: "PX to VW", language: "CSS", code: "/* error: " + e + " */" }];
    }
  });
} catch (e) { /* codegen 미지원 환경 */ }

// ---------- 디자인 에디터 UI ----------
if (figma.editorType === "figma") {
  figma.showUI(__html__, { width: 360, height: 620, themeColors: true });

  let settings = Object.assign({}, DEFAULT_SETTINGS);
  figma.clientStorage.getAsync("settings").then((s) => {
    if (s && typeof s === "object") settings = Object.assign(settings, s);
    sendState();
  });

  function post(msg) {
    try { figma.ui.postMessage(msg); } catch (e) { /* UI 없음 */ }
  }

  function sendState() {
    const sel = figma.currentPage.selection;
    const root = settings.root || 16;

    if (sel.length === 2 && sel[0].type === "TEXT" && sel[1].type === "TEXT") {
      const a = { fontSize: isMixed(sel[0].fontSize) ? null : sel[0].fontSize, base: baseWidthOf(sel[0]), name: sel[0].name };
      const b = { fontSize: isMixed(sel[1].fontSize) ? null : sel[1].fontSize, base: baseWidthOf(sel[1]), name: sel[1].name };
      post({
        type: "state", kind: "clamp", settings,
        clamp: buildClamp(a, b, root),
        a: { name: a.name, px: a.fontSize, base: a.base },
        b: { name: b.name, px: b.fontSize, base: b.base },
      });
      return;
    }

    if (!sel.length) {
      post({ type: "state", kind: "none", settings });
      return;
    }

    if (sel.length > 1) {
      post({
        type: "state", kind: "multi", settings,
        nodes: sel.slice(0, 12).map((n) => {
          const info = analyzeNode(n);
          info.base = settings.base || info.base;
          return info;
        }),
        extra: sel.length > 12 ? sel.length - 12 : 0,
      });
      return;
    }

    const info = analyzeNode(sel[0]);
    post({
      type: "state", kind: "node", settings,
      node: info,
      base: settings.base || info.base,
    });
  }

  figma.on("selectionchange", sendState);

  figma.ui.onmessage = async (msg) => {
    try {
      switch (msg.type) {
        case "ready":
          sendState();
          break;
        case "settings":
          settings = Object.assign(settings, msg.settings);
          await figma.clientStorage.setAsync("settings", settings);
          sendState();
          break;
        case "copied":
          figma.notify(msg.lang === "en" ? "Copied to clipboard" : "클립보드에 복사했습니다");
          break;
        case "scan": {
          const sel = figma.currentPage.selection[0];
          if (!sel) {
            post({ type: "error", code: "selectFrame" });
            return;
          }
          post({ type: "scan", name: sel.name, scale: scanAll(sel) });
          break;
        }
      }
    } catch (e) {
      post({ type: "error", message: String(e && e.message ? e.message : e) });
    }
  };
}
