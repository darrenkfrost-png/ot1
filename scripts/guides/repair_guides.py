"""
REPAIRS TO THE PATIENT GUIDES (23 December 2026).

Some guides carried a slip in the artwork: a repeated or missing bone number,
a misspelt word, or the designer's own notes ("Headline:", "Goal:", "Hero
Illustration"). Two were saved lying on their side. There are no source files, so each is mended here from the
picture itself: words are moved along in their own lettering, the gap is filled
with the colour around it, and a new number is drawn only where none existed.

The originals (gallery-NN.webp) are never written to. Mended copies are saved
as gallery-NNb.webp, so a returning visitor's browser cannot show an old copy.

    python scripts/guides/repair_guides.py      (run from the project folder)

No medical statement is changed. The two phrases that had to be read for sense
are marked CLINIC TO CONFIRM.
"""
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SRC = 'public/images/gallery-%s.webp'
INTER = 'public/fonts/inter-400-normal.woff2'
OUTFIT = 'public/fonts/outfit-400-normal.woff2'
ROBOTO = 'C:/Windows/Fonts/Roboto-Regular.ttf'
rng = np.random.default_rng(6)


def load(n):
    return np.asarray(Image.open(SRC % n).convert('RGB')).astype(np.float32).copy()


def cover(a, x0, y0, x1, y1, paper=None):
    """
    Fill a box by blending the rows just above and just below it, with the
    paper's own grain. Where lines of text sit too close for that, give `paper`:
    the share of the neighbourhood that is darker than the bare paper.
    """
    if paper is not None:
        near = a[max(0, y0 - 14):y1 + 14, x0:x1]
        flat = np.percentile(near, paper, axis=0)
        k = np.ones(41) / 41
        flat = np.stack([np.convolve(np.pad(flat[:, c], 20, 'edge'), k, 'valid') for c in range(3)], 1)
        a[y0:y1, x0:x1] = flat[None] + rng.normal(0, 0.8, (y1 - y0, x1 - x0, 1))
        return
    top = np.median(a[y0 - 3:y0, x0:x1], axis=0)
    bottom = np.median(a[y1:y1 + 3, x0:x1], axis=0)
    k = np.ones(15) / 15
    smooth = lambda r: np.stack([np.convolve(np.pad(r[:, c], 7, 'edge'), k, 'valid') for c in range(3)], 1)
    top, bottom = smooth(top), smooth(bottom)
    t = np.linspace(0, 1, y1 - y0)[:, None, None]
    grain = np.std(a[y0 - 3:y0, x0:x1] - top[None], axis=(0, 1)).mean()
    a[y0:y1, x0:x1] = top[None] * (1 - t) + bottom[None] * t + rng.normal(0, min(grain, 1.6), (y1 - y0, x1 - x0, 1))


def slide(a, x0, x1, y0, y1, to, paper=None):
    """Move a run of words left to `to`, and fill where it no longer is."""
    piece = a[y0:y1, x0:x1].copy()
    cover(a, to, y0, x1, y1, paper)
    a[y0:y1, to:to + (x1 - x0)] = piece


def rub_out(a, x0, y0, x1, y1, dark=True):
    """Remove one small character from shaded artwork, keeping the shading."""
    box = np.clip(a[y0:y1, x0:x1], 0, 255).astype(np.uint8)
    grey = cv2.cvtColor(box, cv2.COLOR_RGB2GRAY).astype(int)
    paper = np.median(np.concatenate([grey[0], grey[-1], grey[:, 0], grey[:, -1]]))
    ink = (paper - grey > 14) if dark else (grey - paper > 14)
    mask = np.zeros(a.shape[:2], np.uint8)
    mask[y0:y1, x0:x1] = cv2.dilate(ink.astype(np.uint8), np.ones((3, 3), np.uint8), iterations=1) * 255
    a[:] = cv2.inpaint(np.clip(a, 0, 255).astype(np.uint8), mask, 3, cv2.INPAINT_TELEA).astype(np.float32)


def ink_of(a, x0, y0, x1, y1):
    """A dark character lifted off its background, as an amount of ink from 0 to 1."""
    grey = a[y0:y1, x0:x1].mean(2)
    paper = np.median(np.concatenate([grey[0], grey[-1], grey[:, 0], grey[:, -1]]))
    return np.clip((paper - grey) / max(paper - grey.min(), 1), 0, 1)


def press(a, ink, x, y, colour):
    h, w = ink.shape
    a[y:y + h, x:x + w] = a[y:y + h, x:x + w] * (1 - ink[..., None]) + np.array(colour, np.float32) * ink[..., None]


def write(a, text, x, baseline, font, size, colour, weight=0.0, shadow=0):
    """Draw at four times the size and reduce, so it is as soft as the lettering round it."""
    s = 4
    layer = Image.new('L', (a.shape[1] * s, int(size * 3) * s), 0)
    f = ImageFont.truetype(font, int(size * s))
    ImageDraw.Draw(layer).text((x * s, int(size * 2) * s), text, font=f, fill=255, anchor='ls', stroke_width=int(round(weight * s)))
    ink = np.asarray(layer.resize((a.shape[1], int(size * 3)), Image.LANCZOS)).astype(np.float32) / 255
    y = int(baseline - int(size * 2))
    if shadow:
        soft = cv2.GaussianBlur(ink, (0, 0), 1.6)
        soft = np.roll(np.roll(soft, 1, 0), 1, 1) * shadow
        press(a, soft, 0, y, (12, 13, 16))
    press(a, ink, 0, y, colour)
    return f.getlength(text) / s


