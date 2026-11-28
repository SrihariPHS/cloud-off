# Contributing to CLOUD OFF

CLOUD OFF handles phone settings that can affect data access and recovery. Small, verifiable changes are more useful than broad feature additions.

## Before you start

- Read [README.md](README.md) and [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md).
- Use Node.js 22.13 or newer.
- Use Expo SDK-compatible packages through `npx expo install`.
- Do not edit generated `ios/` or `android/` directories. Change `app.json`, config plugins, or local native modules instead.
- Never add a switch that reports OFF without evidence from the OS or an explicit user confirmation.

## Run the checks

```bash
npm install
npm run verify
npx expo-doctor
```

Run the Android native tests after changing `modules/cloud-off-sync/`:

```bash
cd android
./gradlew :cloud-off-sync:testDebugUnitTest
```

## Add a service

Add one entry to `src/domain/catalog.ts`. Include the platform, category, availability rule, control type, steps, and safety note. Update `config/app-targets.json` when the service needs a package or URL scheme.

Keep these rules:

- A native write must read the value back before reporting OFF or ON.
- Manual controls must never imply OS verification.
- Do not use accessibility automation or private Settings URLs.
- Do not request access to photos, contacts, files, or messages unless a real feature needs it.
- Do not delete cloud data.

## Add an image

Capture the real app on a simulator or device. Put audit screenshots in `docs/screenshots/`, then regenerate the repository and store visuals:

```bash
python3 scripts/generate-icons.py
python3 scripts/generate-repo-assets.py
```

Do not use AI-generated app UI. Product screenshots must show the real interface.

## Pull requests

Keep the change focused. Include the following in the PR description:

- The problem and the proposed fix.
- The files or screens that changed.
- The commands you ran and their results.
- Any OS, manufacturer, or physical-device limits that remain.
