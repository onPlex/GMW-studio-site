# 고마워.Studio 웹사이트

고마워.Studio를 Unreal Engine 5와 Unity로 자체 타이틀을 개발하는 게임 스튜디오로 소개하는 정적 원페이지 웹사이트입니다. XR·AR·실시간 3D 제작 실적과 교육 이력은 게임 개발을 뒷받침하는 기술 트랙레코드로 함께 보여줍니다.

페이지 순서: 첫 화면 → 게임 라인업(`#games`) → 스튜디오 소개(`#about`) → 실시간 3D·XR 트랙레코드와 교육 이력(`#works`, `#training`) → 문의(`#contact`).
내비게이션은 `Games / About / Tech & Works / Contact`입니다. 예전 앵커 `#company`, `#capability`는 `#about` 안의 빈 앵커로, `#training`은 `#works` 안의 교육 블록으로 남겨 기존 링크가 계속 동작합니다.

## 파일 구성

- `index.html`: 메인 홈페이지(게임 라인업, 게임 상세 모달, 스튜디오 소개, XR 프로젝트, 교육 이력, 문의)
- `theme.html`을 직접 열면 심볼 크기, 배경 대비와 적용 예시, 색상표를 확인할 수 있습니다. 이 가이드는 Vercel 배포에서 제외합니다.
- `styles.css`에서 색상, 글꼴, 반응형 레이아웃을 관리합니다.
- `privacy/`와 `support/`는 〈위대한 그녀〉 모바일판의 개인정보처리방침과 고객지원 페이지(한국어·영어·일본어)입니다. App Store 등록 정보와 게임 설정 화면에서 이 주소를 엽니다. 모바일판 공개 전까지 첫 화면에서 링크하지 않고 `noindex`로 둡니다. 주소를 바꾸거나 지우면 게임 안의 링크가 끊깁니다.
- `script.js`는 한국어·영어 문구, 키 비주얼 전환, 모바일 메뉴, 게임 상세 모달, 문의 제목, 프로젝트 필터와 더 보기를 관리합니다.
- `assets/brand/`에는 회사에서 제공한 심볼을 웹에 맞게 변환한 PNG, WebP와 파비콘을 둡니다.
- `assets/logo-mark-2048.png`는 공유 이미지에 사용한 고해상도 로고 원본입니다.
- `assets/og-image.png`는 링크 공유용 이미지입니다. 운영 도메인이 바뀌면 `index.html`의 `og:image` 절대 주소도 함께 변경합니다.
- `assets/portfolio/`: 프로젝트 대표 이미지와 Notion 출처 기록
- `assets/games/`에 위대한 그녀 타이틀 로고와 복도 배경, 홈페이지용 계단 일러스트, ABYSSCALA와 PENTRAYAL 키 아트를 둡니다. 캐릭터는 실루엣이나 심볼로만 표시합니다.

## 웹 브랜딩

- 헤더와 푸터에서는 `Symbol.png`를 변환한 `symbol.png`를 회사명과 함께 사용합니다. 소개 영역의 `symbol-large.webp`는 `Symbol_2048.png`를 1,024px로 줄인 파일입니다. 크기가 작은 섹션 제목의 세 방향 장식은 `index.html`의 `#i-axis`가 담당합니다.
- 첫 화면의 계단 그림은 ‘위대한 그녀’에 나오는 108계단을 모티프로 새로 제작한 홈페이지용 일러스트입니다. 700px 이하에서는 `great-her-hill-small.webp`를 내려받고 큰 화면에서는 `great-her-hill.webp`를 사용합니다. 이미지 전환은 양쪽 화살표와 좌우 스와이프로 가능합니다.
- `assets/fonts/gomawo-ui.woff2`는 [Pretendard v1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9) 가변 글꼴에서 웹사이트에 필요한 글자를 추려 이름을 바꾼 파일입니다. 저작권은 Kil Hyung-jin에게 있으며 [SIL Open Font License 1.1](assets/fonts/LICENSE.txt)을 함께 배포합니다. 이 파일에 포함되지 않은 글자는 운영체제의 한글 글꼴로 표시됩니다.

## 로컬 확인

```bash
python -m http.server 5173
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

Mac에서 `python` 명령이 없으면 다음을 사용합니다.

```bash
python3 -m http.server 5173
```

## 게임 카드 관리

- 문구는 `script.js`의 `translations.ko` / `translations.en`에서 `games.*`, `game.*` 키를 수정합니다. `index.html`의 같은 `data-i18n` 요소 기본 문구도 함께 맞춰 둡니다.
- 게임 제목(위대한 그녀, ABYSSCALA, PENTRAYAL)은 번역하지 않고 그대로 씁니다. 공식 영문 타이틀이 확정되면 그때 반영합니다.
- 공개 승인된 이미지는 `assets/games/`에 WebP로 넣고, `index.html`의 게임 카드와 상세 모달에서 `.game-picture`의 `src`, `width`, `height`를 맞춥니다.
- `abysscala-key.webp`와 `pentrayal-key.webp`는 각각 1600×700, 150KB 이하입니다. 파일 이름을 바꿀 때 첫 화면의 해당 `[data-scene]`도 확인합니다. 이미지와 게임 링크의 식별자는 `data-scene`과 `data-caption`이 일치해야 합니다.
- 플랫폼 표시는 세 게임 모두 Steam만 씁니다. 아이콘은 `index.html` 상단 SVG 심볼(`#icon-steam`, Valve 로고 원형 그대로 단색)을 재사용하고, 푸터에 Valve 상표 고지를 둡니다. 스토어 페이지가 열리기 전에는 링크를 걸지 않습니다.
- 공개 승인 전에는 다른 플랫폼, 출시 순서·일정, 스토어 링크, 데모·트레일러 버튼, 개발 이미지, 기획·캐릭터 자료를 화면·정적 자산·소스 주석·메타데이터 어디에도 넣지 않습니다. CSS로 숨기는 방식도 쓰지 않습니다.

