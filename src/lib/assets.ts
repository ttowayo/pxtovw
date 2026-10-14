// 배포마다 바뀌는 버전 값. public/의 CSS·JS 주소 뒤에 붙여 브라우저가 예전 파일을 쓰지 않게 함
export const ASSET_VERSION = Date.now().toString(36);

export const asset = (path: string) => `${path}?v=${ASSET_VERSION}`;

/** HTML 안의 /js/, /css/ 경로에 버전 붙이기 (기존 도구 페이지 본문용) */
export const versionAssets = (html: string) => html.replace(/((?:src|href)="\/(?:js|css)\/[^"?]+)"/g, `$1?v=${ASSET_VERSION}"`);
