# CLOUD OFF

<p align="center">
  <img src="docs/images/cloud-off-banner.webp" alt="CLOUD OFF app banner with iPhone and Android screenshots" />
</p>

One private, guided place to review automatic cloud backups and syncing on iPhone and Android.

CLOUD OFF does one job: it makes the phone’s cloud settings easier to find, changes Android’s system-wide auto-sync setting through a real OS API, and guides you through everything that must be changed manually.

The iOS experience uses native push/modal transitions, subtle Reanimated press feedback, animated progress and status changes, restrained haptics, and reduced-motion fallbacks.

## Honest limits

- **Android master auto-sync is real.** The app reads and writes `ContentResolver.setMasterSyncAutomatically(...)`, then reads the value back before reporting OFF or ON.
- **App-specific backups are manual.** Google Photos, WhatsApp, OneDrive, Dropbox, Chrome and Samsung settings do not expose safe third-party write APIs. CLOUD OFF opens the app or a supported Settings screen and provides steps.
- **iPhone settings are guided-only.** Apple does not let third-party apps change or deep-link to arbitrary iCloud Settings pages.
- **OFF · YOU CONFIRMED is not OS verification.** It means you checked the setting yourself.
- **Nothing in the cloud is deleted.** Existing backups, photos, messages and files stay where they are.

## Screenshots

### iPhone

<p align="center">
  <img src="docs/images/ios-preview.webp" alt="CLOUD OFF iPhone home, safety and guided control screens" />
</p>

### Android

<p align="center">
  <img src="docs/images/android-preview.webp" alt="CLOUD OFF Android home, verified auto-sync and app guidance screens" />
</p>

Store-ready image sizes and regeneration commands are in [docs/STORE_ASSETS.md](docs/STORE_ASSETS.md).

## How it works

![How CLOUD OFF works](docs/images/how-it-works.webp)

![What each status means](docs/images/status-guide.webp)

![Which settings are real, guided or manual](docs/images/integration-matrix.webp)

![Privacy story](docs/images/privacy-story.webp)

Watch the 24-second demo: [assets/video/cloud-off-demo.mp4](assets/video/cloud-off-demo.mp4). Watch the 39-second explainer: [assets/video/cloud-off-explainer.mp4](assets/video/cloud-off-explainer.mp4). To re-render either, see [video/README.md](video/README.md).

## Requirements

- Node.js 22.13 or newer
- Xcode 26.4 or newer for iOS
- Android SDK 37 and JDK 21 for Android
- A development build is required because CLOUD OFF includes a local native Android module. Expo Go cannot run that integration.

## Run locally

```bash
npm install
npx expo prebuild --clean

# iOS Simulator
npm run ios

# Android emulator or device
npm run android
```

The first native build can take several minutes. After native code changes, rebuild the app; JavaScript changes use Fast Refresh.

## Verify

```bash
npm run verify
npx expo-doctor
```

`npm run verify` runs TypeScript, unit tests, lint and the catalog integrity check. The Android native module also has Robolectric tests:

```bash
cd android
./gradlew :cloud-off-sync:testDebugUnitTest
```

## Store submission

Ready to submit: audit passed, store images verified, demo video rendered. See [docs/SUBMISSION.md](docs/SUBMISSION.md) for the step-by-step runbook, [docs/STORE_LISTING.md](docs/STORE_LISTING.md) for paste-ready store copy, and [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md) for the privacy policy (host it at a public URL and fill in the support contact before submitting).

## Privacy

- No account, registration, analytics, tracking or ads.
- No access to photos, contacts, files or messages.
- Checklist progress is stored only in app-local storage.
- No CLOUD OFF server receives user information.
- Android’s only custom permissions are the two sync-settings permissions, plus package-visibility queries for known checklist apps. The Expo/React Native runtime also declares INTERNET; CLOUD OFF’s own code makes no network requests.
- Android app-data backup and Expo remote updates are disabled.

See [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md) for the exact integration matrix and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design.

## Architecture

<p align="center">
  <img src="docs/images/architecture.svg" alt="CLOUD OFF service catalog, device filter, app state, native Android module, manual guidance and local storage" />
</p>

## Project map

```text
src/app/                 Expo Router screens
src/components/          Reusable interface components
src/domain/              Service catalog, status model and progress schema
src/lib/                 Device detection, navigation, storage and Android bridge
src/state/               App-owned state and persistence
modules/cloud-off-sync/  Local Android native module and tests
plugins/                 Native configuration plugin
config/                  Shared Android package and iOS scheme targets
scripts/                 Repeatable verification and icon generation
```

## Regenerate the app icon

The icon is a clean interpretation of the supplied blue A mark.

```bash
python3 scripts/generate-icons.py
```
