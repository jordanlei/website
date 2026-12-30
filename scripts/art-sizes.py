"""Make the web sizes of the paintings: public/images/art/sized/<name>-{800,1600}.jpg.

Photos of canvas carry the weave (a fine grid, about 5 px a thread) and glints of
light on the paint. Scaled down by the browser, that grid beats against the
screen's pixels and shows as moire. Here each canvas photo first loses its glints
(a 3 px median, 5 px for the two with heavy glare) and is then blurred just enough that the weave sits below the
new size's resolution, before a Lanczos resize. Digital works are only resized.

Run: python3 scripts/art-sizes.py   (needs Pillow; add file names to do only those)
"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

ART = Path(__file__).resolve().parent.parent / 'public' / 'images' / 'art'
OUT = ART / 'sized'
WIDTHS = (800, 1600)
# Photographs of physical canvas or gold leaf (weave and glare to tame).
CANVAS = {'triptych-peacocks.jpg', 'triptych-tiger.jpg', 'triptych-cranes.jpg', 'rome.jpg', 'oregoncoast-acrylic.jpg',
          'oregoncoast-oil.jpg', 'niagarafalls-oil.jpg', 'cascais.jpeg', 'cerebellum.JPG', 'purkinje-studio.jpg',
          'hippocampus.JPG', 'pyramidalcell.JPG', 'ganglion.JPG', 'spinalcord.JPG'}
# Photos with heavy glare on the paint get a wider median.
GLARE = {'niagarafalls-oil.jpg', 'oregoncoast-oil.jpg'}
OTHER = {'johnsoanesmuseum.jpeg', 'spacedout.jpeg', 'peacocks.jpeg', 'axolotlfisherman.jpeg', 'birdsofny.jpeg', 'trevi.jpg'}

OUT.mkdir(exist_ok=True)
for name in sys.argv[1:] or sorted(CANVAS | OTHER):
    src = ImageOps.exif_transpose(Image.open(ART / name)).convert('RGB')
    if name in CANVAS:
        src = src.filter(ImageFilter.MedianFilter(5 if name in GLARE else 3))
    for width in WIDTHS:
        scale = min(1.0, width / src.width)
        im = src
        if name in CANVAS and scale < 1:
            # The weave's period after scaling is ~5*scale px; blur so it falls under 2 px.
            im = im.filter(ImageFilter.GaussianBlur(radius=0.45 / scale))
        if scale < 1:
            im = im.resize((width, round(src.height * scale)), Image.LANCZOS)
        im.save(OUT / f'{Path(name).stem}-{width}.jpg', quality=86, optimize=True, progressive=True)
    print(name)
