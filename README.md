# 아틀리에 본 (Atelier VON) 공식 홈페이지

- 배포 주소: https://jeonseungwan22-web.github.io/atelier-von/
- 방식: GitHub Pages (정적 사이트, `main` 브랜치 루트)
- 백엔드 없음: 상담 신청 폼은 Google Forms `formResponse`로 전송되며, 응답은 운영자의 Google 계정에 저장됩니다.

## 구성 (2026-12 · 2차 시각·UX 고도화)
원페이지 + 상단 내비게이션. HERO → 한눈에 보기(5) → 연령별 입구 + 신뢰 지표 → WHY VON(철학·연구 아코디언)
→ CREATIVE PROGRAM(성장 로드맵·4단계) → CLASS EXPERIENCE(5단계 스토리보드) → MATERIAL LAB(7종)
→ ART GALLERY(작품 8점) → CREATIVE JOURNEY(창작 리포트 목업) → TEACHER → FAQ → CONTACT.

- `index.html` — 섹션 마크업, 갤러리 작품 데이터(메타데이터는 `data-*`), 상담 폼
- `styles.css` — 디자인 시스템(Warm Ivory #F7F4ED · Charcoal #292B28 · Muted Sage #9DAA96 · Soft Terracotta #C98268)
- `app.js` — 스크롤 리빌·패럴럭스, 섹션 내비, 모바일 메뉴, FAQ 아코디언, 갤러리 필터·라이트박스, 폼 검증·전송
- `assets/` — 아래 라이선스 표의 실사 사진 28장 + `og-cover.jpg`(SNS 공유용 1200×630)
  - 사진은 모두 상업적 무료 라이선스(퍼블리시티권 문제 없는 스톡)이며, 실제 수강생·실제 수업 사진이 아닙니다.
    페이지에도 갤러리·프로그램·재료·선생님 영역과 푸터에 `예시 이미지` 표기를 유지합니다.

## 이미지 출처와 라이선스
모든 사진은 아래 두 곳의 무료 라이선스 이미지입니다. 저작자 표기는 라이선스상 필수가 아니지만(둘 다 표기 불요),
출처 추적을 위해 파일별로 기록합니다. 사이트에는 원본 파일을 가공(크롭·리사이즈·JPEG 품질 조정)해 사용했습니다.

- **Pexels License** — 무료, 상업적 사용 허용, 표기 불요. https://www.pexels.com/license/
- **Unsplash License** — 무료, 상업적 사용 허용, 표기 불요. https://unsplash.com/license

| 파일 | 내용 | 출처 |
| --- | --- | --- |
| `hero-studio.jpg` | 수채로 나무를 그리는 손 | Pexels 35931373 · https://www.pexels.com/photo/35931373/ |
| `prog-01.jpg` | 크레용·마커와 아이 손 | Pexels 3662630 · https://www.pexels.com/photo/3662630/ |
| `prog-02.jpg` | 색종이를 오리는 아이 | Pexels 8613060 · https://www.pexels.com/photo/8613060/ |
| `prog-03.jpg` | 캔버스에 꽃을 그리는 손 | Pexels 15032623 · https://www.pexels.com/photo/15032623/ |
| `prog-04.jpg` | 상자 구조물에 색을 입히는 아이 | Pexels 8540371 · https://www.pexels.com/photo/8540371/ |
| `cls-01.jpg` | 물감 팔레트와 붓(위에서) | Pexels 19196316 · https://www.pexels.com/photo/19196316/ |
| `cls-02.jpg` | 식물을 보고 수채로 그리기 | Pexels 6925327 · https://www.pexels.com/photo/6925327/ |
| `cls-03.jpg` | 종이에 새를 그리는 아이 | Pexels 8506328 · https://www.pexels.com/photo/8506328/ |
| `cls-04.jpg` | 붓으로 채색하는 손과 팔레트 | Pexels 8466792 · https://www.pexels.com/photo/8466792/ |
| `cls-05.jpg` | 완성한 그림을 들어 보이는 아이 | Pexels 8501621 · https://www.pexels.com/photo/8501621/ |
| `mat-drawing.jpg` | 연필로 선을 긋는 손 | Pexels 38033506 · https://www.pexels.com/photo/38033506/ |
| `mat-watercolor.jpg` | 수채 물감 팬과 붓 | Pexels 6925025 · https://www.pexels.com/photo/6925025/ |
| `mat-collage.jpg` | 색종이를 오려 하트 만들기 | Pexels 4964510 · https://www.pexels.com/photo/4964510/ |
| `mat-clay.jpg` | 점토를 만지는 두 손 | Pexels 37837623 · https://www.pexels.com/photo/37837623/ |
| `mat-sculpture.jpg` | 종이 원통에 색 칠하기 | Pexels 13755609 · https://www.pexels.com/photo/13755609/ |
| `mat-mixed.jpg` | 수채·색연필·스케치가 함께 있는 작업대 | Pexels 35303027 · https://www.pexels.com/photo/35303027/ |
| `mat-craft.jpg` | 직접 만든 수채 꽃 카드 | Pexels 6925162 · https://www.pexels.com/photo/6925162/ |
| `work-01.jpg` | 어린이 그림 모음(바다 친구들) | Pexels 998067 · https://www.pexels.com/photo/998067/ |
| `work-02.jpg` | 말과 사람을 그린 어린이 그림 | Pexels 39593924 · https://www.pexels.com/photo/39593924/ |
| `work-03.jpg` | 가족을 그린 어린이 그림 | Pexels 4966380 · https://www.pexels.com/photo/4966380/ |
| `work-04.jpg` | 고양이 연필 소묘 | Pexels 16254138 · https://www.pexels.com/photo/16254138/ |
| `work-05.jpg` | 손도장과 하트 | Unsplash `photo-1617080090911-91409e3496ad` |
| `work-06.jpg` | 바닥 분필 그림 | Pexels 5274641 · https://www.pexels.com/photo/5274641/ |
| `work-07.jpg` | 크레용으로 그리는 아이 | Pexels 10279422 · https://www.pexels.com/photo/10279422/ |
| `work-08.jpg` | 아빠를 그린 어린이 그림 | Pexels 6595189 · https://www.pexels.com/photo/6595189/ |
| `teacher-prep.jpg` | 수업 전 재료를 준비한 책상 | Pexels 14628036 · https://www.pexels.com/photo/14628036/ |
| `report-work.jpg` | 창작 리포트 샘플 작품(우리 가족) | Pexels 8524997 · https://www.pexels.com/photo/8524997/ |
| `og-cover.jpg` | SNS 공유 이미지(hero-studio 가공 + 브랜드 문구) | 위 `hero-studio.jpg` 가공 |

> 사진 교체 시: 파일명을 유지하고 같은 비율(프로그램 4:5 · 수업 3:2 · 재료·작품은 파일별 비율)로 넣으면 레이아웃이 그대로 유지됩니다.
> 실제 수강생 작품으로 교체할 때는 보호자 동의를 받은 뒤 `예시 이미지` 표기를 `보호자 동의 작품` 등으로 바꿔 주세요.

## 상담 접수 (Google Forms) — 변경 금지
- 폼 이름: 아틀리에 본 홈페이지 체험수업·상담 문의 접수
- 폼 ID: `1hIy8bWYkPzlEuABG_HFF35ZaQmnphLCjpvFfRxlJNRo`
- 편집/응답 확인: https://docs.google.com/forms/d/1hIy8bWYkPzlEuABG_HFF35ZaQmnphLCjpvFfRxlJNRo/edit
- 공개 응답 URL: https://docs.google.com/forms/d/e/1FAIpQLSfjPV3b0ZUkRvvbjwA1HMftuoecEobtOAwZZwhPlWG8Qt9ciA/viewform
- Drive 폴더: 아틀리에 본 (Atelier VON) 사업 준비 (`1bpVfmLeG8fEL06H-6l4PxYYTeqO8G9Vz`)

### 항목 ↔ entry ID
| 항목 | entry ID |
| --- | --- |
| 접수번호 (AV-YYYYMMDD-XXXX) | entry.553393059 |
| 보호자 성함 | entry.1368489509 |
| 연락처 | entry.750659979 |
| 자녀 연령 | entry.1695285523 |
| 거주 지역 | entry.1289969284 |
| 관심 교육과정 | entry.505380198 |
| 문의 내용 | entry.1379420699 |
| 개인정보 수집·이용 동의 (`동의합니다`) | entry.1686994707 |
| 마케팅 정보 수신 동의 (`동의합니다`, 선택) | entry.1122296457 |
| 유입 경로/페이지 | entry.233832781 |

- 화면의 **희망 수업 시간**(선택)은 별도 entry가 없어 `문의 내용`(entry.1379420699) 끝에 `[희망 수업 시간] …` 형식으로 합쳐 전송합니다.
- 폼 항목(제목·선택지)을 바꾸면 `app.js`의 `GF_ENTRY`와 선택지 값도 맞춰서 수정해야 합니다.

## 2026-12-17 반영 사항 (영상 · 확정 수정 4건)
- HERO 우측: 5초 세로형 히어로 루프 `assets/hero-loop.mp4` (720×1280, 무음, 자동재생·반복·playsinline, 포스터 `hero-studio.jpg`). 감속모드에서는 `app.js`가 자동재생을 해제하고 정지합니다.
- WHY VON 바로 아래 `#film` 섹션: 20초 브랜드 필름 `assets/brand-film-20s.mp4` (1280×720, H.264/AAC, 20.0초, 8.0MB, faststart) — 다운로드 원본 `downloads/atelier-von-brand-film-20s.mp4`를 그대로 사용. 포스터 `assets/brand-film-poster.jpg` (1280×720). AI 제작 예시 영상 고지와 4장면 챕터(탐색·몰입·촉감 확장·완성) 포함.
- 지역 표기: 상단·주요 표기 `천안 · 아산`. FAQ·상세 안내에선 천안 불당동·신불당 등 천안 중심 권역, 아산 탕정·배방읍 등 인근 권역 일정 조율 안내(배방은 아산으로 표기).
- 연령 기준: `정규 5세–초6`으로 통일하고 `주력 5세–초3` 문구 삭제(4세는 체험 후 입회 검토 기준 유지).
- 체험수업: `1회 체험비가 별도 안내되는 유료 수업` 명시(히어로·한눈에 보기 05·FAQ4/6·FAQ 안내·CONTACT·푸터·모바일 하단 버튼). 구체 금액은 비공개 유지.
- 한눈에 보기 04번 카드(`40·50·60분`) 아이콘을 붓 → 시계로 교체.
- Google Forms `거주 지역` 문항 설명: `예: 천안 불당동, 아산 탕정·배방`.

## 수정 후 배포
`main` 브랜치에 push하면 GitHub Pages가 자동으로 다시 빌드됩니다. (1~2분 소요)

## 2026-12-17 · 첫 화면 풀스크린 영상 개편
첫 화면을 분할 레이아웃(왼쪽 텍스트 / 오른쪽 5초 루프)에서 **화면 전체를 채우는 영상 배경**으로 바꿨습니다.

- 데스크톱(가로 900px 이상): `assets/hero-wide-loop.mp4`(1280×720 · 17.8초 · 무음 · 2.5MB) — 20초 브랜드 필름에서 엔드카드 앞까지 잘라 만든 배경 루프
- 모바일(900px 미만): `assets/hero-loop.mp4`(720×1280 · 5초) 세로 루프
- 포스터: 데스크톱 `assets/hero-wide-poster.jpg`, 모바일 `assets/hero-studio.jpg`. 영상이 재생되지 않는 환경(저전력 모드·모션 감소 설정·구형 브라우저)에서는 포스터가 그대로 보입니다.
- 첫 화면 버튼: **체험수업 문의하기**(#contact · 관심 과정 '상담에서 함께 정하기' 기본 선택) / **수강료·시간표 안내받기**(#contact). 교습비 금액은 국민신문고 회신 전까지 비공개 유지.
- 첫 화면 하단 `20초 브랜드 필름 전체 보기` → `#film` 섹션으로 이동하며 소리를 켜고 재생.
- `#film` 섹션은 화면에 50% 이상 들어오면 자동으로 무음 재생되고, 캡션 바의 `소리 켜기` 버튼으로 소리를 켤 수 있습니다. `assets/brand-film-ko.vtt`(장면 설명 자막, 4개 장면)를 넣어 플레이어의 CC 버튼으로 켤 수 있습니다.
- 영상은 모두 AI로 만든 예시 영상이며 실제 수업·작품이 아닙니다(첫 화면 스크린리더 설명문 + 필름 캡션에 표기).

## 2026-12-17 · 모바일 첫 화면 멀티장면 영상(4장면 통합) — 위 개편에 덧붙임
위 개편에서는 모바일(900px 미만) 첫 화면이 5초 세로 루프(`hero-loop.mp4`, 붓질 1장면)만 반복돼, 첫 영상만 계속 나온다는 지적이 있었습니다. 모바일도 여러 장면이 이어지도록 합본 루프를 새로 만들었습니다. 위 2026-12-17 기록은 그대로 두고 이 항목을 누적합니다.

- 신규: `assets/hero-mobile-loop.mp4` — **720×1280 · 20.5초 · 무음 · H.264 · 3.4MB · faststart**. 모바일(900px 미만) 첫 화면 배경이 이 파일로 바뀌었습니다(`app.js`의 `HERO_MEDIA.tall`, `index.html` `<source>` 기본값).
- 구성 순서(각 장면 0.5초 디졸브로 연결): ① 5초 세로 히어로 루프(아이가 붓으로 수채 그림 그리기, 5.0초) → ② 브랜드 필름 0–5초(팔레트에서 색 고르기) → ③ 필름 5–10초(붓질로 색 펼치기) → ④ 필름 10–15.2초(점토 주무르기) → ⑤ 필름 15.6–17.9초(완성한 그림 들어 올리기, 엔드카드 워드마크 앞에서 끝).
- 필름 장면은 1280×720 원본을 404×718 중앙 크롭 후 720×1280으로 란초스 스케일하고 약한 언샤프(`unsharp=5:5:0.7`)로 업스케일 흐림을 보정해 세로 화면을 꽉 채웠습니다(레터박스·검은 여백 없음).
- 재생성 명령(원본만 있으면 언제든 같은 결과):
  ```
  ffmpeg -y -i assets/hero-loop.mp4 -i assets/brand-film-20s.mp4 -filter_complex "\
  [0:v]trim=0:5,setpts=PTS-STARTPTS,fps=24,scale=720:1280:flags=lanczos,setsar=1,format=yuv420p[v0];\
  [1:v]trim=0:5,setpts=PTS-STARTPTS,fps=24,crop=404:718:438:1,scale=720:1280:flags=lanczos,unsharp=5:5:0.7:5:5:0,setsar=1,format=yuv420p[v1];\
  [1:v]trim=5:10,setpts=PTS-STARTPTS,fps=24,crop=404:718:438:1,scale=720:1280:flags=lanczos,unsharp=5:5:0.7:5:5:0,setsar=1,format=yuv420p[v2];\
  [1:v]trim=10:15.2,setpts=PTS-STARTPTS,fps=24,crop=404:718:438:1,scale=720:1280:flags=lanczos,unsharp=5:5:0.7:5:5:0,setsar=1,format=yuv420p[v3];\
  [1:v]trim=15.6:17.9,setpts=PTS-STARTPTS,fps=24,crop=404:718:438:1,scale=720:1280:flags=lanczos,unsharp=5:5:0.7:5:5:0,setsar=1,format=yuv420p[v4];\
  [v0][v1]xfade=transition=fade:duration=0.5:offset=4.5[x1];\
  [x1][v2]xfade=transition=fade:duration=0.5:offset=9.0[x2];\
  [x2][v3]xfade=transition=fade:duration=0.5:offset=13.5[x3];\
  [x3][v4]xfade=transition=fade:duration=0.5:offset=18.2[out]" \
  -map "[out]" -an -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -crf 24 -preset slow -r 24 -movflags +faststart assets/hero-mobile-loop.mp4
  ```
- 유지: 포스터 `assets/hero-studio.jpg`(첫 장면과 같은 붓 작업 사진), 다층 스크림·텍스트 섀도, 버튼 2종, `20초 브랜드 필름 전체 보기` → `#film`, `#film` 자동재생·소리 켜기·자막, `천안 · 아산`, `정규 5세–초6`, 유료 체험수업 문구, 04번 카드 시계 아이콘, Google Forms ID — 모두 변경 없음.
- 기존 `assets/hero-loop.mp4`(720×1280 · 5초)는 삭제하지 않고 보관합니다(합본의 첫 장면 원본, 위 명령의 입력).

## 2026-12-17 · 첫 화면 배지 정리 (`재료 준비 포함` 삭제)
화영님(라테) 요청 + 승완님 확정으로 첫 화면 히어로 배지 3개 중 `재료 준비 포함`만 삭제했습니다.
위 기록은 그대로 두고 이 항목을 누적합니다.

- 변경: `index.html` 히어로 `.hero-badges` — `정규 5세–초6`, `아이 한 명 · 선생님 한 명` 2개만 남김.
- 삭제 이유: `재료 준비 포함`이 크레파스·색연필·가위 등 기본 준비물까지 학원에서 챙겨 준다는 기대로 읽힐 수 있어, 오해 소지를 없애기 위해 우선 삭제. 대체할 새 강점 문구는 추후 확정 시 추가 예정(현재는 빈자리 없이 배지 2개만 표시).
- `styles.css` `.hero-badges`는 `flex-wrap` 기반이라 별도 수정 없이 2개 정렬(데스크톱 1줄 / 모바일 1줄, 400px 이하에서도 줄바꿈 없음) 확인.
- 유지: `hero-mobile-loop.mp4`(720×1280 · 20.5초 · 5장면), `hero-wide-loop.mp4`(17.8초), `천안 · 아산`, `정규 5세–초6`, 유료 체험수업 전제 문구, 04번 카드 시계 아이콘, Google Forms ID `1hIy8bWYkPzlEuABG_HFF35ZaQmnphLCjpvFfRxlJNRo`, 테스트 폼 미제출 원칙 — 모두 변경 없음.
- 배포: `main` 브랜치 push → GitHub Pages 자동 재빌드. 실브라우저(데스크톱 1440×900 / 모바일 390×844)에서 배지 2개 표시 및 `재료 준비 포함` 미표시 확인.

## 2026-12-17 · 준비물 안내 문구 3곳 정비
홀리영님(라테) 확정 취지 — **"주제별 특수 재료는 선생님이 준비하고, 크레파스·색연필·가위 등 기본 도구는 가정에서 준비한다"** — 에 맞춰 본문 3곳의 문구를 다듬었습니다. 위 기록은 그대로 두고 이 항목을 누적합니다.

- **한눈에 보기 04번 카드(`40·50·60분`)** — 시계 아이콘·카드 구조는 그대로 두고 설명문만 교체
  - 이전: `그날 주제에 맞는 재료를 선생님이 준비해 방문합니다.`
  - 이후: `주제별 특수 재료는 선생님이 준비해 방문하고, 크레파스·색연필·가위는 집에 있는 것을 그대로 씁니다.`
- **MATERIAL LAB 도입문**
  - 이전: `집에 있는 크레파스 한 통으로는 경험이 좁습니다. 그날의 주제에 어울리는 재료를 충분히 준비해 방문하고, 아이는 재료를 먼저 만져 본 뒤 무엇으로 표현할지 스스로 고릅니다.`
  - 이후: `집에 있는 크레파스·색연필·가위는 그대로 쓰고, 여기에 그날의 주제에 어울리는 특수 재료를 선생님이 충분히 준비해 방문합니다. 아이는 재료를 먼저 만져 본 뒤 무엇으로 표현할지 스스로 고릅니다.`
  - 가정의 기본 도구를 깎아내리던 `집에 있는 크레파스 한 통으로는 경험이 좁습니다` 문장을 삭제하고, 기본 도구(가정) + 특수 재료(선생님)의 자연스러운 흐름으로 바꿨습니다.
- **FAQ `준비물이 필요한가요?`**
  - 이전: `없습니다. 선생님이 그날의 주제에 맞는 재료를 준비해 방문합니다. 집에서 따로 준비하실 것은 없습니다.`
  - 이후: `주제별 특수 재료는 선생님이 준비해 방문합니다. 크레파스·색연필·가위 등 기본 미술도구는 가정에 있는 것을 준비해 주시면 됩니다.`
  - 기본 준비물까지 모두 제공된다고 읽히던 `집에서 따로 준비하실 것은 없습니다` 문구를 삭제했습니다.
- **페이지 전체 재점검** — `재료 모두 제공`·`준비물 없음`처럼 모순되는 문구는 더 없습니다. 아래 두 곳은 주제별 특수 재료를 가리키는 문맥이라 그대로 두었습니다.
  - `#materials` 하단 안내: `재료는 수업 주제에 따라 달라지며, 아이가 충분히 다시 시도할 수 있는 양을 준비합니다.`
  - TEACHER 사진 캡션: `수업 전, 그날의 재료를 준비하는 자리 · 예시 이미지`
- **유지** — 첫 화면 배지 2개(`정규 5세–초6`, `아이 한 명 · 선생님 한 명`), `천안 · 아산`, 유료 체험수업 전제 문구, 04번 카드 시계 아이콘, 모바일 `hero-mobile-loop.mp4`(720×1280 · 20.5초 · 5장면), Google Forms 연동(`app.js`의 `GF_FORM_ACTION` …/formResponse · `GF_ENTRY` 문항 ID), 테스트 폼 미제출 원칙.
- **배포·검수** — `main` push → GitHub Pages 자동 재빌드(`status: built` 확인). 실브라우저에서 데스크톱(1920×945)과 모바일(390×844 아이프레임 뷰포트)로 3곳의 문구·줄바꿈·레이아웃을 확인했고, 스크린샷은 핸드오프 폴더 `screenshots/`에 저장했습니다.

## 2026-12-17 · 멀티페이지 구조 개편
승완님 확정: 버튼·메뉴를 눌렀을 때 한 페이지 안에서 스크롤되지 않고, **같은 창에서 별도 페이지로 이동하는 일반 웹사이트 방식**으로 개편했습니다. 위 기록은 그대로 두고 이 항목을 누적합니다.

### 1. 페이지 구성
| 파일 | 메뉴 | 담긴 내용 |
|---|---|---|
| `index.html` | 홈 | 풀스크린 히어로 영상(데스크톱 `hero-wide-loop.mp4` · 모바일 `hero-mobile-loop.mp4`, 배지 2개, 유료 체험수업 문구) → 한눈에 보기 5카드 → `02 EXPLORE` 페이지 안내 9장 → 20초 브랜드 필름(`#film`) → 하단 CTA |
| `philosophy.html` | 철학 | 가치 3가지, `점수 없이`, 연구 근거 4건, 本능·本바탕 |
| `curriculum.html` | 교육과정 | 연령 입구 4장(→ `#stage-1~4`), 성장 로드맵, 네 단계 수업, 4세 안내 |
| `class.html` | 수업 | 수업 5단계, 따라 그리기 비교표 |
| `materials.html` | 재료 | MATERIAL LAB 일곱 가지 재료 |
| `gallery.html` | 작품 | 작품 8점, 분류 필터·라이트박스 |
| `notes.html` | 기록 | 창작 기록 샘플, 5가지 특징, 동의 원칙 |
| `teacher.html` | 선생님 | 대표 교사 소개, 원칙 4가지 |
| `faq.html` | 자주 묻는 질문 | 아코디언 10문항 |
| `contact.html` | 체험수업 문의 | 수업 안내·진행 순서·개인정보 안내 + Google Forms 폼 |

### 2. 공통 요소
- 모든 페이지가 같은 헤더(로고 → `index.html`)·모바일 드로어·푸터·개인정보 모달·토스트를 씁니다. 현재 페이지는 `is-active` / `aria-current="page"`로 표시하고, 문의 페이지에서는 상단 `체험수업 문의` 버튼이 검정으로 활성 표시됩니다.
- 서브 페이지 하단 `page-foot`에서 `체험수업 문의하기`(→ `contact.html`)와 `다음` 페이지로 이어집니다.
- 서브 페이지는 히어로 영상 위가 아니므로 헤더를 아이보리 바탕·검정 글자로 고정했습니다(`body.is-sub`). 고정 헤더 높이만큼 첫 블록 위 여백도 확보했습니다.

### 3. 링크 정리
- 내부 링크는 모두 실제 `.html`로 이동합니다. 남은 앵커는 접근성용 `#main`(본문 바로가기)과, 확정 예외인 홈 히어로의 `20초 브랜드 필름 전체 보기`(`#film`)뿐입니다.
- 나이 카드 → `curriculum.html#stage-N`, 4세 안내 → `contact.html?program=age4`(폼에서 `4세 (체험 후 입회 검토)` 자동 선택), 히어로 `수강료·시간표 안내받기` → `contact.html?focus=tuition`(수강료 행 강조 + 안내 토스트).

### 4. app.js / styles.css
- 페이지마다 없는 요소를 참조하지 않도록 폼·갤러리·드로어 모듈에 가드를 넣고, 원페이지용 섹션 스크롤 감시(IntersectionObserver)를 제거했습니다. 폼의 `source_path`도 `#contact` 대신 실제 경로(`location.pathname`)를 기록합니다.
- **Google Forms 연동 무변경**: `GF_FORM_ACTION`(`.../1FAIpQLSfjPV3b0ZUkRvvbjwA1HMftuoecEobtOAwZZwhPlWG8Qt9ciA/formResponse`)과 `GF_ENTRY` 10개 문항 ID를 그대로 두었고, **테스트 제출은 하지 않았습니다.**
- CSS는 서브 페이지 헤더·상단 여백, EXPLORE 카드, `page-foot`, 수강료 강조 스타일만 추가하고 기존 규칙은 손대지 않았습니다.
- 같은 페이지 안의 해시 링크(예: 교육과정 페이지의 `curriculum.html#stage-2`)는 문서를 다시 불러오지 않고 부드럽게 이동하도록 처리했습니다.

### 5. 유지 확인
`천안 · 아산`, `정규 5세–초6`(주력 문구 0건), 히어로 배지 2개(`재료 준비 포함` 0건), 유료 체험수업 전제·교습비 금액 비공개, 04번 카드 시계 아이콘, 준비물 안내 3곳 문구(`04번 카드`·`MATERIAL LAB 도입문`·`FAQ 준비물이 필요한가요?`), 영상 2종, Google Forms ID — 모두 그대로입니다. 개편 전 `index.html`의 텍스트 토큰 2,595개를 새 10개 페이지와 대조해 **누락 0건**을 확인했습니다.

### 6. 배포·검수
- 1차 커밋 `a318a55` → `main` 푸시, GitHub Pages `status: built`. (FAQ 하단 CTA 보완 커밋은 README 갱신과 함께 푸시)
- 라이브(`https://jeonseungwan22-web.github.io/atelier-von/`) 실브라우저 검수 결과(Playwright Chromium):

| 항목 | 데스크톱 1440×900 | 모바일 390×844 |
|---|---|---|
| 페이지 응답 | 10개 페이지 모두 HTTP 200 | 동일 |
| 가로 넘침 | 10개 페이지 모두 `scrollWidth = innerWidth = 1440` | 모두 `390` |
| 상단 메뉴 클릭 | 철학→`philosophy.html`, 교육과정→`curriculum.html`, 수업→`class.html`, 재료→`materials.html`, 작품→`gallery.html`, 기록→`notes.html`, 선생님→`teacher.html`, FAQ→`faq.html` | 드로어에서 재료→`materials.html`, 작품→`gallery.html` |
| 히어로/헤더 CTA | `contact.html?cta=hero`, `contact.html?focus=tuition&cta=hero-tuition`, `contact.html` | 모바일 하단 고정 버튼 정상 |
| EXPLORE·한눈에 보기 카드 | 09→`contact.html`, 04→`materials.html` | 동일 |
| 영상 | `hero-wide-loop.mp4` 재생(readyState 4, 17.8초), `brand-film-20s.mp4` 20초·재생 | `hero-mobile-loop.mp4` 720×1280 재생(readyState 4) |
| 인터랙션 | FAQ 아코디언 열림, 작품 필터(소묘 1점)·라이트박스, 나이 카드→`curriculum.html#stage-3`, `?program=age4` 자동 선택·수강료 강조·토스트 | 모바일 햄버거 드로어 열림/이동 정상 |
| 오류 | 페이지 오류 0, 콘솔 오류 0, 깨진 이미지 0(라이트박스 빈 `img` 제외) | 동일 |

- 스크린샷은 핸드오프 폴더 `screenshots/`에 저장했습니다(01~13 데스크톱, 20~27 모바일). 저장소에는 검수용 임시 파일을 남기지 않았습니다.

## 2026-12-17 · 문의 폼 간소화
승완님 확정안. **위 기록은 그대로 두고 이 항목을 누적합니다.** 대상은 `contact.html`(화면)과 `app.js`(검증·전송), 개인정보 안내 문구입니다.

### 1. 입력 항목 7개 → 5개 (필수 4 + 선택 1)

| 구분 | 이전 | 이후 |
|---|---|---|
| 보호자 성함 (`guardian_name`) | 필수 | 필수 (유지) |
| 연락처 (`phone`) | 필수 | 필수 (유지) |
| 아이 나이 (`child_age`) | 필수 | 필수 (유지) |
| 거주 지역 (`region`) | 필수 | 필수 (유지) |
| 관심 과정 (`program`) | 필수 선택 박스 | **화면에서 제거** — 아이 나이로 자동 분류해 전송 |
| 희망 수업 시간 (`preferred_time`) | 선택 입력 | **`희망 시간 · 문의 내용`(선택) 1칸으로 통합** |
| 문의 내용 (`message`) | 선택 textarea 4줄 | 위 칸과 통합 (`name="message"`, `rows="3"`, maxlength 800) |
| 마케팅 정보 수신 동의 | 선택 체크박스 | **삭제** |
| 개인정보 수집·이용 동의 | 필수 체크박스 | 필수 1개만 유지 (수집 항목 문구를 실제 항목으로 정리) |

**관심 과정 자동 분류 (`app.js` `AGE_TO_PROGRAM`)** — Google Forms의 `관심 교육과정`은 필수 문항이라 값을 비울 수 없어, 나이에서 아래와 같이 매핑해 그대로 전송합니다. 선택지 6개는 실제 폼(`viewform`)의 문항 값과 문자열까지 일치하는 것을 확인했습니다.

| 아이 나이 | 전송되는 관심 교육과정 |
|---|---|
| 4세 | 4세 (체험 후 입회 검토) |
| 5세 · 6세 · 7세 | 5~7세 (40분) |
| 초1 · 초2 | 초1~2 (50분) |
| 초3 · 초4 | 초3~4 (50분) |
| 초5 · 초6 | 초5~6 (60분) |

- `?program=age4`로 들어오면 이제 **아이 나이 `4세`가 자동 선택**됩니다(`PROGRAM_TO_AGE`). 기존에는 관심 과정 `4세 (체험 후 입회 검토)`를 골라 주었습니다.
- 희망 수업 시간은 별도 entry가 없어 `[희망 수업 시간] …` 머리말로 문의 내용에 합치던 처리를 없애고, 통합 칸의 내용을 `문의 내용`(entry.1379420699)에 그대로 전송합니다.
- 접수증(`showReceipt`)은 `관심 과정` 행을 빼고 `희망 시간 · 문의` 행(120자까지)을 넣었습니다.

### 2. 동의 2개 → 1개
- `[선택] 마케팅 정보 수신에 동의합니다.` 체크박스와 `#f-marketing` 노드를 삭제하고, 사이드바 개인정보 안내·필수 동의 수집 항목 문구에서 마케팅·관심 과정 언급을 걷어냈습니다.
- 개인정보 처리방침 모달: 수집 항목을 `보호자 성함, 연락처, 자녀 연령, 거주 지역, 문의 내용(선택)`으로 고치고 "관심 교육과정 구분은 자녀 연령에 따라 자동 분류" 문장을 더했습니다. **5장(마케팅 정보 수신 동의)을 삭제**하고 뒤 조항 번호를 6→5, 7→6, 8→7로 다시 매겼으며, 기준일을 `2026.12.17`로 올렸습니다.
- `notes.html`의 "동의는 항목별로 받으며 마케팅 수신 동의와 분리되어 있습니다" → "동의는 항목별로 받으며, 작품·사진 활용 동의는 서면으로 따로 받습니다"로 바꿔, 폼에서 받지 않는 동의를 가리키지 않게 했습니다.

### 3. Google Forms 호환 (변경 없음 · 테스트 제출 없음)
- `GF_FORM_ACTION`과 `GF_ENTRY` 문항 ID 10개는 그대로입니다. 실제 폼에서 필수 문항은 `보호자 성함 · 연락처 · 자녀 연령 · 거주 지역 · 관심 교육과정 · 개인정보 수집·이용 동의` 6개, `문의 내용 · 마케팅 정보 수신 동의 · 접수번호`는 선택임을 확인했습니다.
- **`marketing_consent`(entry.1122296457)는 전송하지 않습니다.** 폼에서 선택 문항이라 비워 두어도 접수됩니다. 상수는 시트 컬럼 호환을 위해 `GF_ENTRY`에 남겨 두었습니다.
- 로컬 검수에서 `formResponse` 요청을 브라우저에서 가로채(실제 전송 차단) 확인한 payload:
  `entry.553393059`(접수번호) · `entry.1368489509`(보호자 성함) · `entry.750659979`(연락처) · `entry.1695285523`(아이 나이 `초3`) · `entry.1289969284`(거주 지역) · `entry.505380198`(**`초3~4 (50분)` 자동 매핑**) · `entry.1379420699`(문의 내용) · `entry.1686994707`(동의) · `entry.233832781`(유입 경로) — 마케팅 entry 없음.

### 4. 유지 확인
`천안 · 아산`, `정규 5세–초6`, 4세는 체험 후 입회 검토, 유료 체험수업 전제 문구, 교습비 비공개(`?focus=tuition` 강조 + 토스트), 멀티페이지 구조, 유입 경로 기록 — 모두 그대로입니다. **테스트 폼 제출은 하지 않았습니다.**

### 5. 폼 길이 변화 (로컬 실측 · 간소화 전 `HEAD` 대조)
| 화면 | 이전 폼 높이 | 이후 폼 높이 | 줄어든 양 | 입력 요소 | 체크박스 |
|---|---|---|---|---|---|
| 데스크톱 1440×900 | 1,061px (카드 1,155px) | 765px (카드 859px) | **296px (−27.9%)** | 9 → 6 | 2 → 1 |
| 모바일 390×844 | 1,312px (카드 1,358px) | 1,007px (카드 1,053px) | **305px (−23.2%)** | 9 → 6 | 2 → 1 |

입력 항목 7 → 5, 필수 표시 5 → 4. 두 화면 모두 가로 넘침 없음(데스크톱 1440, 모바일 390).

### 6. 배포·검수 (실브라우저)
- 커밋 `cf8860a` → `main` 푸시 → GitHub Pages 자동 빌드 **`status: built`**(36초). 배포본 `app.js`에 `AGE_TO_PROGRAM`이 있고 `marketing_consent` 전송 줄은 없으며, `contact.html`에 `f-program`·`f-marketing` 노드가 없고 자산 버전은 `?v=20261217i`임을 확인했습니다.
- 라이브(`https://jeonseungwan22-web.github.io/atelier-von/`) 실브라우저(Playwright Chromium) 결과:

| 항목 | 데스크톱 1440×900 | 모바일 390×844 |
|---|---|---|
| 폼 높이 | 765px (카드 859px) — 한 화면(900px)에 들어옴 | 1,007px (카드 1,053px) |
| 페이지 전체 높이 | 2,308px (간소화 전 2,507px) | 3,379px (전 3,683px) |
| 폼 항목 | 5개(필수 4 + 선택 1) · 입력 6 · 체크박스 1 · textarea `rows=3` | 동일 |
| `?program=age4` | 아이 나이 `4세 (체험 후 입회 검토)` 자동 선택 | 동일 |
| `?focus=tuition` | 수강료 행 강조 + 토스트 정상 | — |
| 빈 값 제출 | 오류 5건(성함·연락처·나이·지역·동의), **관심 과정 오류 없음**, 전송 요청 0건 | — |
| 개인정보 처리방침 모달 | 마케팅 조항 없음, 조항 7개, 기준일 2026.12.17 | — |
| 10개 페이지 | 모두 HTTP 200 · 콘솔 오류 0 · 페이지 오류 0 · 가로 넘침 없음 | index·faq·notes 넘침 없음, 오류 0 |

- 스크린샷은 핸드오프 폴더 `screenshots/`에 저장했습니다 — `00-before-form-1440/390`(간소화 전), `10-contact-form-1440`·`11-contact-top-1440`·`12-contact-focus-tuition-1440`·`13-contact-validation-1440`·`14-policy-modal-1440`, `20-contact-form-390`·`21-contact-top-390`. 검수용 임시 파일은 저장소에 남기지 않았습니다.
