"""홈페이지용 던전 탐사 와이드 배너 (글자 없음, 캐릭터는 오른쪽).
게임에 들어 있는 직접 그린 도트 그림만 씁니다.

    python make_banner.py
→ ../assets/dungeon/banner-wide.webp (1920x720)
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PIXEL = os.path.normpath(os.path.join(HERE, '..', '..', '던전탐사', 'outputs', 'DungeonUnity', 'Assets', 'Resources', 'Pixel'))
OUT = os.path.normpath(os.path.join(HERE, '..', 'assets', 'dungeon', 'banner-wide.webp'))


def main():
    """이끼 동굴 → 성문 → 심연이 어둠으로 이어지고, 영웅과 몬스터가 같은 도트 배율(6배)로 서 있어요. 왼쪽은 글자 자리라 어둡게."""
    K, w, h = 6, 320, 120
    img = Image.new('RGBA', (w, h), (12, 12, 24, 255))
    foot, top = h - 12, 216 - (h - 12)
    spans = [('bg_moss', -14), ('bg_camp', 96), ('bg_abyss', 206)]
    for name, x0 in spans:
        bg = Image.open(os.path.join(PIXEL, name + '.png')).convert('RGB').crop((0, top, 120, top + h))
        for x in range(120):
            X = x + x0
            if not 0 <= X < w:
                continue
            edge = min(x, 119 - x) / 26 if X < w - 26 else x / 26
            d = round(max(0, min(1, edge)) * 5) / 5 * (.45 if name == 'bg_moss' else .85)
            for y in range(h):
                c, o = bg.getpixel((x, y)), img.getpixel((X, y))
                n = tuple(int(b + (v - b) * d) for v, b in zip(c, (12, 12, 24)))
                img.putpixel((X, y), tuple(max(p, q) for p, q in zip(n, o)) + (255,))
    for name, x in (('paladin', 96), ('hero', 126), ('archer', 158), ('mage', 188), ('wolf', 222), ('shade', 254), ('lich', 284)):
        sp = Image.open(os.path.join(PIXEL, name + '.png')).convert('RGBA')
        img.alpha_composite(sp, (x, foot - sp.height))
    img = img.resize((w * K, h * K), Image.NEAREST)
    img.convert('RGB').save(OUT, 'WEBP', quality=90, method=6)
    print(OUT, img.size, os.path.getsize(OUT) // 1024, 'KB')


if __name__ == '__main__':
    main()
