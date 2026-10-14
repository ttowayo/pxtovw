// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pxtovw.co.kr",
  // 기존 URL(px-to-rem.html 등)을 그대로 유지하기 위해 파일 구조 그대로 출력
  build: { format: "preserve" },
  trailingSlash: "ignore",
});
