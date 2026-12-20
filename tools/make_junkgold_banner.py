"""홈페이지용 정크골드 와이드 배너 (글자 없음, 보물은 오른쪽).
게임에 들어 있는 직접 그린 도트 그림만 씁니다. 320x120 도트를 6배로 키워요.

    python make_junkgold_banner.py
→ ../assets/junkgold/banner-wide.webp (1920x720)
"""
import os, sys, random
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.normpath(os.path.join(HERE, '..', '..', '정크골드'))
sys.path.insert(0, os.path.join(GAME, 'work', 'art', 'store'))
import make_store as ms   # 스토어 그림과 같은 금화·빛·반짝이를 그대로 씀

OUT = os.path.normpath(os.path.join(HERE, '..', 'assets', 'junkgold', 'banner-wide.webp'))


def main():
    W, H, S = 320, 120, 6
    bg = ms.load('bg.png')
    print('bg', bg.size)
    ox = max(0, (bg.width - W) // 2)
    oy = max(0, bg.height - H - 8)
    im = bg.crop((ox, oy, ox + W, oy + H)).convert('RGBA')
    if im.size != (W, H):
        im = im.resize((W, H), Image.NEAREST)
    im.alpha_composite(Image.new('RGBA', (W, H), (18, 10, 6, 150)))
    glow = ms.glow_bg(W, H, 235, 58, 95, (170, 108, 44), (18, 10, 6)); glow.putalpha(150)
    im.alpha_composite(glow)
    box = ms.load('box/box6_open.png')           # 100x84
    im.alpha_composite(box, (190, 30))
    ms.coin_px(im, 240, 26, 17); ms.coin_px(im, 206, 40, 8); ms.coin_px(im, 278, 38, 9)
    im.alpha_composite(ms.load('box/half0.png'), (136, 86))
    d = ImageDraw.Draw(im); rnd = random.Random(5)
    for x, y, sz in [(200, 12, 2), (288, 14, 1), (178, 56, 1), (300, 62, 1), (228, 6, 1), (262, 10, 2), (312, 30, 1)]:
        ms.sparkle(d, x, y, sz, (255, 236, 150, 255))
    im = im.resize((W * S, H * S), Image.NEAREST)
    im.convert('RGB').save(OUT, quality=88, method=6)
    print('saved', OUT, os.path.getsize(OUT) // 1024, 'KB')


if __name__ == '__main__':
    main()
