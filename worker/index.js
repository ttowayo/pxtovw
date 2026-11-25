// Cloudflare Workers 라우터
// 정적 파일(dist/)은 Cloudflare가 직접 응답하고, 파일과 정확히 일치하지 않는 요청만 여기로 옵니다.
// 기존 URL(*.html)을 그대로 유지하기 위해 html_handling은 "none"으로 두고 아래 규칙만 처리합니다.

const CANONICAL_HOST = "pxtovw.co.kr";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // www → 기본 도메인
    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const path = url.pathname;

    // 폴더 주소(/, /en/)는 index.html로
    if (path.endsWith("/")) {
      const res = await asset(env, url, `${path}index.html`);
      if (res) return res;
    } else if (!/\.[a-z0-9]+$/i.test(path)) {
      // 확장자 없는 주소: /en → /en/, /px-to-rem → /px-to-rem.html
      if (await asset(env, url, `${path}/index.html`)) return redirect(url, `${path}/`);
      if (await asset(env, url, `${path}.html`)) return redirect(url, `${path}.html`);
    }

    // 없는 페이지: 404 상태 코드로 404.html 응답 (/en/·/ja/ 아래는 그 언어의 404)
    const lang = path.match(/^\/(en|ja)(\/|$)/)?.[1];
    const notFoundPath = lang ? `/${lang}/404.html` : "/404.html";
    const notFound = await env.ASSETS.fetch(new URL(notFoundPath, url));
    return new Response(notFound.body, { status: 404, headers: notFound.headers });
  },
};

/** 정적 파일이 있으면 그 응답을, 없으면 null */
async function asset(env, url, path) {
  const res = await env.ASSETS.fetch(new URL(path + url.search, url));
  return res.status === 200 ? res : null;
}

function redirect(url, path) {
  return Response.redirect(new URL(path + url.search, url).toString(), 301);
}
