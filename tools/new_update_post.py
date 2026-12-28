"""게임 업데이트 안내 글을 한 번에 만들어요 (소식 > 그 게임 분류).

    python tools/new_update_post.py 메모.txt

메모.txt 모양 (한 버전에 하나씩 써요):

    game: settlement          # dungeon | settlement | junkgold | bridge
    version: 1.0.3
    date: 2026-12-25          # 스토어에 올라간 날
    [ko]
    - 바뀐 점 한 줄 (플레이어가 알아듣는 말로)
    - **굵게** 쓰면 굵은 글씨가 돼요
    [en]
    - English line

하는 일
  1. news/<날짜>-<게임>-<버전>.html 글을 만들어요 (제목: "<게임> <버전> 업데이트 안내").
  2. assets/data.js 의 news 맨 위에 그 게임 분류로 한 줄 넣어요.
  3. 메뉴·바닥글을 맞추려면 이어서 python tools/apply_layout.py 를 실행하세요.
확인했으면 바로 push 해요 (홈페이지는 승인 없이 올려도 된다고 했어요, 2026-12-19).
"""
import html, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

GAMES = {  # 키(=data.js 분류): (한국어, 영어, 표지, 목록 그림, 게임 페이지, 분류 색)
    'dungeon':    ('던전 탐사', 'Dungeon Expedition', 'assets/dungeon/feature.webp', 'assets/dungeon/icon.webp', 'games/dungeon.html', 'green'),
    'settlement': ('홀드 더 나이트', 'Hold the Night', 'assets/settlement/banner-wide.webp', 'assets/settlement/icon.webp', 'games/settlement.html', 'brand'),
    'junkgold':   ('정크골드', 'Junk Gold', 'assets/junkgold/shot-1.webp', 'assets/junkgold/shot-1.webp', 'games/junkgold.html', 'purple'),
    'bridge':     ('브릿지 러시', 'Bridge Rush', 'assets/bridge/02_lobby.webp', 'assets/bridge/02_lobby.webp', 'games/bridge.html', 'purple'),
}
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()


def parse(path):
    meta, lines, cur = {}, {'ko': [], 'en': []}, None
    for raw in open(path, encoding='utf-8-sig'):
        line = raw.split('  #')[0].rstrip()
        if not line.strip():
            continue
        if line.strip() in ('[ko]', '[en]'):
            cur = line.strip()[1:3]; continue
        if cur:
            lines[cur].append(line.strip().lstrip('-').strip())
        elif ':' in line:
            k, v = line.split(':', 1); meta[k.strip()] = v.strip()
    for k in ('game', 'version', 'date'):
        if k not in meta:
            sys.exit(f'메모에 "{k}:" 줄이 없어요')
    if meta['game'] not in GAMES:
        sys.exit('game 은 ' + ', '.join(GAMES) + ' 중 하나예요')
    if not re.fullmatch(r'\d{4}-\d\d-\d\d', meta['date']):
        sys.exit('date 는 2026-12-25 모양으로 써요')
    if not lines['ko'] or not lines['en']:
        sys.exit('[ko] 와 [en] 아래에 바뀐 점을 한 줄 이상 써요')
    return meta, lines


