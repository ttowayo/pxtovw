// PX to VW / DP to PX — Figma plugin sandbox
// https://pxtovw.co.kr

const DENSITIES = [
  { key: "mdpi", label: "mdpi (1x)", scale: 1 },
  { key: "hdpi", label: "hdpi (1.5x)", scale: 1.5 },
  { key: "xhdpi", label: "xhdpi (2x)", scale: 2 },
  { key: "xxhdpi", label: "xxhdpi (3x)", scale: 3 },
  { key: "xxxhdpi", label: "xxxhdpi (4x)", scale: 4 },
];

const round = (n, d = 1000) => Math.round(n * d) / d;
const trimNum = (n) => String(round(n)).replace(/\.?0+$/, "");

function selectionSize() {
  const sel = figma.currentPage.selection[0];
  if (sel && "width" in sel && sel.width > 0) return Math.round(sel.width);
  return null;
}

// 선택된 프레임/그룹 안 또는 페이지에 텍스트 레이어로 결과 삽입
async function insertText(content, x, y) {
  try {
    await figma.loadFontAsync({ family: "Inter", style: "Regular" }).catch(async () => {
      const fonts = await figma.listAvailableFontsAsync();
      const f = fonts.find((f) => f.fontName.style === "Regular") ?? fonts[0];
      if (!f) throw new Error("no font");
      return figma.loadFontAsync(f.fontName);
    });
    const node = figma.createText();
    node.fontName = { family: "Inter", style: "Regular" };
    node.characters = content;
    node.fontSize = 14;
    const parent = figma.currentPage.selection[0] && "appendChild" in figma.currentPage.selection[0]
      ? figma.currentPage.selection[0]
      : figma.currentPage;
    parent.appendChild(node);
    if ("x" in node) {
      node.x = x ?? 0;
      node.y = y ?? 0;
    }
    figma.currentPage.selection = [node];
    figma.viewport.scrollAndZoomIntoView([node]);
    return true;
  } catch (e) {
    figma.notify("텍스트 삽입 실패: " + (e && e.message ? e.message : e));
    return false;
  }
}

figma.ui.onmessage = async (msg) => {
  try {
    switch (msg.type) {
      case "ready": {
        const w = selectionSize();
        figma.ui.postMessage({ type: "setBase", width: w });
        break;
      }
      case "selection-changed": {
        const w = selectionSize();
        figma.ui.postMessage({ type: "setBase", width: w });
        break;
      }
      case "px-to-vw": {
        const px = Number(msg.px);
        const base = Number(msg.base);
        if (!isFinite(px) || !isFinite(base) || base <= 0) {
          figma.ui.postMessage({ type: "error", message: "px와 기준 너비를 올바르게 입력하세요." });
          return;
        }
        const vw = (px / base) * 100;
        figma.ui.postMessage({
          type: "result",
          kind: "vw",
          text: trimNum(vw) + "vw",
          detail: `${px}px ÷ ${base}px × 100`,
          pxText: `${trimNum(px)}px`,
        });
        break;
      }
      case "vw-to-px": {
        const vw = Number(msg.vw);
        const base = Number(msg.base);
        if (!isFinite(vw) || !isFinite(base) || base <= 0) {
          figma.ui.postMessage({ type: "error", message: "vw와 기준 너비를 올바르게 입력하세요." });
          return;
        }
        const px = (vw * base) / 100;
        figma.ui.postMessage({
          type: "result",
          kind: "vw",
          text: trimNum(px) + "px",
          detail: `${vw}vw × ${base}px ÷ 100`,
          pxText: null,
        });
        break;
      }
      case "dp-to-px": {
        const dp = Number(msg.dp);
        const scale = Number(msg.scale);
        if (!isFinite(dp) || dp < 0 || !isFinite(scale) || scale <= 0) {
          figma.ui.postMessage({ type: "error", message: "dp와 밀도를 올바르게 입력하세요." });
          return;
        }
        const px = dp * scale;
        const bucket = DENSITIES.find((d) => d.scale === scale);
        figma.ui.postMessage({
          type: "result",
          kind: "dp",
          text: trimNum(px) + "px",
          detail: `${dp}dp × ${scale} (${bucket ? bucket.key : "custom"})`,
          pxText: null,
        });
        break;
      }
      case "px-to-dp": {
        const px = Number(msg.px);
        const scale = Number(msg.scale);
        if (!isFinite(px) || px < 0 || !isFinite(scale) || scale <= 0) {
          figma.ui.postMessage({ type: "error", message: "px와 밀도를 올바르게 입력하세요." });
          return;
        }
        const dp = px / scale;
        const bucket = DENSITIES.find((d) => d.scale === scale);
        figma.ui.postMessage({
          type: "result",
          kind: "dp",
          text: trimNum(dp) + "dp",
          detail: `${px}px ÷ ${scale} (${bucket ? bucket.key : "custom"})`,
          pxText: null,
        });
        break;
      }
      case "insert": {
        const text = msg.text;
        if (!text) {
          figma.ui.postMessage({ type: "error", message: "삽입할 결과가 없습니다." });
          return;
        }
        const sel = figma.currentPage.selection[0];
        const x = sel && "x" in sel ? sel.x + 16 : 0;
        const y = sel && "y" in sel ? sel.y + 16 : 0;
        await insertText(text, x, y);
        break;
      }
      case "copy": {
        // UI에서 navigator.clipboard 사용 — 여기선 알림만
        figma.notify("클립보드에 복사했습니다");
        break;
      }
      default:
        break;
    }
  } catch (e) {
    figma.ui.postMessage({ type: "error", message: "오류: " + (e && e.message ? e.message : String(e)) });
  }
};

figma.on("selectionchange", () => {
  figma.ui.postMessage({ type: "selection-changed" });
});
