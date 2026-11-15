figma.showUI(__html__, { width: 320, height: 420, themeColors: true });

figma.ui.onmessage = (msg) => {
  if (msg.type === "ready") {
    const sel = figma.currentPage.selection[0];
    if (sel && "width" in sel) figma.ui.postMessage({ type: "selection", width: Math.round(sel.width) });
  }
  if (msg.type === "convert") {
    const { px, base } = msg;
    const vw = base > 0 ? ((px / base) * 100) : null;
    figma.ui.postMessage({
      type: "result",
      px,
      base,
      vw: vw === null ? null : vw,
      vwText: vw === null ? "—" : (Math.round(vw * 1000) / 1000).toString().replace(/\.?0+$/, "") + "vw",
      pct: vw === null ? null : Math.round(vw * 100) / 100,
    });
  }
  if (msg.type === "selection") {
    figma.ui.postMessage({ type: "setBase", width: msg.width });
  }
  if (msg.type === "copy") {
    figma.notify("클립보드에 복사했습니다");
  }
};
