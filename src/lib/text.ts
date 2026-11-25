import type { Lang } from "../data/site";

/** 본문 HTML의 예상 읽는 시간(분). 한국어 약 500자/분, 일본어 약 500자/분, 영어 약 220단어/분 */
export function readMinutes(html: string, lang: Lang) {
  const text = html.replace(/<pre[\s\S]*?<\/pre>/g, "").replace(/<[^>]+>/g, " ");
  const n = lang === "en" ? text.split(/\s+/).filter(Boolean).length / 220 : text.replace(/\s+/g, "").length / 500;
  return Math.max(1, Math.round(n));
}

/** YYYY-MM-DD → "2025년 7월 22일" / "Jul 22, 2025" / "2025年7月22日" */
export function formatDate(d: string, lang: Lang) {
  const [y, m, day] = d.split("-").map(Number);
  if (lang === "ko") return `${y}년 ${m}월 ${day}일`;
  if (lang === "ja") return `${y}年${m}月${day}日`;
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}
