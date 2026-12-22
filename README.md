# Studio Today 홈페이지

GitHub Pages로 올리는 스튜디오 홈페이지예요. 주소: **https://studiotoday.github.io** (GitHub 조직 `studiotoday`의 저장소 `studiotoday.github.io`)

## 페이지
| 주소 | 파일 | 내용 |
|---|---|---|
| `/` | `index.html` | 첫 페이지: 큰 배너 슬라이드, **대표 게임**(최대 4개), **최근 소식 3개**, 소개, 문의 |
| `/games/` | `games/index.html` | 전체 게임 (전체·모바일·PC 탭) |
| `/games/dungeon.html` | `games/dungeon.html` | 던전 탐사 소개 (스크린샷, 특징, 영웅, 정보) |
| `/news/` | `news/index.html` | 소식 게시판 (분류 버튼, 10개씩 페이지) |
| `/news/날짜-이름.html` | `news/*.html` | 소식 글 하나하나 |
| `/privacy/dungeon.html` | `privacy/dungeon.html` | 던전 탐사 개인정보처리방침 (원본 `던전탐사\store\privacy.html`과 같은 내용) |
| `/privacy/bridge.html` | `privacy/bridge.html` | 브릿지 러시 개인정보처리방침 (게임 설정의 "개인정보" 버튼이 여는 주소) |
| (없는 주소) | `404.html` | 없는 페이지 안내 |

## 공통 파일
| 파일 | 내용 |
|---|---|
| `assets/data.js` | **게임·소식 목록.** 여기만 고치면 첫 페이지·게임 페이지·소식 게시판에 모두 반영돼요 |
| `assets/site.css`, `assets/site.js` | 디자인, 동작(한국어/English 전환, 배너, 탭, 게시판, 스크린샷 확대) |
| `assets/dungeon`, `assets/bridge` | 게임 이미지 (웹용으로 줄인 것) |
| `tools/apply_layout.py` | 모든 페이지의 메뉴·바닥글과 **보안 설정**을 한 번에 맞추기. 새 페이지를 만들거나 메뉴를 바꾼 뒤 `python apply_layout.py` |
| `tools/make_banner.py` | 던전 탐사 와이드 배너(글자 없음) 만들기. 게임의 도트 그림으로 그려요 |

## 자주 할 일
- **업데이트 글 올리기** (게임 새 버전이 스토어에 올라갈 때마다, 분류는 그 게임)
  1. 메모 파일에 게임·버전·날짜·바뀐 점(한국어/영어)을 써요. 모양은 `tools/new_update_post.py` 맨 위에 있어요.
  2. `python tools/new_update_post.py 메모.txt` → 글이 만들어지고 `data.js` 맨 위에 그 게임 분류로 들어가요.
  3. `python tools/apply_layout.py` 실행 → 미리보기 확인 → push.
- **소식 올리기**
  1. `news/`의 글 하나를 복사해 이름을 `날짜-이름.html`로 바꾸고 제목·날짜·본문(한국어 `data-only="ko"`, 영어 `data-only="en"`)을 고쳐요.
  2. `assets/data.js`의 `news` **맨 위**에 한 줄 추가해요. 그러면 첫 페이지 "최근 소식"과 게시판에 바로 나와요.
- **게임 추가:** `assets/data.js`의 `games`에 하나 넣어요(`platforms`: mobile/pc, `stores`: google/apple/steam — 장르 옆에 스토어 아이콘, `featured: true`면 첫 페이지에도). 상세 페이지는 `games/dungeon.html`을 복사해서 만들어요.
- **출시되면:** `data.js`에서 그 게임의 `status`를 `'live'`로, `games/dungeon.html`의 "Google Play · 곧 출시" 버튼을 스토어 링크로 바꿔요.
- **디자인·목록 파일(css/js)을 고친 뒤 올릴 때:** 모든 페이지의 `?v=20261203` 숫자를 새 날짜로 바꿔요. 안 바꾸면 방문자 브라우저가 예전 파일을 계속 보여 줄 수 있어요.
- **영어 문장:** 글자가 바뀌는 요소에 `data-en="영어"`를 달아요. 그림 설명은 `data-en-alt`.
- **개인정보처리방침을 고치면:** 원본(`던전탐사\store\privacy.html`)과 구글 사이트(Play Console 등록 주소)도 같이 고쳐요.

## 보안 (2026-12-03 점검)
- 서버·로그인·입력 칸·쿠키·방문자 기록이 **없는** 정적 사이트라, 사이트에서 빼 갈 방문자 정보가 없어요.
- 모든 페이지에 보안 설정(CSP)이 들어 있어요: 이 사이트의 스크립트만 실행되고, 다른 사이트의 스크립트는 막혀요. 외부로 나가는 링크에는 페이지 주소를 다 보내지 않아요(referrer).
- 공개되는 파일에는 개인정보·비밀번호·키·광고 ID가 없고, 이미지에 촬영 정보(EXIF)도 없어요.
- **올리지 말 것:** 키 파일(`keys\`), `StudioToday_정보.md`, 실제 이름·주소·전화번호·사업자번호.
- 가장 중요한 건 **GitHub 계정 보안(2단계 인증)** 이에요. 계정을 뺏기면 사이트 내용이 바뀔 수 있어요.

## 바뀐 내용
- 2026-12-02 처음 만듦: 메인, 던전 탐사, 개인정보처리방침, 404.
- 2026-12-03 흰 배경으로 전면 개편. 넥슨·카카오게임즈(큰 배너+아래 탭, 세로 포스터 카드, 소식 카드)와 슈퍼셀·Klei를 참고. 던전 탐사 와이드 배너 새로 그림.
- 2026-12-03 페이지 나눔: 게임 페이지(`/games/`), 소식 게시판(`/news/`)과 글 3개. 첫 페이지는 대표 게임과 최근 소식 3개만. 게임·소식 목록을 `assets/data.js` 한 곳으로 모음. 바닥글에서 "상호:" 글자 뺌.
- 2026-12-07 게임 포스터의 장르·기기 줄에 스토어 아이콘 추가(Google Play·App Store·Steam). 스토어가 여러 개여도 같은 줄에 아이콘만 늘어나요. 마우스를 올리면 스토어 이름이 보여요. 아이콘: Google Play=안드로이드 로봇 머리(직접 그림), App Store=애플 로고, Steam=남색 동그라미. ※ 애플은 로고 단독 사용을 원칙적으로 허락하지 않아서, iOS로 실제 출시하면 애플 공식 "App Store에서 다운로드" 배지로 바꾸는 게 안전해요.
