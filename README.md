# 아틀리에 본 (Atelier VON) 공식 홈페이지

- 배포 주소: https://jeonseungwan22-web.github.io/atelier-von/
- 방식: GitHub Pages (정적 사이트, `main` 브랜치 루트)
- 백엔드 없음: 상담 신청 폼은 Google Forms `formResponse`로 전송되며, 응답은 운영자의 Google 계정에 저장됩니다.

## 상담 접수 (Google Forms)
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

폼 항목(제목·선택지)을 바꾸면 `app.js`의 `GF_ENTRY`와 선택지 값도 맞춰서 수정해야 합니다.

## 파일
- `index.html` — 공개 페이지 (HOME·BRAND·PROGRAM·CLASS·JOURNEY·GALLERY·JOURNAL·CONTACT)
- `styles.css` — 스타일
- `app.js` — 해시 라우팅, 갤러리·저널·정책 모달, 상담 폼 검증 및 Google Forms 전송
- `assets/` — 브랜드 무드 이미지
- `favicon.svg` — 파비콘

## 수정 후 배포
`main` 브랜치에 push하면 GitHub Pages가 자동으로 다시 빌드됩니다.
