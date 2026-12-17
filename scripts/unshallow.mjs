// 빌드 전에 git 기록 전체를 받아온다.
// Cloudflare 자동 배포는 최신 커밋만 얕게 복제하므로, 그대로 빌드하면
// sitemap.xml의 lastmod(파일별 마지막 커밋 날짜)가 전부 같은 날짜가 된다.
// 로컬처럼 기록이 이미 다 있으면 아무 일도 하지 않고, 실패해도 빌드는 계속한다.
import { execSync } from "node:child_process";

const PUBLIC_REPO = "https://github.com/ttowayo/pxtovw.git";

function git(args) {
  return execSync(`git ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function tryGit(args) {
  try {
    git(args);
    return true;
  } catch (e) {
    const msg = String(e.stderr || e.message || "").trim().split("\n").slice(-2).join(" / ");
    console.log(`[unshallow] 실패: git ${args} → ${msg}`);
    return false;
  }
}

function commitCount() {
  try {
    return git("rev-list --count HEAD");
  } catch {
    return "?";
  }
}

let shallow = "";
try {
  shallow = git("rev-parse --is-shallow-repository");
} catch {
  console.log("[unshallow] git 저장소가 아니라 건너뜀 (sitemap lastmod는 기본값 사용)");
  process.exit(0);
}

if (shallow !== "true") {
  console.log(`[unshallow] 기록이 이미 전부 있음 (커밋 ${commitCount()}개)`);
  process.exit(0);
}

console.log(`[unshallow] 얕은 복제본 (커밋 ${commitCount()}개) → 전체 기록을 받아옴`);
// 빌드 환경의 origin에 인증 정보가 없을 수 있어, 실패하면 공개 저장소 주소로 다시 시도
const ok = tryGit("fetch --unshallow --no-tags --quiet origin") || tryGit(`fetch --unshallow --no-tags --quiet ${PUBLIC_REPO}`);
console.log(ok ? `[unshallow] 완료 (커밋 ${commitCount()}개)` : "[unshallow] 기록을 받아오지 못함. sitemap lastmod가 부정확할 수 있음");
