# Changelog

## Unreleased

- Four new feature graphics in `docs/images/`: safety warning, deep-link gate, local-only storage and privacy first. The generator script (`scripts/generate-explanatory-assets.py`) now makes all twelve.
- 39-second explainer film (`assets/video/cloud-off-explainer.mp4`): the 24-second demo plus safety, guided-iPhone and privacy scenes. New `CloudOffExplainer` composition in `video/src/CloudOffFilm.tsx`.

## 1.0.0 — 29 November 2026

First release. CLOUD OFF is one private, guided place to review automatic
cloud backups and syncing on iPhone and Android.

- Real Android master auto-sync control: reads and writes
  `ContentResolver.setMasterSyncAutomatically(...)`, then reads the value back
  before reporting OFF · VERIFIED or ON · VERIFIED.
- Guided manual steps for app-specific backups (Google Photos, WhatsApp,
  OneDrive, Dropbox, Chrome, Samsung) and for all iPhone settings.
- Honest statuses: OFF · YOU CONFIRMED means you checked it yourself; the
  app never claims OS verification it does not have.
- Safety warning before the flow; the flow cannot start from the
  `cloud-off://flow` deep link until the warning is accepted.
- No account, analytics, tracking or ads. Checklist progress stays in
  app-local storage. No network requests from the app's own code.
- Full audit 28–29 November 2026: all P0–P2 findings fixed and verified
  (see `docs/AUDIT.md`). TypeScript, 14 unit tests, 4 native tests, lint,
  catalog integrity and Expo Doctor 20/20 passed; iOS and Android release
  builds succeeded.
- Store submission pack: `eas.json`, privacy policy, store listing copy and
  submission runbook (see `docs/SUBMISSION.md`).
- 24-second demo film (`assets/video/cloud-off-demo.mp4`) and explanatory
  graphics (`docs/images/`).