def li(items):
    out = []
    for t in items:
        t = html.escape(t)
        t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
        out.append(f'        <li>{t}</li>')
    return '\n'.join(out)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    meta, lines = parse(sys.argv[1])
    g, ver, date = meta['game'], meta['version'], meta['date']
    ko, en, cover, thumb, page, pill = GAMES[g]
    y, m, d = date.split('-')
    dot, en_date = f'{y}.{m}.{d}', f'{MONTHS[int(m) - 1]} {int(d)}, {y}'
    ko_title, en_title = f'{ko} {ver} 업데이트 안내', f'{en} {ver} update notes'
    slug = f'{date}-{g}-{ver.replace(".", "-")}'
    out = os.path.join(ROOT, 'news', slug + '.html')
    if os.path.exists(out):
        sys.exit('이미 있어요: ' + out)

    tpl = open(os.path.join(ROOT, 'news', '2026-12-02-website.html'), encoding='utf-8').read()
    head, rest = tpl.split('<main', 1)
    foot = rest.split('</main>', 1)[1]
    head = re.sub(r'data-title-en="[^"]*"', f'data-title-en="{html.escape(en_title)} — Studio Today"', head)
    head = re.sub(r'<title>[^<]*</title>', f'<title>{html.escape(ko_title)} — Studio Today</title>', head)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{html.escape(ko_title)}">', head)
    head = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{html.escape(ko_title)}">', head)

    body = f'''<main class="page-body">
  <article class="wrap post">
    <div class="post-head">
      <div class="crumb"><a href="./" data-en="News">소식</a> <span>›</span> <span data-en="{html.escape(en)}">{html.escape(ko)}</span></div>
      <span class="pill {pill}" data-en="{html.escape(en)}">{html.escape(ko)}</span>
      <h1 data-en="{html.escape(en_title)}">{html.escape(ko_title)}</h1>
      <time datetime="{date}">{dot}</time>
    </div>
    <div class="post-cover"><img class="pixelated" src="../{cover}" alt=""></div>
    <div class="post-body" data-only="ko">
      <p>안녕하세요, 스튜디오 오늘입니다. <b>{html.escape(ko)} {ver}</b> 업데이트 내용을 알려 드려요.</p>
      <h2>{ver} 바뀐 점 <small class="ver-date">{dot}</small></h2>
      <ul>
{li(lines['ko'])}
      </ul>
      <h2>업데이트 방법</h2>
      <p>Google Play 스토어에서 <b>{html.escape(ko)}</b>를 찾아 <b>업데이트</b>를 눌러 주세요. 새 버전이 보이기까지 시간이 조금 걸릴 수 있어요.</p>
      <p>문제가 있으면 <a href="mailto:megrez7@naver.com">megrez7@naver.com</a>으로 휴대폰 기종과 화면 캡처를 함께 보내 주세요.</p>
    </div>
    <div class="post-body" data-only="en">
      <p>Hello from Studio Today. Here is what changed in <b>{html.escape(en)} {ver}</b>.</p>
      <h2>What's new in {ver} <small class="ver-date">{en_date}</small></h2>
      <ul>
{li(lines['en'])}
      </ul>
      <h2>How to update</h2>
      <p>Find <b>{html.escape(en)}</b> on the Google Play Store and tap <b>Update</b>. The new version may take a little while to appear.</p>
      <p>Found a problem? Write to <a href="mailto:megrez7@naver.com">megrez7@naver.com</a> with your phone model and a screenshot.</p>
    </div>
    <div class="post-nav">
      <a class="btn btn-line" href="./" data-en="← Back to news">← 소식 목록</a>
      <a class="btn btn-dark" href="../{page}" data-en="About the game">게임 소개 보기</a>
    </div>
  </article>
'''
    open(out, 'w', encoding='utf-8').write(head + body + '</main>' + foot)

    dp = os.path.join(ROOT, 'assets', 'data.js')
    s = open(dp, encoding='utf-8').read()
    entry = f"""  news: [
    {{
      date: '{date}', cat: '{g}',
      ko: '{ko_title}', en: '{en_title}',
      thumb: '{thumb}', thumbPixel: true, link: 'news/{slug}.html'
    }},
"""
    if '  news: [\n' not in s:
        sys.exit('data.js 에서 news 목록을 못 찾았어요')
    open(dp, 'w', encoding='utf-8').write(s.replace('  news: [\n', entry, 1))
    print('만들었어요:', os.path.relpath(out, ROOT))
    print('다음: python tools/apply_layout.py → 미리보기 확인 → 바로 push')


if __name__ == '__main__':
    main()