def save(a, n, turn=False):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    if turn:
        im = im.transpose(Image.ROTATE_270)  # they were saved reading up the page
    im.save(f'public/images/gallery-{n}b.webp', quality=90, method=6)
    small = im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
    small.save(f'public/images/small/gallery-{n}b.webp', quality=78, method=6)


def g14():  # neck bones read C1 C1 C2 C3 C4 C3; from the skull down they are C1 to C6
    a = load(14)
    two = ink_of(a, 164, 834, 177, 851)
    three = ink_of(a, 164, 869, 177, 886)
    four = ink_of(a, 161, 909, 175, 926)
    for box in [(163, 801, 175, 819), (164, 834, 177, 851), (164, 869, 177, 886), (161, 909, 175, 926), (155, 952, 168, 970)]:
        rub_out(a, *box)
    black = (12, 14, 18)
    press(a, two, 163, 802, black)
    press(a, three, 164, 834, black)
    press(a, four, 163, 869, black)
    write(a, '5', 163.4, 924, ROBOTO, 17.6, black, 0.42)
    write(a, '6', 156.6, 967, ROBOTO, 17.6, black, 0.42)
    # "Trigeminoce / ervical" broke in the wrong place: move the c
    c = a[942:961, 385:395].copy()
    cover(a, 385, 940, 408, 963, 90)
    write(a, '-', 385.8, 958, ROBOTO, 20, black, 0.5)
    a[962:981, 311:321] = np.minimum(a[962:981, 311:321], c)
    save(a, 14)


def g15():
    a = load(15)
    white = (236, 238, 240)
    cover(a, 139, 1011, 328, 1030, 35)
    write(a, 'foot bones and arch,', 141, 1026, INTER, 18.8, white, 0.0, 0.9)
    # CLINIC TO CONFIRM: "A tight tissue work on" read as "Soft tissue work on"
    piece = a[988:1010, 475:742].copy()
    cover(a, 413, 988, 742, 1010, 35)
    width = write(a, 'Soft ', 414, 1005.6, INTER, 18.8, white, 0.0, 0.9)
    to = int(round(414 + width)) - 2
    a[988:1010, to:to + piece.shape[1]] = piece
    # CLINIC TO CONFIRM: "the fascia that has reduction." ends at "the fascia."
    stop = a[1031:1050, 725:733].copy()
    cover(a, 563, 1031, 733, 1051, 35)
    a[1031:1050, 562:570] = stop
    save(a, 15)


def g57():  # lumbar bones read L1 L2 L4 L5 S1; there is no missing bone, only a missing number
    a = load(57)
    grey = (134, 138, 134)
    four = ink_of(a, 392, 476, 401, 486)
    five = ink_of(a, 387, 500, 401, 511)
    rub_out(a, 392, 475, 401, 487)
    rub_out(a, 392, 500, 401, 511)
    rub_out(a, 387, 525, 400, 536)
    write(a, '3', 393.0, 484, OUTFIT, 10.6, (120, 124, 118), 0.34)
    press(a, four * 0.95, 392, 500, grey)
    press(a, five * 0.95, 387, 525, grey)
    save(a, 57)


def g40():  # "This isn't has isn't a sign"
    a = load(40)
    slide(a, 290, 744, 1133, 1154, 220, 25)
    save(a, 40)


def g41():  # the brief was left in: "Goal: Use the Sailboat theme to explain..."
    a = load(41)
    slide(a, 357, 772, 70, 94, 13)
    cover(a, 11, 123, 356, 152)
    slide(a, 316, 535, 620, 652, 14)
    cover(a, 535, 620, 545, 652)
    cover(a, 11, 1107, 142, 1138)
    save(a, 41)


def g46():
    a = load(46)
    slide(a, 131, 534, 1072, 1101, 43)
    slide(a, 204, 750, 1151, 1174, 156, 85)  # "on your neck mesk jumps"
    save(a, 46)


def g33():
    a = load(33)
    slide(a, 100, 764, 101, 132, 37)
    slide(a, 148, 616, 190, 219, 37)
    save(a, 33)


def g47():
    a = load(47)
    slide(a, 154, 766, 1000, 1027, 35)
    save(a, 47)


def g45():
    a = load(45)
    cover(a, 24, 94, 210, 123)
    slide(a, 125, 552, 1185, 1210, 25)
    save(a, 45)


def g31():
    a = load(31)
    cover(a, 40, 763, 178, 795)
    save(a, 31)


def g26():
    a = load(26)
    cover(a, 36, 37, 270, 63)
    cover(a, 36, 931, 174, 957)
    save(a, 26)


def g24():
    a = load(24)
    cover(a, 26, 176, 67, 318)
    save(a, 24, turn=True)


def g22():
    save(load(22), 22, turn=True)


if __name__ == '__main__':
    for job in (g14, g15, g57, g40, g41, g46, g33, g47, g45, g31, g26, g24, g22):
        job()
        print(job.__name__, 'mended')
