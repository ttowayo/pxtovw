# pxtovw-units

Unit conversion helpers for front-end and design work: **px ↔ vw / rem**, fluid **`clamp()`**, **mm / cm / inch / pt ↔ px** at any DPI, Android **dp / sp**, **aspect ratios** and **WCAG contrast**.

It is the same math that runs [pxtovw.co.kr](https://pxtovw.co.kr/en/), extracted into one small package.

- **Zero dependencies** — plain functions, no runtime, no config
- **TypeScript types included** — written in TypeScript, shipped as ESM
- **Tree-shakeable** — import only the functions you use
- **Works anywhere** — Node 18+, Vite, webpack, Deno, Bun, or straight in the browser

## Install

```bash
npm install pxtovw-units
```

```bash
pnpm add pxtovw-units
yarn add pxtovw-units
```

No build step? Import it from a CDN:

```html
<script type="module">
  import { pxToVw } from "https://cdn.jsdelivr.net/npm/pxtovw-units/+esm";
  console.log(pxToVw(24, 375)); // 6.4
</script>
```

> The package is ESM-only. In CommonJS, use `const { pxToVw } = await import("pxtovw-units")`.

## Quick start

```ts
import { pxToVw, pxToRem, buildClamp, mmToPx, simplify, parseHex, contrast, ratioText } from "pxtovw-units";

pxToVw(24, 375);            // 6.4      → 24px on a 375px mockup is 6.4vw
pxToRem(24, 16);            // 1.5      → 24px is 1.5rem
mmToPx(210, 300);           // 2480     → A4 width at 300 DPI
simplify(1920, 1080);       // [16, 9]

buildClamp({ minVp: 375, maxVp: 1440, minSize: 16, maxSize: 24, root: 16, unit: "rem", decimals: 3 })?.css;
// "clamp(1rem, 0.824rem + 0.751vw, 1.5rem)"

ratioText(contrast(parseHex("#767676")!, parseHex("#fff")!)); // "4.54:1"
```

## What's inside

| Module | What it does | Try it in the browser |
| --- | --- | --- |
| [Viewport & rem](#viewport--rem) | px ↔ vw, px ↔ rem, convert whole CSS strings | [PX to VW converter](https://pxtovw.co.kr/en/) · [PX to REM](https://pxtovw.co.kr/en/px-to-rem.html) |
| [Fluid clamp()](#fluid-clamp) | Build a `clamp()` that scales between two viewport widths | [Clamp generator](https://pxtovw.co.kr/en/clamp-generator.html) |
| [Print & DPI](#print--dpi) | mm / cm / inch / pt ↔ px, paper size data | [PX to CM](https://pxtovw.co.kr/en/px-to-cm.html) · [Paper sizes](https://pxtovw.co.kr/en/paper-size.html) |
| [Android density](#android-density) | dp / sp ↔ px per density bucket | [DP·SP to PX](https://pxtovw.co.kr/en/dp-sp.html) |
| [Aspect ratio](#aspect-ratio) | Simplify a ratio, find the matching common ratio | [Aspect ratio calculator](https://pxtovw.co.kr/en/aspect-ratio.html) |
| [Color contrast](#color-contrast) | WCAG 2.x contrast ratio, grade, nearest passing color | [Contrast checker](https://pxtovw.co.kr/en/contrast-checker.html) |

---

## Viewport & rem

```ts
import { pxToVw, vwToPx, pxToRem, remToPx, fmt } from "pxtovw-units";

pxToVw(320, 1920);            // 16.666666666666664
fmt(pxToVw(320, 1920), 3);    // "16.667"  (rounded, trailing zeros removed)
vwToPx(6.4, 375);             // 24
pxToRem(24, 16);              // 1.5
remToPx(1.5, 16);             // 24
```

| Function | Returns |
| --- | --- |
| `pxToVw(px, base)` | vw value of `px` on a `base`-px-wide viewport |
| `vwToPx(vw, base)` | px value of `vw` on a `base`-px-wide viewport |
| `pxToRem(px, root)` | rem value for a `root` font size (usually 16) |
| `remToPx(rem, root)` | px value for a `root` font size |
| `fmt(n, decimals)` | Rounded string without trailing zeros (`5.00` → `"5"`) |
| `TABLE_PX` | 53 commonly used px values, handy for generating conversion tables |

### Convert a whole stylesheet

`convertCss` rewrites every px value in a CSS string to vw (or back). It works on declarations only, so comments, selectors and `@media` conditions are left untouched.

```ts
import { convertCss } from "pxtovw-units";

convertCss(".card { width: 320px; padding: 24px 16px; border: 1px solid #ddd; }", {
  direction: "px-vw", // or "vw-px"
  base: 1920,         // mockup width
  decimals: 3,
  keepBelow: 1,       // leave 1px borders alone (0 = convert everything)
  comment: true,      // keep the original value as a comment
  onlyChanged: false, // true = drop declarations that were not converted
});
// .card { width: 16.667vw; /* 320px */ padding: 1.25vw 0.833vw; /* 24px 16px */ border: 1px solid #ddd; }
```

Need another unit pair? `convertCssUnits` takes any `from` / `to` and your own formula:

```ts
import { convertCssUnits } from "pxtovw-units";

convertCssUnits("h1 { font-size: 32px; margin: 0 0 24px; }", {
  from: "px",
  to: "rem",
  convert: (n) => n / 16,
  decimals: 4,
  keepBelow: 0,
  comment: false,
  onlyChanged: false,
});
// h1 { font-size: 2rem; margin: 0 0 1.5rem; }
```

## Fluid clamp()

Give it two viewport widths and the size at each one. It returns a `clamp()` that scales linearly between them and stops at both ends.

```ts
import { buildClamp, sizeAt } from "pxtovw-units";

const input = { minVp: 375, maxVp: 1440, minSize: 16, maxSize: 24, root: 16, unit: "rem", decimals: 3 } as const;
const result = buildClamp(input);

result?.css;                 // "clamp(1rem, 0.824rem + 0.751vw, 1.5rem)"
sizeAt(768, input, result!); // 18.95…  → the computed size in px at a 768px viewport
```

| Option | Meaning |
| --- | --- |
| `minVp`, `maxVp` | Viewport widths (px) where scaling starts and ends |
| `minSize`, `maxSize` | Size (px) at `minVp` and at `maxVp` |
| `root` | Root font size used for rem output |
| `unit` | `"rem"` or `"px"` |
| `decimals` | Decimal places in the output |

`buildClamp` returns `null` for invalid input (equal viewport widths, non-finite numbers, `root <= 0`). The result also carries `slope` and `intercept` if you want to do your own math.

## Print & DPI

```ts
import { convert, mmToPx, ptToPx, pxToPt, findPaper, A_SERIES } from "pxtovw-units";

convert(35, "mm", "px", 300);   // 413.38…  → 35mm at 300 DPI
convert(1920, "px", "cm", 96);  // 50.8
mmToPx(210, 300);               // 2480     → rounded, ready for a canvas size
ptToPx(12);                     // 16       → CSS: 1pt = 1/72in, 1px = 1/96in
pxToPt(16);                     // 12

findPaper("a4");                // { id: "a4", name: "A4", w: 210, h: 297, … }
A_SERIES.map((p) => `${p.name}: ${mmToPx(p.w, 300)} × ${mmToPx(p.h, 300)}px`);
// ["A0: 9933 × 14043px", …, "A4: 2480 × 3508px", …]
```

| Export | Description |
| --- | --- |
| `convert(value, from, to, dpi)` | Any of `"px" "mm" "cm" "in" "pt"` to any other |
| `mmToPx(mm, dpi)` | mm to whole pixels |
| `ptToPx(pt)`, `pxToPt(px)` | CSS points ↔ pixels (96 DPI) |
| `toInch`, `fromInch` | The two halves of `convert` |
| `A_SERIES`, `B_SERIES_JIS`, `B_SERIES_ISO`, `OTHER_PAPERS` | Paper sizes in mm (A0–A8, JIS and ISO B, Letter, Legal, Tabloid, photo prints) |
| `findPaper(id)` | Look a paper up by id (`"a4"`, `"b5"`, `"letter"` …) |
| `ID_PHOTOS` | Passport, visa and ID photo sizes in mm |
| `DPIS` | `[72, 96, 150, 300]` |

## Android density

```ts
import { dpToPx, pxToDp, DENSITY_BUCKETS } from "pxtovw-units";

dpToPx(48, 3);    // 144  → a 48dp touch target on xxhdpi
pxToDp(144, 3);   // 48

DENSITY_BUCKETS;
// [{ id: "ldpi", dpi: 120, scale: 0.75 }, { id: "mdpi", dpi: 160, scale: 1 }, { id: "hdpi", dpi: 240, scale: 1.5 },
//  { id: "xhdpi", dpi: 320, scale: 2 }, { id: "xxhdpi", dpi: 480, scale: 3 }, { id: "xxxhdpi", dpi: 640, scale: 4 }]
```

`sp` uses the same formula as `dp` at the default font scale.

## Aspect ratio

```ts
import { simplify, nearestCommon, heightFor, widthFor, paddingPercent } from "pxtovw-units";

simplify(1920, 1080);        // [16, 9]
simplify(1366, 768);         // [683, 384]
nearestCommon(1366, 768);    // { w: 16, h: 9, … }  → within 3% of 16:9
heightFor(1280, 16, 9);      // 720
widthFor(1080, 16, 9);       // 1920
paddingPercent(16, 9);       // 56.25  → the padding-top % trick
```

`RATIOS` lists nine common ratios (9:16, 4:5, 1:1, 4:3, 3:2, 16:10, 16:9, 1.91:1, 21:9) with typical uses and example resolutions.

## Color contrast

WCAG 2.x relative luminance and contrast ratio.

```ts
import { parseHex, toHex, contrast, ratioText, grade, nearestPassing, LEVELS } from "pxtovw-units";

const text = parseHex("#767676")!; // [118, 118, 118]
const bg = parseHex("#fff")!;      // 3-digit hex works too

const ratio = contrast(text, bg);  // 4.542…
ratioText(ratio);                  // "4.54:1"  (floored, so 4.499 never shows as 4.50)
grade(ratio);                      // "AA"      → "AAA" | "AA" | "AA18" (large text only) | "fail"

// #999 fails on white. Find the closest color that passes AA:
toHex(nearestPassing(parseHex("#999999")!, bg, LEVELS.aa)!); // "#767676"
```

| Export | Description |
| --- | --- |
| `parseHex(hex)` | `"#abc"`, `"abc"` or `"#aabbcc"` → `[r, g, b]`, or `null` if invalid |
| `toHex(rgb)` | `[r, g, b]` → `"#RRGGBB"` |
| `luminance(rgb)` | Relative luminance, 0 (black) to 1 (white) |
| `contrast(a, b)` | Contrast ratio, 1 to 21 |
| `ratioText(ratio)` | `"4.54:1"` |
| `grade(ratio)` | `"AAA"`, `"AA"`, `"AA18"` or `"fail"` |
| `nearestPassing(fg, bg, target)` | Closest foreground color (mixed toward black or white) that reaches `target` |
| `rgbToHsl(rgb)` | `[h, s, l]` as integers |
| `LEVELS` | `{ aa: 4.5, aaa: 7, largeAa: 3, largeAaa: 4.5, ui: 3 }` |

---

## Recipes

**Convert a CSS file from px to vw in a build script**

```js
import { readFileSync, writeFileSync } from "node:fs";
import { convertCss } from "pxtovw-units";

const css = readFileSync("src/mobile.css", "utf8");
writeFileSync(
  "dist/mobile.css",
  convertCss(css, { direction: "px-vw", base: 375, decimals: 3, keepBelow: 1, comment: false, onlyChanged: false }),
);
```

**Generate a fluid type scale**

```ts
import { buildClamp } from "pxtovw-units";

const scale = { sm: [14, 16], base: [16, 18], lg: [20, 28], xl: [28, 48] };

for (const [name, [min, max]] of Object.entries(scale)) {
  const { css } = buildClamp({ minVp: 375, maxVp: 1440, minSize: min, maxSize: max, root: 16, unit: "rem", decimals: 3 })!;
  console.log(`--text-${name}: ${css};`);
}
// --text-sm: clamp(0.875rem, 0.831rem + 0.188vw, 1rem);
// --text-base: clamp(1rem, 0.956rem + 0.188vw, 1.125rem);
// --text-lg: clamp(1.25rem, 1.074rem + 0.751vw, 1.75rem);
// --text-xl: clamp(1.75rem, 1.31rem + 1.878vw, 3rem);
```

**Check every color pair in a palette**

```ts
import { parseHex, contrast, grade } from "pxtovw-units";

const pairs = [["#2563eb", "#ffffff"], ["#94a3b8", "#ffffff"]];
for (const [fg, bg] of pairs) {
  console.log(fg, "on", bg, grade(contrast(parseHex(fg)!, parseHex(bg)!)));
}
// #2563eb on #ffffff AA
// #94a3b8 on #ffffff fail
```

## Related

- [pxtovw.co.kr](https://pxtovw.co.kr/en/) — the web tools built on this package ([한국어](https://pxtovw.co.kr/) · [日本語](https://pxtovw.co.kr/ja/))
- [PX to VW tables by base width](https://pxtovw.co.kr/en/px-to-vw/1920.html) — 320 to 2560px
- [Device screen and viewport sizes](https://pxtovw.co.kr/en/screen-sizes.html) — iPhone, Galaxy, Pixel, iPad
- [Source on GitHub](https://github.com/ttowayo/pxtovw/tree/master/packages/pxtovw-units) — issues and pull requests welcome

## License

[MIT](./LICENSE)
