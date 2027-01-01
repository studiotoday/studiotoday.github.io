/* Studio Today — 게임·소식 목록 (여기만 고치면 첫 페이지, 게임 페이지, 소식 게시판에 모두 반영돼요)

   게임 추가: games 맨 위(먼저 보일 순서)에 하나 넣기
     platforms: 'mobile', 'pc' 중 하나 이상
     stores: 출시(예정) 스토어 — 'google'(Google Play) | 'apple'(App Store) | 'steam'(Steam) 중 하나 이상
     status: 'live'(출시) | 'soon'(출시 예정) | 'dev'(개발 중) | 'placeholder'(빈 자리)
     featured: true 면 첫 페이지 "대표 게임"에 나와요 (최대 4개)
     link: 상세 페이지가 있으면 주소, 없으면 null

   소식 추가: news 맨 위에 하나 넣기 (최신이 위)
     cat: 'notice'(공지: 점검·정책 같은 전체 안내) | 'studio' | 'dungeon' | 'bridge'  (새 게임이면 아래 cats에 한 줄 추가)
     게임 업데이트 안내는 공지가 아니라 그 게임 분류로 올려요 (tools/new_update_post.py)
     pinned: true 면 소식 게시판 맨 위에 고정돼요 (중요한 공지만)
     글 페이지는 news/ 폴더의 기존 글을 복사해서 만들어요.
*/
window.ST_DATA = {
  cats: {
    notice:  { ko: '공지',      en: 'Notice',              pill: 'ink' },
    studio:  { ko: '스튜디오',  en: 'Studio',              pill: 'brand' },
    dungeon: { ko: '던전 탐사', en: 'Dungeon Expedition',  pill: 'green' },
    bridge:  { ko: '브릿지 러시', en: 'Bridge Rush',       pill: 'purple' },
    settlement: { ko: '홀드 더 나이트', en: 'Hold the Night', pill: 'brand' },
    junkgold: { ko: '정크골드', en: 'Junk Gold', pill: 'purple' }
  },

  games: [
    {
      ko: '던전 탐사', en: 'Dungeon Expedition',
      genreKo: '로그라이트 RPG', genreEn: 'Roguelite RPG',
      platforms: ['mobile'], stores: ['google'], status: 'live', featured: true,
      poster: 'assets/dungeon/shot-1.webp', posterPos: 'center 30%', pixel: true,
      link: 'games/dungeon.html'
    },
    {
      ko: '홀드 더 나이트', en: 'Hold the Night',
      genreKo: '좀비 생존 디펜스', genreEn: 'Zombie survival defense',
      platforms: ['mobile'], stores: ['google'], status: 'live', featured: true,
      poster: 'assets/settlement/poster.webp?v=20261207', posterPos: 'center', pixel: true,
      link: 'games/settlement.html'
    },
    {
      ko: '정크골드', en: 'Junk Gold',
      genreKo: '골동품 상자 개봉', genreEn: 'Antique box opening',
      platforms: ['mobile'], stores: ['google'], status: 'live', featured: true,
      poster: 'assets/junkgold/poster.webp', posterPos: 'center', pixel: true,
      link: 'games/junkgold.html'
    },
    {
      ko: '브릿지 러시 (가제)', en: 'Bridge Rush (working title)',
      genreKo: '캐주얼 러너', genreEn: 'Casual runner',
      platforms: ['mobile'], stores: ['google'], status: 'dev', featured: true,
      poster: 'assets/bridge/02_lobby.webp', posterPos: 'center 20%',
      link: 'games/bridge.html'
    },
    {
      ko: '첫 PC 게임', en: 'Our first PC game',
      genreKo: '곧 공개', genreEn: 'Stay tuned',
      platforms: ['pc'], stores: ['steam'], status: 'placeholder', featured: false,
      placeholderKo: 'Steam 출시 준비 중', placeholderEn: 'Coming to Steam',
      link: null
    }
  ],

  news: [
    {
      date: '2027-01-01', cat: 'dungeon',
      ko: '던전 탐사 1.1.0 업데이트 안내', en: 'Dungeon Expedition 1.1.0 update notes',
      thumb: 'assets/dungeon/icon.webp', thumbPixel: true, link: 'news/2027-01-01-dungeon-1-1-0.html'
    },
    {
      date: '2027-01-01', cat: 'junkgold',
      ko: '정크골드 1.1.0 업데이트 안내', en: 'Junk Gold 1.1.0 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2027-01-01-junkgold-1-1-0.html'
    },
    {
      date: '2026-12-28', cat: 'junkgold',
      ko: '정크골드 1.0.9 업데이트 안내', en: 'Junk Gold 1.0.9 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-28-junkgold-1-0-9.html'
    },
    {
      date: '2026-12-25', cat: 'junkgold',
      ko: '정크골드 1.0.8 업데이트 안내', en: 'Junk Gold 1.0.8 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-25-junkgold-1-0-8.html'
    },
    {
      date: '2026-12-24', cat: 'junkgold',
      ko: '정크골드 1.0.7 업데이트 안내', en: 'Junk Gold 1.0.7 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-24-junkgold-1-0-7.html'
    },
    {
      date: '2026-12-23', cat: 'junkgold',
      ko: '정크골드 1.0.6 업데이트 안내', en: 'Junk Gold 1.0.6 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-23-junkgold-1-0-6.html'
    },
    {
      date: '2026-12-23', cat: 'junkgold',
      ko: '정크골드 1.0.5 업데이트 안내', en: 'Junk Gold 1.0.5 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-23-junkgold-1-0-5.html'
    },
    {
      date: '2026-12-23', cat: 'junkgold',
      ko: '정크골드 1.0.4 업데이트 안내', en: 'Junk Gold 1.0.4 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-23-junkgold-1-0-4.html'
    },
    {
      date: '2026-12-22', cat: 'junkgold',
      ko: '정크골드 1.0.2 업데이트 안내', en: 'Junk Gold 1.0.2 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-22-junkgold-1-0-2.html'
    },
    {
      date: '2026-12-21', cat: 'settlement',
      ko: '홀드 더 나이트 1.1.0 업데이트 안내', en: 'Hold the Night 1.1.0 update notes',
      thumb: 'assets/settlement/icon.webp', thumbPixel: true, link: 'news/2026-12-21-settlement-1-1-0.html'
    },
    {
      date: '2026-12-21', cat: 'junkgold',
      ko: '정크골드 1.0.1 업데이트 안내', en: 'Junk Gold 1.0.1 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-21-junkgold-1-0-1.html'
    },
    {
      date: '2026-12-20', cat: 'junkgold',
      ko: '정크골드 1.0.0 업데이트 안내', en: 'Junk Gold 1.0.0 update notes',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-20-junkgold-1-0-0.html'
    },
    {
      date: '2026-12-20', cat: 'junkgold',
      ko: '정크골드 출시 안내', en: 'Junk Gold is out',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-20-junkgold-0-14-0.html'
    },
    {
      date: '2026-12-19', cat: 'dungeon',
      ko: '던전 탐사 1.0.2 업데이트 안내', en: 'Dungeon Expedition 1.0.2 update notes',
      thumb: 'assets/dungeon/icon.webp', thumbPixel: true, link: 'news/2026-12-19-dungeon-1-0-2.html'
    },
    {
      date: '2026-12-19', cat: 'settlement',
      ko: '홀드 더 나이트 1.0.2 업데이트 안내', en: 'Hold the Night 1.0.2 update notes',
      thumb: 'assets/settlement/icon.webp', thumbPixel: true, link: 'news/2026-12-19-settlement-1-0-2.html'
    },
    {
      date: '2026-12-19', cat: 'junkgold',
      ko: '개발 소식: 새 게임 정크골드를 만들고 있어요', en: 'Dev log: our new game, Junk Gold',
      thumb: 'assets/junkgold/shot-1.webp', thumbPixel: true, link: 'news/2026-12-19-junkgold-dev.html'
    },
    {
      date: '2026-12-18', cat: 'dungeon',
      ko: '던전 탐사 1.0.1 업데이트 안내', en: 'Dungeon Expedition 1.0.1 update notes',
      thumb: 'assets/dungeon/icon.webp', thumbPixel: true, link: 'news/2026-12-19-dungeon-1-0-1.html'
    },
    {
      date: '2026-12-15', cat: 'settlement',
      ko: '홀드 더 나이트 1.0.1 업데이트 안내', en: 'Hold the Night 1.0.1 update notes',
      thumb: 'assets/settlement/icon.webp', thumbPixel: true, link: 'news/2026-12-15-settlement-1-0-1.html'
    },
    {
      date: '2026-12-14', cat: 'settlement',
      ko: '홀드 더 나이트, 구글 플레이 정식 출시', en: 'Hold the Night is out now on Google Play',
      thumb: 'assets/settlement/banner-wide.webp', thumbPixel: true, link: 'news/2026-12-19-settlement-launch.html'
    },
    {
      date: '2026-12-14', cat: 'dungeon',
      ko: '던전 탐사, 구글 플레이 정식 출시', en: 'Dungeon Expedition is out now on Google Play',
      thumb: 'assets/dungeon/feature.webp', thumbPixel: true, link: 'news/2026-12-14-dungeon-launch.html'
    },
    {
      date: '2026-12-02', cat: 'studio',
      ko: 'Studio Today 홈페이지를 열었어요', en: 'The Studio Today website is open',
      thumb: 'brand', link: 'news/2026-12-02-website.html'
    },
    {
      date: '2026-12-02', cat: 'bridge',
      ko: '개발 소식: 대포 공성·거인 추격 스테이지 추가', en: 'Dev log: cannon sieges and giant chases join the stage rotation',
      thumb: 'assets/bridge/10_boss.webp', link: 'news/2026-12-02-bridge-stages.html'
    },
    {
      date: '2026-11-24', cat: 'dungeon',
      ko: '던전 탐사, 구글 플레이 출시 준비 중', en: 'Dungeon Expedition is getting ready for Google Play',
      thumb: 'assets/dungeon/feature.webp', thumbPixel: true, link: 'news/2026-11-24-dungeon-ready.html'
    }
  ]
};
