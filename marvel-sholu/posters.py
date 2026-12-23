"""Cuts the user's poster files into posters/NN.jpg (cinema release order, 00-38). Usage: posters.py <folder with the uploads>"""
import sys
from PIL import Image, ImageFilter
U = sys.argv[1]
load = lambda n: Image.open(f"{U}/{n}-image.jpg").convert("RGB")
grid, dvd = load("55a9c452"), load("c422bb9f")
X = [(0, 81), (83, 165), (167, 248), (250, 331), (333, 415)]
Y = [(0, 109), (112, 216), (219, 329), (332, 441), (443, 546)]
def g(r, c, y=None):
    x, (a, b) = X[c], y or Y[r]
    return grid.crop((x[0], a, x[1], b))
P = {0: g(0, 2), 1: g(0, 3), 2: g(0, 4), 3: g(1, 0), 4: g(0, 0), 5: load("4d2ddc22"), 6: g(1, 3), 7: load("f5f39dee"),
     8: g(1, 4), 9: g(2, 0), 10: load("4639056c"), 11: g(2, 3), 12: g(2, 4), 13: g(3, 3), 14: g(2, 1), 15: g(3, 1),
     16: g(3, 4), 17: dvd.crop((39, 31, 132, 160)), 18: load("88758414"), 19: g(4, 0), 20: g(0, 1), 21: load("e676ef5d"),
     22: g(4, 3), 23: load("b5f022fb"), 24: g(4, 4), 25: g(5, 0, (568, 650)), 26: load("3305bd47").crop((26, 0, 339, 547)),
     27: g(5, 2, (549, 662)), 28: g(5, 3, (565, 650)), 29: g(5, 4, (548, 651)), 30: g(6, 0, (661, 739)),
     31: g(6, 1, (657, 739)), 32: load("2b2fdd86"), 34: load("db2fbef1").crop((8, 8, 359, 536)), 35: load("c0e33e36"), 38: load("3b4906a8")}
A = 1.12 / 1.62
for i, im in P.items():
    w, h = im.size
    if w / h > A: d = (w - h * A) / 2; im = im.crop((round(d), 0, round(w - d), h))
    else: im = im.crop((0, 0, w, round(w / A)))          # keep the top, faces and titles sit there
    k = max(1, 740 / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    if i == 0: im.filter(ImageFilter.GaussianBlur(3.2)).save("posters/00.jpg", quality=92); continue   # seen very close: soft print, no JPEG blocks
    im.filter(ImageFilter.UnsharpMask(3, 60, 2)).save(f"posters/{i:02d}.jpg", quality=92)
load("4d2ddc22").resize((1095, 1641), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, 60, 2)).save("posters/wall.jpg", quality=92)
load("3b4906a8").resize((804, 1004), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, 60, 2)).save("posters/hall.jpg", quality=92)
print(len(P), "posters")
