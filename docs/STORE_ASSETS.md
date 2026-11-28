# Store and repository images

All visuals use real app screenshots. No AI-generated UI is used.

## Repository images

| File | Size | Use |
| --- | --- | --- |
| `docs/images/cloud-off-banner.webp` | 1600×900 | README hero |
| `docs/images/social-preview.png` | 1280×640 | GitHub and social sharing |
| `docs/images/ios-preview.webp` | 1800×1200 | iPhone screenshot board |
| `docs/images/android-preview.webp` | 1800×1200 | Android screenshot board |
| `docs/images/architecture.svg` | 1440×820 | Architecture diagram |

## Store images

| File | Size | Use |
| --- | --- | --- |
| `assets/store/play-feature-graphic.png` | 1024×500 | Google Play feature graphic |
| `assets/store/ios-01-home.png` | 1290×2796 | iPhone home screenshot |
| `assets/store/ios-02-safety.png` | 1290×2796 | iPhone safety screenshot |
| `assets/store/ios-03-controls.png` | 1290×2796 | iPhone control screenshot |
| `assets/store/android-01-home.png` | 1080×2400 | Android home screenshot |
| `assets/store/android-02-system-control.png` | 1080×2400 | Android verified sync screenshot |
| `assets/store/android-03-app-guidance.png` | 1080×2400 | Android guided control screenshot |

Store screenshots show test progress from the audit. Capture fresh screenshots from a clean install before submission if you want a zero-progress listing.

## Regenerate

```bash
python3 scripts/generate-icons.py
python3 scripts/generate-repo-assets.py
```

The generator reads screenshots from `docs/screenshots/` and writes the repository and store images.
