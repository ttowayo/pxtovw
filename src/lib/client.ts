// 도구 컴포넌트 공용 브라우저 헬퍼

export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** localStorage에서 설정 읽기 (실패해도 빈 객체) */
export function loadPrefs(key: string): Record<string, any> {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

export function savePrefs(key: string, prefs: Record<string, unknown>) {
  try {
    localStorage.setItem(key, JSON.stringify(prefs));
  } catch {}
}

let toastTimer = 0;

/** 클립보드에 복사하고 토스트로 알림. 토스트 문구는 toast 요소의 data-label 사용 */
export function copyText(text: string, toast: HTMLElement | null) {
  if (!text) return;
  navigator.clipboard?.writeText(text).then(() => {
    if (!toast) return;
    toast.textContent = `${toast.dataset.label}: ${text.length > 40 ? text.slice(0, 40) + "…" : text}`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1400);
  });
}

/** 결과 버튼(.vt-result)에 값 표시. 빈 값이면 placeholder를 흐리게 표시 */
export function setResult(btn: HTMLElement, text: string | null, placeholder: string) {
  const v = btn.querySelector(".vt-result-value")!;
  v.textContent = text ?? placeholder;
  v.classList.toggle("is-empty", text === null);
  btn.dataset.value = text ?? "";
}

/** 프리셋 칩의 선택 상태를 현재 값에 맞춤 */
export function syncPresets(root: HTMLElement, value: number) {
  root.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((p) => p.setAttribute("aria-pressed", String(+p.dataset.preset! === value)));
}

/** 숫자 입력값. 비어 있거나 숫자가 아니면 null */
export function num(el: HTMLInputElement): number | null {
  if (el.value.trim() === "") return null;
  const n = parseFloat(el.value);
  return Number.isFinite(n) ? n : null;
}
