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

## Explanatory graphics

Generated 29 November 2026 by `scripts/generate-explanatory-assets.py`. All
use real app screenshots and the app's own copy.

| File | Size | Use |
| --- | --- | --- |
| `docs/images/how-it-works.webp` | 54 KB | How the guided review works |
| `docs/images/status-guide.webp` | 47 KB | What OFF · VERIFIED and OFF · YOU CONFIRMED mean |
| `docs/images/integration-matrix.webp` | 48 KB | Which settings are real, guided or manual |
| `docs/images/privacy-story.webp` | 29 KB | Privacy story |
| `docs/images/feature-one-button.webp` | 28 KB | One guided flow |
| `docs/images/feature-real-android.webp` | 33 KB | Real Android auto-sync control |
| `docs/images/feature-iphone-guide.webp` | 34 KB | Guided iPhone steps |
| `docs/images/feature-honest-status.webp` | 33 KB | Honest status reporting |
| `docs/images/feature-safety-warning.webp` | 30 KB | Safety warning first |
| `docs/images/feature-deep-link-gate.webp` | 27 KB | Deep link stops at the warning |
| `docs/images/feature-local-only.webp` | 29 KB | Checklist stays on the device |
| `docs/images/feature-privacy-first.webp` | 34 KB | No account, no tracking, no ads |

## Demo video

| File | Length | Size | Use |
| --- | --- | --- |
| `assets/video/cloud-off-demo.mp4` | 24 seconds | 2.7 MB | App demo film |
| `assets/video/cloud-off-explainer.mp4` | 39 seconds | 2.7 MB | App explainer film |

Re-render from `video/`: `npx remotion render CloudOffDemo ../assets/video/cloud-off-demo.mp4` (demo) or `npx remotion render CloudOffExplainer ../assets/video/cloud-off-explainer.mp4` (explainer). See [video/README.md](../video/README.md).

## Regenerate

```bash
python3 scripts/generate-icons.py
python3 scripts/generate-repo-assets.py
```

The generator reads screenshots from `docs/screenshots/` and writes the repository and store images.
