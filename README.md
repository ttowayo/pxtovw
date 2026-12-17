# PX to VW — CSS unit converter tools

Free browser tools for turning design mockups into responsive CSS: px to vw, rem and em, fluid `clamp()`, line height, letter spacing, Android dp/sp, paper and screen sizes, and WCAG contrast.

**Live site: [pxtovw.co.kr](https://pxtovw.co.kr/en/)** · [한국어](https://pxtovw.co.kr/) · [English](https://pxtovw.co.kr/en/) · [日本語](https://pxtovw.co.kr/ja/)

반응형 웹 작업에 쓰는 무료 CSS 단위 변환 도구 모음입니다. 시안의 px를 vw·rem·em으로 바꾸고, `clamp()` 값과 기기별 뷰포트 크기, 용지 사이즈, 명도 대비까지 한곳에서 확인할 수 있습니다.

## Tools

| Units | Layout and reference | Style |
| --- | --- | --- |
| [PX ↔ VW](https://pxtovw.co.kr/en/) | [Device screen and viewport sizes](https://pxtovw.co.kr/en/screen-sizes.html) | [Contrast checker](https://pxtovw.co.kr/en/contrast-checker.html) |
| [PX ↔ REM](https://pxtovw.co.kr/en/px-to-rem.html) | [Aspect ratio calculator](https://pxtovw.co.kr/en/aspect-ratio.html) | [CSS color names](https://pxtovw.co.kr/en/color-names.html) |
| [PX ↔ EM](https://pxtovw.co.kr/en/px-to-em.html) | [Paper sizes in px and mm](https://pxtovw.co.kr/en/paper-size.html) | [Color converter](https://pxtovw.co.kr/en/color-converter.html) |
| [Clamp generator](https://pxtovw.co.kr/en/clamp-generator.html) | [Flexbox visualizer](https://pxtovw.co.kr/en/flexbox-visualizer.html) | [Gradient generator](https://pxtovw.co.kr/en/gradient-generator.html) |
| [PX ↔ Tailwind](https://pxtovw.co.kr/en/px-to-tailwind.html) | [CSS Grid generator](https://pxtovw.co.kr/en/grid-generator.html) | [Animation generator](https://pxtovw.co.kr/en/animation-generator.html) |
| [Line height](https://pxtovw.co.kr/en/line-height.html) · [Letter spacing](https://pxtovw.co.kr/en/letter-spacing.html) | [PX to VW tables by base width](https://pxtovw.co.kr/en/px-to-vw/1920.html) | [Section divider generator](https://pxtovw.co.kr/en/divider-generator.html) |
| [PX ↔ CM](https://pxtovw.co.kr/en/px-to-cm.html) · [PT ↔ PX](https://pxtovw.co.kr/en/pt-to-px.html) · [DP·SP ↔ PX](https://pxtovw.co.kr/en/dp-sp.html) | [Guides](https://pxtovw.co.kr/en/guides.html) | [CSS minifier](https://pxtovw.co.kr/en/css-tools.html) |

## What's in this repository

| Path | What it is |
| --- | --- |
| [`src/`](src/) | The website, built with [Astro](https://astro.build/). Pages live in `src/pages` (Korean at the root, English under `en/`, Japanese under `ja/`) |
| [`src/lib/`](src/lib/) | The conversion logic behind the site. The npm package and the Figma plugin use the same formulas |
| [`packages/pxtovw-units/`](packages/pxtovw-units/) | The same logic as a zero-dependency npm package: [`pxtovw-units`](https://www.npmjs.com/package/pxtovw-units) |
| [`figma-plugin/`](figma-plugin/) | A Figma plugin that converts a selected layer to vw, rem, em and dp, with Dev Mode codegen |
| [`worker/`](worker/) | The Cloudflare Workers router that serves the static build |

## Use the conversion logic in your own code

```bash
npm install pxtovw-units
```

```ts
import { pxToVw, buildClamp, convertCss } from "pxtovw-units";

pxToVw(24, 375); // 6.4

buildClamp({ minVp: 375, maxVp: 1440, minSize: 16, maxSize: 24, root: 16, unit: "rem", decimals: 3 })?.css;
// "clamp(1rem, 0.824rem + 0.751vw, 1.5rem)"
```

See the [package README](packages/pxtovw-units/README.md) for the full API.

## Development

Requires the Node.js version in [`.node-version`](.node-version).

```bash
npm install
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve the build locally
```

Tools, guides and the base widths for conversion tables are defined in [`src/data/site.ts`](src/data/site.ts). The header menu, footer, sitemap and `llms.txt` are generated from it, so a new page only needs to be registered there.

## Feedback

Found a wrong value or have an idea for a tool? [Open an issue](https://github.com/ttowayo/pxtovw/issues).
