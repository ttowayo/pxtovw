# pxtovw-units

Pixel ↔ relative-unit conversion utilities used by [pxtovw.co.kr](https://pxtovw.co.kr).
Dependency-free TypeScript (compiles to ESM JavaScript).

## Install

```bash
npm install pxtovw-units
```

## Usage

```ts
import {
  pxToVw, vwToPx, pxToRem, remToPx,
  mmToPx, ptToPx, pxToPt, convert, DPIS, A_SERIES, findPaper,
  DENSITY_BUCKETS, dpToPx, pxToDp,
  simplify, RATIOS, nearestCommon,
  buildClamp, sizeAt,
  parseHex, contrast, grade, ratioText,
} from "pxtovw-units";

pxToVw(320, 1920);              // 16.666… (vw)
vwToPx(16.667, 1920);           // ~320 (px)
pxToRem(24, 16);                // 1.5 (rem)
mmToPx(210, 300);               // 2480 (A4 width at 300 DPI)
convert(100, "mm", "px", 96);   // 378
DENSITY_BUCKETS;                // mdpi…xxxhdpi scale table
dpToPx(48, 2);                  // 96
dpToPx(48, DENSITY_BUCKETS[2].scale);
simplify(1920, 1080);           // [16, 9]
findPaper("a4");                // { name: "A4", w: 210, h: 297, … }
```

## API

- `vw.ts` — px ↔ vw / % / rem conversions, viewport widths, CSS unit converter
- `clamp.ts` — CSS `clamp()` fluid-type builder
- `print.ts` — mm/cm/inch/pt ↔ px, DPI conversions, paper-size & ID-photo data
- `density.ts` — Android dp/sp ↔ px density-bucket table
- `ratio.ts` — aspect-ratio simplification and common ratios
- `color.ts` — WCAG contrast helpers

## License

MIT
