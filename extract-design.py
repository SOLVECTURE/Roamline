import json
import sys
from pathlib import Path
from PIL import Image
from pypdf import PdfReader

root = Path(__file__).parent
assets = root / 'public' / 'design'
reader = PdfReader(sys.argv[1])
screens = []
for index, page in enumerate(reader.pages, 1):
    screenshot = assets / f'screen-{index:02}.jpg'
    with Image.open(screenshot) as image:
        width, height = image.size
    lines = page.extract_text().replace('\ufffd', "'").splitlines()
    screens.append(dict(id=index, width=width, height=height, lines=lines))

(root / 'screens.json').write_text(json.dumps(screens, ensure_ascii=False), encoding='utf-8')
with Image.open(assets / 'screen-02.jpg') as image:
    for index in range(8):
        x = [294, 540, 785][index % 3]
        y = [232, 535, 838][index // 3]
        product = image.crop((x, y, x + 228, y + 228))
        # Cover the heart from the reference with nearby background.
        product.paste(product.crop((158, 0, 192, 35)), (194, 0))
        product.save(assets / f'product-{index + 1}.jpg', quality=94)
    image.crop((45, 17, 162, 44)).save(assets / 'logo.png')
    image.crop((45, 1193, 167, 1221)).save(assets / 'logo-footer.png')
with Image.open(assets / 'screen-01.jpg') as image:
    image.crop((411, 62, 1060, 514)).save(assets / 'hero.jpg', quality=95)
    for index, x in enumerate([47, 293, 539, 785], 1):
        image.crop((x, 621, x + 228, 876)).save(assets / f'category-{index}.jpg', quality=94)
with Image.open(assets / 'screen-60.jpg') as image:
    image.crop((47, 189, 551, 717)).save(assets / 'story.jpg', quality=94)
with Image.open(assets / 'screen-14.jpg') as image:
    shell = image.crop((128, 108, 576, 557))
    shell.paste(shell.crop((364, 7, 397, 42)), (407, 7))
    shell.save(assets / 'shell.jpg', quality=95)
with Image.open(assets / 'screen-63.jpg') as image:
    image.crop((45, 17, 162, 44)).save(assets / 'logo-dark.png')
with Image.open(assets / 'screen-01.jpg') as image:
    image.crop((606, 62, 1060, 514)).save(assets / 'body.jpg', quality=94)
with Image.open(assets / 'shell.jpg') as image:
    image.crop((139, 74, 348, 283)).save(assets / 'detail.jpg', quality=94)