- 세 게임 카드는 같은 항목을 갖춥니다: 이미지 영역, 개발 단계, 플랫폼, 서브 장르·엔진(`game.*.kicker`), 소개(`game.*.intro`), 키워드 3개(`game.*.tag1~3`), `상세 보기`와 `퍼블리싱·협업 문의` 버튼.
- `상세 보기`는 `index.html` 아래쪽의 `<dialog id="dialog-…">`를 엽니다. 스크린샷이나 개발 소식을 공개할 때 이 모달에 추가합니다.
- `퍼블리싱·협업 문의`는 `data-inquiry-game` 값으로 문의 섹션의 첫 번째 메일 링크 제목에 게임 이름을 채웁니다. 메일 주소는 `script.js`의 `contactEmail`과 `index.html`의 연락처 두 곳에 있습니다.
- Steam 스토어 페이지가 열리면 `Steam 출시 예정` 배지를 스토어 링크(찜하기)로 바꾸고 버튼 맨 앞에 둡니다.

### XR 프로젝트 카드

- 대표 4건(`is-featured`)만 먼저 보이고 나머지(`is-extra`)는 `더 보기`로 펼칩니다. 필터를 고르면 자동으로 펼쳐집니다.
- 대표작 뒤의 카드는 최신순으로 두고, 번호(`work-number`)는 화면 순서대로 매깁니다. 대표작을 바꾸면 클래스와 번호, `works.more`의 개수를 함께 고칩니다.

## Notion 기준 프로젝트 반영

공개 Notion 페이지의 프로젝트 표를 기준으로 10개 프로젝트를 정리했습니다.
상세 대조 결과는 `assets/portfolio/REFERENCE-AUDIT.md`에 기록했습니다.

- It 닿음
- REDSUN: wonderland
- 베놈 라스트 댄스 [성수 팝업 스토어]
- Protoverse
- 라라부(Lalaboo) XR 스튜디오
- 서동 SEODONG [익산시 공식 버튜버]
- The Rite of Passage
- XRt Street ENTROPY
- FLY AWAY
- MetaverseOpera

## 강의경력 반영

Notion의 강의경력 Google Sheet 기준으로 다음 요약을 사이트에 반영했습니다.

- 등록 과정: 29개
- 등록 시간: 4,286시간
- 기간: 2020년-2026년
- 포함 분야: Unity, Unreal Engine, XR, Hololens2, AR Foundation, Flutter, SQL
- 주요 기관: 연세대학교, 한국콘텐츠진흥원, 서울문화재단, NIPA, SBA SeSAC, 현대중공업, 충북글로벌게임센터, 대구콘텐츠비즈니스센터

2026년 진행 중 과정이 포함된 수치입니다.

## 공개 전 추가 확인

- 2026-12-14 개편에서 넣은 서브 장르, ABYSSCALA 키워드 3개, 개발 단계 표기(세 게임 모두 `개발 중`)는 기획서의 예시를 따랐습니다. 실제 내용과 다르면 `script.js`에서 고칩니다.
- 게임 섹션 문구·영문 번역·메타 설명은 2026-12-14 추천안으로 확정했습니다. 게임별 소개 문구·태그와 위대한 그녀 로고·복도 배경, ABYSSCALA 기존 스틸은 2026-12-14 공개 승인됐습니다. 회사 정보의 `Base: Seoul, Korea`는 최신으로 확인됐습니다.

- `It 닿음`은 Notion 프로젝트 표에 외부 URL이 없어 현재 `Reference pending`으로 표시했습니다.
- `The Rite of Passage`, `XRt Street ENTROPY`의 Future Days 링크는 현재 404로 응답해 공개 홈페이지에서는 활성 링크로 노출하지 않았습니다.
- `FLY AWAY`의 Naver 단축 링크는 검증 중 529로 응답해 공개 홈페이지에서는 YouTube 미디어 링크만 노출했습니다.
- Notion의 `수상 및 자격증` 영역은 공개 페이지에서 텍스트가 아닌 이미지/비노출 블록으로만 확인되어, 수상 세부명과 주최기관은 별도 확인 후 반영해야 합니다.
- 현재 사이트에는 확인 가능한 자격 항목인 `Unity Certified Instructor 1기`만 반영했습니다.
- 외부에서 가져온 프로젝트 이미지의 재사용 권리를 확인해야 합니다.

## 공개 운영 절차

GitHub의 `onPlex/GMW-studio-site`와 Vercel의 `gmw-studio-site`가 연결되어 있습니다. 별도 빌드 없이 루트의 정적 파일을 서비스합니다.

1. 로컬에서 모바일과 PC의 한국어·영어 페이지를 확인합니다.
2. 변경된 파일과 공개용 이미지만 커밋하고 작업 브랜치를 푸시합니다.
3. Vercel 미리보기에서 첫 화면, 상세 보기, 문의 제목과 XR 필터를 확인합니다.
4. `main`에 병합한 뒤 [운영 홈페이지](https://gmw-studio-site.vercel.app/)에서 연결된 이미지와 링크가 정상인지 확인합니다.
