"""구글 플레이 개발자 페이지용 아이콘(512x512)과 헤더(4096x2304).
홈페이지 로고(assets/logo.svg)의 도트를 그대로 키워서 씁니다. 외부 그림 없음.

    python make_dev_page.py
→ D:/게임개발/StudioToday_개발자페이지/dev-icon-512.png, dev-header-4096x2304.jpg
"""
import os, re, random
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, '..', 'assets', 'logo.svg')
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'StudioToday_개발자페이지'))

BG = (30, 27, 40)
WHITE = (250, 247, 240)
ORANGE = (255, 138, 31)


def logo_cells():
    svg = open(LOGO, encoding='utf-8').read()
    cells = []
    for x, y, c in re.findall(r'<rect x="(\d+)" y="(\d+)" width="1" height="1" fill="(#[0-9a-f]{6})"/>', svg):
        cells.append((int(x), int(y), tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))))
    return cells


def draw_cells(d, cells, ox, oy, s):
    for x, y, c in cells:
        d.rectangle((ox + x * s, oy + y * s, ox + (x + 1) * s - 1, oy + (y + 1) * s - 1), fill=c)


FONT = {
    'S': ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    'T': ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    'U': ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    'D': ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    'I': ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
    'O': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    'A': ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    'Y': ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    ' ': ['000'] * 7,
}


def text_width(t, s):
    return sum((len(FONT[ch][0]) + 1) * s for ch in t) - s


def draw_text(d, t, ox, oy, s, colour):
    x = ox
    for ch in t:
        g = FONT[ch]
        for r, row in enumerate(g):
            for c, v in enumerate(row):
                if v == '1':
                    d.rectangle((x + c * s, oy + r * s, x + (c + 1) * s - 1, oy + (r + 1) * s - 1), fill=colour)
        x += (len(g[0]) + 1) * s


def icon(cells):
    S = 512
    img = Image.new('RGB', (S, S), BG)
    s = 22  # 16칸 x 22 = 352, 동그라미로 잘려도 다 보이게 여백
    o = (S - 16 * s) // 2
    draw_cells(ImageDraw.Draw(img), cells, o, o + 6, s)
    p = os.path.join(OUT, 'dev-icon-512.png')
    img.save(p, 'PNG')
    return p


def header(cells):
    W, H = 4096, 2304
    HZ = 1400  # 수평선(로고의 보라 줄 시작)
    img = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(img)
    # 밤 → 새벽 하늘
    top, mid, low = (17, 14, 26), (44, 30, 78), (120, 60, 70)
    for y in range(HZ):
        t = y / HZ
        a, b, k = (top, mid, t / .6) if t < .6 else (mid, low, (t - .6) / .4)
        d.line((0, y, W, y), fill=tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3)))
    d.rectangle((0, HZ, W, H), fill=(22, 18, 32))
    # 별
    rnd = random.Random(7)
    for _ in range(170):
        x, y = rnd.randrange(0, W), rnd.randrange(0, int(HZ * .7))
        s = rnd.choice((8, 8, 8, 16))
        d.rectangle((x // 8 * 8, y // 8 * 8, x // 8 * 8 + s - 1, y // 8 * 8 + s - 1), fill=(200, 190, 230) if s == 8 else WHITE)
    # 해 뒤 노을빛
    glow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(glow).ellipse((W / 2 - 1500, HZ - 900, W / 2 + 1500, HZ + 700), fill=150)
    glow = glow.filter(ImageFilter.GaussianBlur(220))
    img = Image.composite(Image.new('RGB', (W, H), (255, 150, 60)), img, glow)
    d = ImageDraw.Draw(img)
    # 로고 해 (보라 줄 위쪽만 크게)
    s = 72
    ox = (W - 16 * s) // 2
    oy = HZ - 11 * s
    draw_cells(d, [c for c in cells if c[1] < 11], ox, oy, s)
    # 수평선: 로고의 보라 줄을 화면 끝까지 늘림
    purple = (143, 108, 240)
    d.rectangle((0, HZ, W, HZ + s - 1), fill=purple)
    d.rectangle((ox + 2 * s - 700, HZ + 2 * s, ox + 14 * s + 700, HZ + 3 * s - 1), fill=purple)
    d.rectangle((ox + 5 * s - 200, HZ + 4 * s, ox + 11 * s + 200, HZ + 5 * s - 1), fill=purple)
    # 글자
    fs = 26
    t1, t2 = 'STUDIO ', 'TODAY'
    tw = text_width(t1 + t2, fs)
    tx, ty = (W - tw) // 2, HZ + 6 * s + 60
    draw_text(d, t1, tx, ty, fs, WHITE)
    draw_text(d, t2, tx + text_width(t1, fs) + fs, ty, fs, ORANGE)
    p = os.path.join(OUT, 'dev-header-4096x2304.jpg')
    q = 92
    while True:
        img.save(p, 'JPEG', quality=q, optimize=True, subsampling=0)
        if os.path.getsize(p) <= 1_000_000 or q <= 60:
            break
        q -= 4
    return p


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    c = logo_cells()
    for p in (icon(c), header(c)):
        im = Image.open(p)
        print(p, im.size, im.mode, os.path.getsize(p) // 1024, 'KB')
