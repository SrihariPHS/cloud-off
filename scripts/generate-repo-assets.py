#!/usr/bin/env python3
"""Generate repository, social and store visuals from real app screenshots."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
IMAGES = DOCS / "images"
STORE = ROOT / "assets" / "store"
BRAND = ROOT / "assets" / "brand"
SCREENSHOTS = DOCS / "screenshots"

BACKGROUND = "#F5F5F2"
INK = "#111111"
MUTED = "#686863"
BLUE = "#2684FF"
PALE_BLUE = "#EAF4FF"
WHITE = "#FFFFFF"

FONT_REGULAR = "/System/Library/Fonts/SFNS.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"


def font(size, bold=False):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REGULAR, size)


def save(image, path, quality=88):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.suffix.lower() == ".webp":
        image.save(path, "WEBP", quality=quality, method=6)
    else:
        image.save(path, optimize=True)
    print(f"Wrote {path.relative_to(ROOT)}")


def rounded_mask(size, radius):
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return mask


def phone(canvas, screenshot_path, box, radius=34, border=9, shadow=True):
    x, y, width, height = box
    if shadow:
        shadow_layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        shadow_draw = ImageDraw.Draw(shadow_layer)
        shadow_draw.rounded_rectangle(
            (x + 10, y + 18, x + width + 10, y + height + 18),
            radius=radius + 8,
            fill=(17, 17, 17, 42),
        )
        shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(18))
        canvas.alpha_composite(shadow_layer)

    frame = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    frame_draw = ImageDraw.Draw(frame)
    frame_draw.rounded_rectangle(
        (0, 0, width - 1, height - 1),
        radius=radius,
        fill=(17, 17, 17, 255),
    )

    screenshot = Image.open(screenshot_path).convert("RGB")
    inner_size = (width - border * 2, height - border * 2)
    screenshot = ImageOps.contain(screenshot, inner_size, Image.Resampling.LANCZOS)
    inner = Image.new("RGB", inner_size, BACKGROUND)
    inner.paste(
        screenshot,
        (
            (inner_size[0] - screenshot.width) // 2,
            (inner_size[1] - screenshot.height) // 2,
        ),
    )
    inner = inner.convert("RGBA")
    inner.putalpha(rounded_mask(inner_size, radius - border))
    frame.alpha_composite(inner, (border, border))
    canvas.alpha_composite(frame, (x, y))


def banner():
    canvas = Image.new("RGBA", (1600, 900), BACKGROUND)
    draw = ImageDraw.Draw(canvas)

    icon = Image.open(ROOT / "assets" / "icon.png").convert("RGBA")
    icon = icon.resize((104, 104), Image.Resampling.LANCZOS)
    mask = rounded_mask(icon.size, 26)
    icon.putalpha(mask)
    canvas.alpha_composite(icon, (96, 82))

    draw.text((96, 222), "CLOUD OFF", font=font(92, True), fill=INK)
    draw.text((96, 336), "Your data. Your device.", font=font(42), fill=INK)
    draw.text(
        (96, 404),
        "One private, guided place to review cloud backups and syncing.",
        font=font(27),
        fill=MUTED,
    )

    bullets = [
        "Real Android auto-sync control",
        "Guided iPhone and Android checklists",
        "No accounts, ads, analytics or cloud deletion",
    ]
    for index, line in enumerate(bullets):
        by = 506 + index * 58
        draw.ellipse((98, by + 10, 110, by + 22), fill=BLUE)
        draw.text((130, by), line, font=font(25), fill=INK)

    draw.text((96, 804), "iPhone + Android  ·  Offline-first  ·  Local-only progress", font=font(21), fill=MUTED)

    phone(canvas, SCREENSHOTS / "ios-polished-home.png", (936, 94, 348, 756))
    phone(canvas, SCREENSHOTS / "android-flow-master.png", (1212, 142, 318, 690))
    save(canvas.convert("RGB"), IMAGES / "cloud-off-banner.webp", quality=86)


def social_preview():
    canvas = Image.new("RGBA", (1280, 640), BACKGROUND)
    draw = ImageDraw.Draw(canvas)
    icon = Image.open(ROOT / "assets" / "icon.png").convert("RGBA").resize((82, 82), Image.Resampling.LANCZOS)
    icon.putalpha(rounded_mask(icon.size, 20))
    canvas.alpha_composite(icon, (70, 58))
    draw.text((70, 176), "CLOUD OFF", font=font(70, True), fill=INK)
    draw.text((70, 268), "Your data. Your device.", font=font(34), fill=INK)
    draw.text((70, 326), "Control automatic cloud backups and syncing.", font=font(23), fill=MUTED)
    draw.text((70, 554), "iPhone + Android  ·  Private by design", font=font(20), fill=MUTED)
    phone(canvas, SCREENSHOTS / "ios-polished-home.png", (792, 52, 276, 600), radius=30, border=8)
    phone(canvas, SCREENSHOTS / "android-polished-home.png", (1018, 92, 224, 498), radius=28, border=7)
    save(canvas.convert("RGB"), IMAGES / "social-preview.png")


def preview(kind):
    is_ios = kind == "ios"
    canvas = Image.new("RGBA", (1800, 1200), BACKGROUND)
    draw = ImageDraw.Draw(canvas)
    draw.text((90, 64), "CLOUD OFF", font=font(54, True), fill=INK)
    draw.text(
        (90, 132),
        "iPhone preview" if is_ios else "Android preview",
        font=font(28),
        fill=MUTED,
    )

    if is_ios:
        shots = [
            ("Home", SCREENSHOTS / "ios-polished-home.png"),
            ("Safety first", SCREENSHOTS / "ios-polished-safety.png"),
            ("Guided controls", SCREENSHOTS / "ios-service.png"),
        ]
    else:
        shots = [
            ("Home", SCREENSHOTS / "android-polished-home.png"),
            ("Verified system control", SCREENSHOTS / "android-flow-master.png"),
            ("App-specific guidance", SCREENSHOTS / "android-flow-google-photos.png"),
        ]

    for index, (label, path) in enumerate(shots):
        x = 150 + index * 520
        phone(canvas, path, (x, 232, 320, 696), radius=32, border=8)
        draw.text((x, 962), label, font=font(25, True), fill=INK)
        draw.text((x, 1004), "Real app screenshot", font=font(20), fill=MUTED)

    save(canvas.convert("RGB"), IMAGES / f"{kind}-preview.webp", quality=86)


def play_feature_graphic():
    canvas = Image.new("RGBA", (1024, 500), INK)
    draw = ImageDraw.Draw(canvas)
    icon = Image.open(ROOT / "assets" / "icon.png").convert("RGBA").resize((92, 92), Image.Resampling.LANCZOS)
    icon.putalpha(rounded_mask(icon.size, 22))
    canvas.alpha_composite(icon, (58, 54))
    draw.text((58, 178), "CLOUD OFF", font=font(58, True), fill=WHITE)
    draw.text((58, 254), "Your data. Your device.", font=font(29), fill=WHITE)
    draw.text((58, 306), "Review cloud backups and syncing in one place.", font=font(20), fill="#C9C9C4")
    draw.text((58, 438), "No ads  ·  No analytics  ·  No cloud deletion", font=font(17), fill="#C9C9C4")
    phone(canvas, SCREENSHOTS / "android-flow-master.png", (676, 38, 198, 438), radius=26, border=7, shadow=False)
    phone(canvas, SCREENSHOTS / "ios-polished-home.png", (848, 66, 156, 340), radius=24, border=6, shadow=False)
    save(canvas.convert("RGB"), STORE / "play-feature-graphic.png")


def store_screenshots():
    ios_targets = [
        ("ios-01-home.png", "ios-polished-home.png"),
        ("ios-02-safety.png", "ios-polished-safety.png"),
        ("ios-03-controls.png", "ios-service.png"),
    ]
    for output_name, source_name in ios_targets:
        source = Image.open(SCREENSHOTS / source_name).convert("RGB")
        target = Image.new("RGB", (1290, 2796), BACKGROUND)
        fitted = ImageOps.contain(source, target.size, Image.Resampling.LANCZOS)
        target.paste(fitted, ((target.width - fitted.width) // 2, (target.height - fitted.height) // 2))
        save(target, STORE / output_name)

    android_targets = [
        ("android-01-home.png", "android-polished-home.png"),
        ("android-02-system-control.png", "android-flow-master.png"),
        ("android-03-app-guidance.png", "android-flow-google-photos.png"),
    ]
    for output_name, source_name in android_targets:
        source = Image.open(SCREENSHOTS / source_name).convert("RGB")
        target = ImageOps.fit(source, (1080, 2400), Image.Resampling.LANCZOS)
        save(target, STORE / output_name)


if __name__ == "__main__":
    banner()
    social_preview()
    preview("ios")
    preview("android")
    play_feature_graphic()
    store_screenshots()
