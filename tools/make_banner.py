"""홈페이지용 던전 탐사 와이드 배너 (글자 없음, 캐릭터는 오른쪽).
게임에 들어 있는 직접 그린 도트 그림만 씁니다.

    python make_banner.py
→ ../assets/dungeon/banner-wide.webp (1920x720)
"""
import os
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
PIXEL = os.path.normpath(os.path.join(HERE, '..', '..', '던전탐사', 'outputs', 'DungeonUnity', 'Assets', 'Resources', 'Pixel'))
OUT = os.path.normpath(os.path.join(HERE, '..', 'assets', 'dungeon', 'banner-wide.webp'))


def sprite(name, scale):
    im = Image.open(os.path.join(PIXEL, name + '.png')).convert('RGBA')
    return im.resize((im.width * scale, im.height * scale), Image.NEAREST)


def glow(size, colour, radius):
    g = Image.new('RGBA', size, (0, 0, 0, 0))
    w, h = size
    ImageDraw.Draw(g).ellipse((w * .1, h * .1, w * .9, h * .9), fill=colour)
    return g.filter(ImageFilter.GaussianBlur(radius))


def main():
    W, H = 1920, 720
    img = Image.new('RGBA', (W, H), (16, 14, 22, 255))
    room = Image.open(os.path.join(PIXEL, 'room.png')).convert('RGBA')
    scale = max(W // room.width + 1, H // room.height + 1)
    room = room.resize((room.width * scale, room.height * scale), Image.NEAREST)
    img.alpha_composite(room.crop((0, 0, W, H)))
    img.alpha_composite(Image.new('RGBA', (W, H), (10, 8, 16, 150)))
    # 파티 뒤 따뜻한 빛, 리치 뒤 차가운 빛
    img.alpha_composite(glow((900, 560), (255, 180, 90, 120), 90), (560, 230))
    img.alpha_composite(glow((640, 640), (150, 110, 255, 130), 90), (1330, 60))
    floor = Image.new('RGBA', (W, 120), (0, 0, 0, 0))
    ImageDraw.Draw(floor).ellipse((760, 30, W - 30, 110), fill=(0, 0, 0, 150))
    img.alpha_composite(floor.filter(ImageFilter.GaussianBlur(16)), (0, 560))
    # 네 영웅
    s, x = 7, 640
    for name in ['paladin', 'hero', 'archer', 'mage']:
        sp = sprite(name, s)
        img.alpha_composite(sp, (x, 640 - sp.height))
        x += sp.width - 30
    lich = sprite('lich', 11)
    img.alpha_composite(lich, (W - lich.width - 60, 655 - lich.height))
    img.convert('RGB').save(OUT, 'WEBP', quality=88, method=6)
    print(OUT, img.size, os.path.getsize(OUT) // 1024, 'KB')


if __name__ == '__main__':
    main()
