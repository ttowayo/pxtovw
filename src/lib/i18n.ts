import { LANGS, LANG_PREFIX, type Alternate, type Lang } from "../data/site";

// 언어별 대응 페이지를 src/pages 파일 존재 여부로 자동으로 찾는다.
// 예: /px-to-rem.html → ko /px-to-rem.html, en /en/px-to-rem.html(있으면), ja /ja/px-to-rem.html(있으면)
const files = new Set(Object.keys(import.meta.glob("../pages/**/*.astro")).map((f) => f.replace(/^\.\.\/pages/, "")));

/** 경로의 언어 접두사를 떼어 공통 키로 ("/en/px-to-rem.html" → "/px-to-rem.html") */
export function langOf(path: string): Lang {
  return LANGS.find((l) => LANG_PREFIX[l] && (path === LANG_PREFIX[l] || path.startsWith(LANG_PREFIX[l] + "/"))) ?? "ko";
}

export function stripLang(path: string) {
  const l = langOf(path);
  return LANG_PREFIX[l] ? path.slice(LANG_PREFIX[l].length) || "/" : path;
}

/** 공통 키가 해당 언어로 존재하는지 (동적 라우트 [param].astro 포함) */
function exists(key: string, lang: Lang) {
  const p = LANG_PREFIX[lang];
  const file = key.endsWith("/") ? `${p}${key}index.astro` : `${p}${key.replace(/\.html$/, "")}.astro`;
  if (files.has(file)) return true;
  // /px-to-vw/1440.html → /px-to-vw/[base].astro
  const dir = file.slice(0, file.lastIndexOf("/") + 1);
  return [...files].some((f) => f.startsWith(dir) && /^\[[^/]+\]\.astro$/.test(f.slice(dir.length)));
}

/** 이 페이지의 언어별 대응 경로 */
export function alternatesOf(path: string): Alternate {
  const key = stripLang(path);
  const out: Alternate = {};
  for (const l of LANGS) if (exists(key, l)) out[l] = LANG_PREFIX[l] + key;
  return out;
}
