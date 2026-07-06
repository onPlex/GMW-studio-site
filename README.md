# 고마워.Studio 웹사이트

고마워.Studio의 Unity / Unreal Engine 기반 XR, AR, 실시간 3D 콘텐츠 제작 역량을 소개하는 정적 원페이지 웹사이트입니다.
개인 프로필 중심 구성을 제거하고 회사 소개, 프로젝트 레퍼런스, 제작 범위, 교육 이력, 연락처 중심으로 정리했습니다.

## 파일 구성

- `index.html`: 메인 홈페이지, 회사 소개, 프로젝트, 제작 범위, 교육 이력, 연락처
- `theme.html`: 디자인 테마와 컴포넌트 샘플
- `styles.css`: 로고 기반 레이아웃, 반응형 스타일, 카드/필터/모바일 메뉴
- `script.js`: 모바일 메뉴, 포트폴리오 필터, 이미지 로딩, 스크롤 애니메이션
- `assets/logo-mark.png`: 기본 로고 마크
- `assets/logo-mark-2048.png`: 고해상도 로고 마크, 히어로 그래픽과 임시 OG 이미지
- `assets/portfolio/`: 프로젝트 대표 이미지와 Notion 출처 기록

## 로컬 확인

```bash
python -m http.server 5173
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

Mac에서 `python` 명령이 없으면 다음을 사용합니다.

```bash
python3 -m http.server 5173
```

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

- `It 닿음`은 Notion 프로젝트 표에 외부 URL이 없어 현재 `Reference pending`으로 표시했습니다.
- `The Rite of Passage`, `XRt Street ENTROPY`의 Future Days 링크는 현재 404로 응답해 공개 홈페이지에서는 활성 링크로 노출하지 않았습니다.
- `FLY AWAY`의 Naver 단축 링크는 검증 중 529로 응답해 공개 홈페이지에서는 YouTube 미디어 링크만 노출했습니다.
- Notion의 `수상 및 자격증` 영역은 공개 페이지에서 텍스트가 아닌 이미지/비노출 블록으로만 확인되어, 수상 세부명과 주최기관은 별도 확인 후 반영해야 합니다.
- 현재 사이트에는 확인 가능한 자격 항목인 `Unity Certified Instructor 1기`만 반영했습니다.
- 외부에서 가져온 프로젝트 이미지의 재사용 권리를 확인해야 합니다.
- `assets/og-image.webp` 1200x630 소셜 공유 이미지를 별도로 제작하는 것이 좋습니다.
- `assets/portfolio/fly-away.webp` 대표 이미지를 확보하면 FLY AWAY 카드의 임시 그래픽을 교체할 수 있습니다.

## 공개 운영 절차

권장 방식은 GitHub 저장소와 Vercel을 연결하는 방식입니다.

1. 로컬에서 최종 확인
2. GitHub repository 생성
3. `git init`, `git add .`, `git commit`
4. GitHub remote 연결 후 `main` 브랜치 push
5. Vercel에서 GitHub repository import
6. Framework Preset은 `Other`, Build Command와 Install Command는 비움
7. Output Directory는 `./`
8. Vercel 임시 주소에서 PC/모바일 확인
9. 도메인 구매 후 Vercel Project Settings > Domains에서 연결
10. DNS, SSL, `www`/non-`www` 리다이렉트 확인
