// IndexNow: 배포된 사이트맵의 URL을 네이버·Bing 등에 한 번에 알립니다 (구글은 IndexNow를 지원하지 않음).
// 사용: 배포가 끝난 뒤  npm run indexnow            → 사이트맵 전체
//                       npm run indexnow -- /a.html /b.html → 지정한 주소만
// 키 파일(public/<KEY>.txt)이 실제 사이트에서 열려야 검색엔진이 요청을 받아들입니다.

const HOST = "pxtovw.co.kr";
const KEY = "771863f8f789c1b878a5fe49a6a0bfba";
const ORIGIN = `https://${HOST}`;
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINTS = ["https://api.indexnow.org/indexnow", "https://searchadvisor.naver.com/indexnow"];

const keyCheck = await fetch(KEY_LOCATION);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`키 파일이 아직 배포되지 않았습니다: ${KEY_LOCATION} (HTTP ${keyCheck.status}). 배포 후 다시 실행하세요.`);
  process.exit(1);
}

let urlList = process.argv.slice(2).map((p) => (p.startsWith("http") ? p : ORIGIN + p));
if (urlList.length === 0) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
console.log(`${urlList.length}개 주소를 보냅니다.`);

for (const endpoint of ENDPOINTS) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    // 200·202면 접수, 403은 키 불일치, 422는 주소가 host와 다름, 429는 너무 잦은 요청
    console.log(`${endpoint} → HTTP ${res.status}`);
  } catch (err) {
    console.log(`${endpoint} → 실패: ${err.message}`);
  }
}
