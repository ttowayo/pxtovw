# Figma Community 리스팅 카피

## 이름 (manifest.json과 동일하게)

```
PX to VW·REM·EM — CSS Unit Converter
```

> "px to vw", "px to rem", "css unit converter" 검색 토큰을 전부 포함.
> "Figma to CSS"는 공식 기능명과 겹쳐서 이름에는 사용하지 않음 — 설명문에 키워드로 배치.

---

## 설명문 — English (글로벌 검색용, 권장 메인)

```markdown
**Figma to CSS units, instantly.** Select any layer — get vw, rem, em and dp
conversions based on the actual artboard it sits in. No more typing px into
calculators during handoff.

## What it does

- **Selection → CSS units** — width, height, padding, gap and radius converted
  to vw (artboard width auto-detected), rem, em or dp·sp at any Android density
- **Complete CSS, not just numbers** — colors, box-shadows, borders and opacity
  included, ready to paste. Or switch to Tailwind classes in one click
- **Text done right** — font-size → rem, line-height → unitless,
  letter-spacing % → em, font-family and weight extracted automatically
- **clamp() generator** — select the same text in your mobile and desktop
  frames, get fluid `clamp(min, preferred, max)` with a live viewport preview
- **Design token scan** — extract every font-size, spacing value and color
  inside a frame as `--text-*`, `--space-*`, `--color-*` CSS variables
- **WCAG contrast check** — text vs. parent background, with AA/AAA badge
- **Dev Mode codegen** — converted CSS lives right in the Inspect panel,
  no need to open the plugin
- **Smart hints** — warns when vw will hurt: fonts that can't zoom,
  hairlines that vanish, heights that should be px or vh
- **한국어 / English** UI

From the makers of pxtovw.co.kr — the same conversion logic the site uses.
```

## 설명문 — 한국어

```markdown
**피그마에서 CSS로, 클릭 한 번.** 레이어를 선택하면 해당 아트보드 너비를
기준으로 vw·rem·em·dp로 즉시 변환합니다. 핸드오프 때 계산기에 px를
일일이 입력하던 작업이 사라집니다.

## 기능

- **선택 → 단위 변환** — width·height·padding·gap·radius를 vw(기준 너비
  자동 감지)·rem·em·dp·sp(밀도별)로 변환
- **숫자만이 아니라 완성형 CSS** — 색상·그림자·보더·투명도까지 포함해
  바로 붙여넣기 가능. Tailwind 클래스 출력 지원
- **텍스트 전용 변환** — font-size → rem, 행간 → unitless,
  피그마 자간 % → em, font-family·weight 자동 추출
- **clamp() 자동 생성** — 모바일 시안과 데스크톱 시안의 같은 텍스트를
  선택하면 유동 폰트 clamp() 생성, 뷰포트 미리보기 슬라이더 포함
- **디자인 토큰 추출** — 프레임 안의 모든 font-size·간격·색상을
  `--text-*`·`--space-*`·`--color-*` CSS 변수로 정리
- **WCAG 명도 대비** — 텍스트와 배경의 대비율과 AA/AAA 배지 자동 표시
- **Dev Mode 지원** — Inspect 패널에서 플러그인을 열지 않고도
  변환된 CSS 확인
- **전문가 힌트** — 확대가 안 되는 vw 폰트, 사라지는 얇은 선,
  vw보다 px·vh가 나은 세로 크기 등 상황별 주의점 안내
- **한국어 / English** UI 전환

pxtovw.co.kr에서 쓰는 것과 동일한 변환 로직을 사용합니다.
```

---

## 검색 태그 (설명문에 자연스럽게 녹아 있음)

```
css, px to vw, px to rem, unit converter, figma to css, clamp,
handoff, dev mode, design tokens, tailwind, dp, sp,
letter-spacing, line-height, contrast, 자간, 행간, 단위 변환
```

## 카테고리

```
Design → Code / Developer tools
```

---

## 스크린샷 구성안 (3~4장, 커버 다음에 노출)

1. **메인 변환** — 텍스트 선택 → 변환 테이블 + 대비 배지 + 완성형 CSS 블록
   (지금 스크린샷처럼, 경고 힌트도 보이게)
2. **clamp() 생성** — 모바일/데스크톱 텍스트 2개 선택 → 결과 + 슬라이더
3. **토큰 스캔** — 프레임 선택 → 폰트/간격/색상 3개 섹션 + "CSS 변수로 복사"
4. **Dev Mode** — Inspect 패널에서 codegen 언어 선택한 화면
   (이게 "플러그인을 열지 않고도 쓴다"는 가장 강한 증거)

---

## 에셋 파일

| 파일 | 용도 | 상태 |
|---|---|---|
| `assets/cover.png` | 커버 이미지 | 준비됨 — 1920×960 (원본 cover.svg는 2:1 비율로 수정됨, PNG 재생성 시 sharp 사용) |
| `assets/icon.png` | 플러그인 아이콘 | 준비됨 — 128×128 |
| `assets/screenshot-*.png` | 스크린샷 4장 | 준비됨 — 1~3은 영어 헤드라인 + 한글 부제·KO UI, `screenshot-4-en.png`는 EN UI (리스팅 첫 장으로 추천) |

Figma Community는 리스팅이 전 세계 하나라 언어별 에셋 업로드가 없다. "영어 메인 + 한글 서브" 구성이 지금 방식이며 관행과도 같다.

커버는 배경색·문구를 Figma에서 바로 수정할 수 있도록 텍스트 레이어로 되어 있습니다.
한국어 폰트가 없으면 Malgun Gothic 계열로 교체하세요.

---

## 게시 체크리스트

- [ ] manifest `id`를 Figma가 부여한 실제 ID로 교체
- [ ] 커버 PNG (1920×960)
- [ ] 아이콘 PNG (128×128)
- [ ] 스크린샷 3~4장 (실제 디자인 파일에서 촬영)
- [ ] 설명문: English 메인 + 한국어 병기 권장 (글로벌 검색 + 국내 사용자)
- [ ] Support contact 이메일 (GitHub repo 링크 있으면 함께)
