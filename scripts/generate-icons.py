#!/usr/bin/env python3
"""Generate a clean app-icon interpretation of the supplied blue A mark."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)

BACKGROUND = (234, 244, 255, 255)
TOP_BLUE = (104, 188, 255, 255)
BOTTOM_BLUE = (38, 132, 255, 255)


def gradient(size, top, bottom):
    image = Image.new("RGBA", (size, size))
    pixels = image.load()
    for y in range(size):
        t = y / max(1, size - 1)
        color = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(4))
        for x in range(size):
            pixels[x, y] = color
    return image


def draw_a(size, padding_ratio=0.0, shadow=True):
    scale = 4
    canvas_size = size * scale
    padding = int(size * padding_ratio)
    inner = canvas_size - padding * 2

    mask = Image.new("L", (canvas_size, canvas_size), 0)
    draw = ImageDraw.Draw(mask)

    def point(x, y):
        return (round(padding + x * inner), round(padding + y * inner))

    outer = [
        point(0.27, 0.86),
        point(0.39, 0.86),
        point(0.47, 0.57),
        point(0.53, 0.57),
        point(0.61, 0.86),
        point(0.73, 0.86),
        point(0.56, 0.25),
        point(0.44, 0.25),
    ]
    draw.polygon(outer, fill=255)

    hole = [point(0.465, 0.405), point(0.535, 0.405), point(0.50, 0.545)]
    draw.polygon(hole, fill=0)

    mask = mask.filter(ImageFilter.GaussianBlur(1.5 * scale))
    mark = gradient(canvas_size, TOP_BLUE, BOTTOM_BLUE)
    mark.putalpha(mask)

    if shadow:
        alpha = mask.filter(ImageFilter.GaussianBlur(12 * scale))
        shadow_layer = Image.new("RGBA", mark.size, (20, 83, 160, 0))
        shadow_layer.putalpha(alpha.point(lambda value: round(value * 0.20)))
        shifted = Image.new("RGBA", mark.size, (0, 0, 0, 0))
        shifted.alpha_composite(shadow_layer, (0, round(10 * scale)))
        shifted.alpha_composite(mark)
        mark = shifted

    return mark.resize((size, size), Image.Resampling.LANCZOS)


def save_icon():
    background = Image.new("RGBA", (1024, 1024), BACKGROUND)
    background.alpha_composite(draw_a(1024, padding_ratio=0.10))
    background.convert("RGB").save(ASSETS / "icon.png", optimize=True)


def save_android():
    Image.new("RGBA", (1024, 1024), BACKGROUND).save(
        ASSETS / "android-icon-background.png", optimize=True
    )
    draw_a(512, padding_ratio=0.16).save(
        ASSETS / "android-icon-foreground.png", optimize=True
    )
    monochrome = draw_a(512, padding_ratio=0.16, shadow=False)
    alpha = monochrome.getchannel("A")
    monochrome_alpha = Image.new("RGBA", monochrome.size, (0, 0, 0, 0))
    monochrome_alpha.putalpha(alpha)
    monochrome_alpha.save(ASSETS / "android-icon-monochrome.png", optimize=True)


def save_splash_and_favicon():
    draw_a(512, padding_ratio=0.12).save(ASSETS / "splash-icon.png", optimize=True)
    draw_a(128, padding_ratio=0.08).resize((64, 64), Image.Resampling.LANCZOS).save(
        ASSETS / "favicon.png", optimize=True
    )


if __name__ == "__main__":
    save_icon()
    save_android()
    save_splash_and_favicon()
    print("Generated CLOUD OFF icon assets in assets/.")
