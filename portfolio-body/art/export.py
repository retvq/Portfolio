# The painted skies as WebP, wide (-w) and tall (-p):  python3 art/skies.py, then python3 art/export.py
# (the drifting clouds are made by art/clouds.py)
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
total = 0
for sky in ['day', 'white', 'dawn', 'gold', 'dusk', 'night']:
    for shape, quality in (('w', 62), ('p', 60)):
        out = f'{HERE}/../site/sc/{sky}-{shape}.webp'
        Image.open(f'{HERE}/out/{sky}-{shape}.png').save(out, quality=quality, method=6)
        total += os.path.getsize(out)
print('skies', total // 1024, 'KB')
