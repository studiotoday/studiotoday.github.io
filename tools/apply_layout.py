"""모든 페이지의 머리말(메뉴)·바닥글을 한 번에 맞춰요.

    python apply_layout.py

각 HTML의 <body data-root="../" data-page="games"> 를 보고
<header class="topbar">…</header> 와 <footer>…</footer> 를 아래 틀로 바꿔 넣습니다.
메뉴나 바닥글을 고치고 싶으면 이 파일만 고친 뒤 다시 실행하면 돼요.
"""
import os, re

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

MENU = [  # (data-page 값, 주소, 한국어, 영어)
    ('games', 'games/', '게임', 'Games'),
    ('news', 'news/', '소식', 'News'),
    ('about', 'index.html#about', '소개', 'About'),
]


def header(base, page):
    links = '\n'.join(
        f'      <a href="{base}{href}"{" aria-current=\"page\"" if key == page else ""} data-en="{en}">{ko}</a>'
        for key, href, ko, en in MENU)
    return f'''<header class="topbar">
  <div class="wrap">
    <a class="logo" href="{base}index.html" aria-label="Studio Today 홈">
      <img class="logo-mark" src="{base}assets/logo.svg" alt="">
      <span class="logo-text">STUDIO <b>TODAY</b></span>
    </a>
    <nav class="nav" aria-label="주메뉴" data-en-label="Main menu">
{links}
    </nav>
    <div class="top-right">
      <button class="lang-btn" type="button" aria-label="언어 바꾸기 / Change language">
        <span data-lang="ko" aria-current="true">KO</span> / <span data-lang="en">EN</span>
      </button>
    </div>
  </div>
</header>'''


def footer(base):
    return f'''<footer>
  <div class="wrap">
    <div class="foot-top">
      <a class="logo" href="{base}index.html"><img class="logo-mark" src="{base}assets/logo.svg" alt=""><span>STUDIO <b>TODAY</b></span></a>
      <nav aria-label="바닥 메뉴" data-en-label="Footer menu">
        <a href="{base}games/" data-en="Games">게임</a>
        <a href="{base}news/" data-en="News">소식</a>
        <a class="strong" href="{base}privacy/" data-en="Privacy Policy">개인정보처리방침</a>
        <a href="{base}index.html#contact" data-en="Contact">문의</a>
      </nav>
    </div>
    <div class="foot-info">
      <span data-en="Studio Today">스튜디오 오늘 (Studio Today)</span><span class="bar"></span><a href="mailto:megrez7@naver.com">megrez7@naver.com</a><br>
      © <span data-year>2026</span> Studio Today. All rights reserved.
    </div>
  </div>
</footer>'''


# 보안: 이 사이트 파일과 글꼴 서버, (동의했을 때만 쓰는) 구글 방문 통계만 쓰게 제한 (다른 곳의 스크립트는 실행 안 됨)
SECURITY_META = (
    '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' https://www.googletagmanager.com; '
    'style-src \'self\' \'unsafe-inline\' https://fonts.googleapis.com https://cdn.jsdelivr.net; '
    'font-src \'self\' https://fonts.gstatic.com https://cdn.jsdelivr.net; img-src \'self\' data: https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; '
    'connect-src \'self\' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; object-src \'none\'; base-uri \'self\'; form-action \'none\'; upgrade-insecure-requests">\n'
    '<meta name="referrer" content="strict-origin-when-cross-origin">'
)


def add_security(s):
    s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
    s = re.sub(r'<meta name="referrer"[^>]*>\n?', '', s)
    return re.sub(r'(<meta name="viewport"[^>]*>)', lambda m: m.group(1) + '\n' + SECURITY_META, s, count=1)


def main():
    n = 0
    for dirpath, _, files in os.walk(ROOT):
        if 'tools' in dirpath.split(os.sep) or '.git' in dirpath:
            continue
        for f in files:
            if not f.endswith('.html'):
                continue
            if f.startswith('google') and len(f) < 30:  # 구글 사이트 인증 파일은 절대 건드리지 않음
                continue
            path = os.path.join(dirpath, f)
            s = open(path, encoding='utf-8').read()
            if f == '404.html':  # 404는 메뉴 없이 보안 설정만
                s2 = add_security(s)
                if s2 != s:
                    open(path, 'w', encoding='utf-8').write(s2); n += 1; print('updated 404.html')
                continue
            original = s
            s = add_security(s)
            m = re.search(r'<body([^>]*)>', s)
            attrs = m.group(1) if m else ''
            base = (re.search(r'data-root="([^"]*)"', attrs) or [None, ''])[1]
            page = (re.search(r'data-page="([^"]*)"', attrs) or [None, ''])[1]
            s2 = re.sub(r'<header class="topbar">.*?</header>', lambda _: header(base, page), s, count=1, flags=re.S)
            s2 = re.sub(r'<footer>.*?</footer>', lambda _: footer(base), s2, count=1, flags=re.S)
            if s2 != original:
                open(path, 'w', encoding='utf-8').write(s2)
                n += 1
                print('updated', os.path.relpath(path, ROOT))
    print(n, 'files')


if __name__ == '__main__':
    main()
