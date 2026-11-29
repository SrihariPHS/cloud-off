#!/usr/bin/env python3
"""Generate explanatory feature graphics from real CLOUD OFF screenshots."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "images"
SHOTS = ROOT / "docs" / "screenshots"

BG = "#F5F5F2"
INK = "#111111"
MUTED = "#686863"
BORDER = "#DEDED7"
BLUE = "#2684FF"
PALE = "#EAF4FF"
WHITE = "#FFFFFF"
GREEN = "#245B3D"
GREEN_BG = "#E8F1EB"
AMBER = "#76591D"
AMBER_BG = "#F4EEDF"

REGULAR = "/System/Library/Fonts/SFNS.ttf"
BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"


def font(size, bold=False):
    return ImageFont.truetype(BOLD if bold else REGULAR, size)


def save(image, name):
    path = OUT / name
    image.save(path, "WEBP", quality=88, method=6)
    print(f"Wrote {path.relative_to(ROOT)}")


def rounded_mask(size, radius):
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return mask


def phone(canvas, source, box, radius=30):
    x, y, w, h = box
    shadow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((x + 8, y + 14, x + w + 8, y + h + 14), radius=radius + 6, fill=(0, 0, 0, 35))
    canvas.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(14)))
    frame = Image.new("RGBA", (w, h), INK)
    shot = ImageOps.contain(Image.open(source).convert("RGB"), (w - 14, h - 14), Image.Resampling.LANCZOS)
    inner = Image.new("RGB", (w - 14, h - 14), BG)
    inner.paste(shot, ((w - 14 - shot.width) // 2, (h - 14 - shot.height) // 2))
    inner = inner.convert("RGBA")
    inner.putalpha(rounded_mask(inner.size, radius - 7))
    frame.alpha_composite(inner, (7, 7))
    mask = rounded_mask(frame.size, radius)
    frame.putalpha(mask)
    canvas.alpha_composite(frame, (x, y))


def header(draw, title, subtitle):
    draw.text((80, 62), title, font=font(58, True), fill=INK)
    draw.text((80, 138), subtitle, font=font(26), fill=MUTED)


def wrap_text(draw, text, text_font, max_width):
    lines = []
    current = ""
    for word in text.split():
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=text_font) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return "\n".join(lines)


def how_it_works():
    canvas = Image.new("RGBA", (1600, 900), BG)
    draw = ImageDraw.Draw(canvas)
    header(draw, "One button. One guided process.", "CLOUD OFF makes dozens of settings screens feel like one checklist.")
    steps = [
        ("1", "Find what matters", "The app shows only services that match your OS, manufacturer and installed apps."),
        ("2", "Change what’s possible", "Android master auto-sync changes through a real OS API and is read back."),
        ("3", "Confirm the rest", "Open the right app or Settings screen, follow the steps, then confirm."),
    ]
    for index, (number, title, body) in enumerate(steps):
        x = 80 + index * 500
        draw.rounded_rectangle((x, 236, x + 460, 570), radius=26, fill=WHITE, outline=BORDER, width=2)
        draw.ellipse((x + 28, 264, x + 88, 324), fill=INK)
        draw.text((x + 48, 274), number, font=font(25, True), fill=WHITE)
        draw.text((x + 28, 352), title, font=font(30, True), fill=INK)
        draw.multiline_text((x + 28, 408), wrap_text(draw, body, font(23), 404), font=font(23), fill=MUTED, spacing=10)
    phone(canvas, SHOTS / "ios-polished-home.png", (190, 626, 190, 416), radius=26)
    phone(canvas, SHOTS / "android-flow-master.png", (710, 626, 190, 416), radius=26)
    phone(canvas, SHOTS / "ios-service.png", (1230, 626, 190, 416), radius=26)
    save(canvas.convert("RGB"), "how-it-works.webp")


def status_guide():
    canvas = Image.new("RGBA", (1600, 900), BG)
    draw = ImageDraw.Draw(canvas)
    header(draw, "What the statuses actually mean.", "CLOUD OFF never treats a button colour as proof.")
    cards = [
        ("OFF · VERIFIED", "The operating system returned the real setting.", GREEN_BG, GREEN),
        ("OFF · YOU CONFIRMED", "You checked the setting. The app cannot independently verify it.", GREEN_BG, GREEN),
        ("ON · VERIFIED", "The operating system confirmed the setting is still enabled.", AMBER_BG, AMBER),
        ("MANUAL ACTION REQUIRED", "The app cannot change or verify this setting. Follow the steps.", "#ECECE7", MUTED),
    ]
    for index, (label, body, bg, fg) in enumerate(cards):
        x = 80 + (index % 2) * 760
        y = 238 + (index // 2) * 270
        draw.rounded_rectangle((x, y, x + 720, y + 230), radius=26, fill=bg)
        draw.ellipse((x + 30, y + 34, x + 78, y + 82), fill=fg)
        draw.text((x + 106, y + 34), label, font=font(30, True), fill=fg)
        draw.multiline_text((x + 30, y + 112), wrap_text(draw, body, font(25), 660), font=font(25), fill=INK, spacing=8)
    draw.text((80, 822), "Rule: no evidence, no OFF claim.", font=font(25, True), fill=INK)
    save(canvas.convert("RGB"), "status-guide.webp")


def integration_matrix():
    canvas = Image.new("RGBA", (1600, 1000), BG)
    draw = ImageDraw.Draw(canvas)
    header(draw, "What changes automatically.", "Everything else is guided, explicit and honest.")
    columns = [80, 610, 930, 1240]
    widths = [530, 320, 310, 280]
    labels = ["CONTROL", "AUTOMATIC", "GUIDED", "PROOF"]
    for x, w, label in zip(columns, widths, labels):
        draw.rounded_rectangle((x, 220, x + w, 286), radius=14, fill=INK)
        draw.text((x + 20, 240), label, font=font(20, True), fill=WHITE)
    rows = [
        ("Android master auto-sync", "Yes", "Fallback", "OS read-back"),
        ("Google Photos backup", "No", "Yes", "Your confirmation"),
        ("OneDrive camera backup", "No", "Yes", "Your confirmation"),
        ("WhatsApp chat backup", "No", "Yes", "Your confirmation"),
        ("iCloud Photos and Backup", "No", "Yes", "Your confirmation"),
        ("Chrome and Safari sync", "No", "Yes", "Your confirmation"),
    ]
    for index, row in enumerate(rows):
        y = 302 + index * 96
        for x, w, value in zip(columns, widths, row):
            draw.rounded_rectangle((x, y, x + w, y + 82), radius=14, fill=WHITE, outline=BORDER, width=1)
            color = GREEN if value == "Yes" and x == 610 else INK if x == 80 else MUTED
            draw.text((x + 20, y + 25), value, font=font(22, x == 0 or value == "Yes"), fill=color)
    draw.text((80, 916), "Android auto-sync does not replace app-specific backup controls.", font=font(23, True), fill=INK)
    save(canvas.convert("RGB"), "integration-matrix.webp")


def privacy_story():
    canvas = Image.new("RGBA", (1600, 900), BG)
    draw = ImageDraw.Draw(canvas)
    header(draw, "Private by design.", "The app is a local checklist, not a cloud service.")
    draw.rounded_rectangle((540, 250, 1060, 720), radius=38, fill=WHITE, outline=BORDER, width=2)
    draw.rounded_rectangle((650, 300, 950, 650), radius=38, fill=INK)
    draw.rounded_rectangle((680, 340, 920, 610), radius=22, fill=PALE)
    draw.text((730, 420), "LOCAL", font=font(38, True), fill=INK)
    draw.text((704, 482), "checklist", font=font(28), fill=MUTED)
    draw.text((686, 548), "on this phone", font=font(24), fill=MUTED)
    items = [
        (110, 280, "No account"),
        (110, 470, "No analytics"),
        (1130, 280, "No ads"),
        (1130, 470, "No server uploads"),
    ]
    for x, y, label in items:
        draw.rounded_rectangle((x, y, x + 350, y + 120), radius=24, fill=WHITE, outline=BORDER, width=2)
        draw.ellipse((x + 26, y + 38, x + 66, y + 78), fill=INK)
        draw.text((x + 86, y + 40), label, font=font(25, True), fill=INK)
    draw.text((80, 812), "Nothing in the cloud is deleted. Existing copies stay where they are.", font=font(25, True), fill=INK)
    save(canvas.convert("RGB"), "privacy-story.webp")


def feature_card(name, eyebrow, title, body, source, accent=BLUE):
    canvas = Image.new("RGBA", (1200, 630), BG)
    draw = ImageDraw.Draw(canvas)
    draw.text((64, 58), eyebrow, font=font(20, True), fill=accent)
    draw.text((64, 122), title, font=font(48, True), fill=INK)
    draw.multiline_text((64, 214), wrap_text(draw, body, font(25), 650), font=font(25), fill=MUTED, spacing=9)
    draw.rounded_rectangle((64, 508, 430, 566), radius=29, fill=INK)
    draw.text((92, 523), "CLOUD OFF", font=font(20, True), fill=WHITE)
    phone(canvas, source, (790, 54, 300, 654), radius=34)
    save(canvas.convert("RGB"), name)


if __name__ == "__main__":
    how_it_works()
    status_guide()
    integration_matrix()
    privacy_story()
    feature_card("feature-one-button.webp", "ONE BUTTON", "A guided shutdown, not a settings hunt.", "Relevant controls. Clear steps. One checklist that stays on your phone.", SHOTS / "ios-polished-home.png")
    feature_card("feature-real-android.webp", "REAL ANDROID CONTROL", "Write. Read back. Verify.", "Master auto-sync uses ContentResolver and reports the actual OS value.", SHOTS / "android-flow-master.png")
    feature_card("feature-iphone-guide.webp", "IPHONE GUIDE", "The right path, one step at a time.", "iOS restrictions are respected. Every manual action is explained clearly.", SHOTS / "ios-service.png")
    feature_card("feature-honest-status.webp", "HONEST STATUS", "No fake switches.", "OFF · VERIFIED and OFF · YOU CONFIRMED are always kept distinct.", SHOTS / "ios-confirmed-off.png", GREEN)
    feature_card("feature-safety-warning.webp", "SAFETY FIRST", "The warning comes first.", "Every flow starts with a safety warning. Turning off backups means new photos and files won't be backed up until you turn it back on.", SHOTS / "ios-polished-safety.png", AMBER)
    feature_card("feature-deep-link-gate.webp", "DEEP LINK GATE", "Even a direct link waits.", "Opening cloud-off://flow shows the safety warning first. The flow cannot start until you accept it.", SHOTS / "android-flow-deep-link-gate.png")
    feature_card("feature-local-only.webp", "LOCAL ONLY", "Nothing leaves your phone.", "Progress is stored in on-device storage only. Reset clears it without changing any phone or cloud setting.", SHOTS / "android-after-reset.png", GREEN)
    feature_card("feature-privacy-first.webp", "PRIVACY FIRST", "No account. No tracking.", "CLOUD OFF collects no data at all. It makes no network requests, has no server, and shows no ads.", SHOTS / "android-privacy.png")
