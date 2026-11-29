# CLOUD OFF — Store listing copy

Paste-ready copy for App Store Connect and Google Play Console. All claims
match the README, the in-app Privacy screen and `docs/AUDIT.md`. Do not
invent features, prices or reviews.

## Shared facts

- App name: **CLOUD OFF**
- Version: 1.0.0 · Bundle ID / package: `app.cloudoff.mobile`
- Category: Utilities (App Store) / Tools (Google Play)
- Age rating: 4+ (App Store) / Everyone (Google Play)
- Price: free, no in-app purchases, no ads, no account
- Privacy policy URL: [TO FILL — host `docs/PRIVACY_POLICY.md`, e.g. GitHub Pages]
- Support URL: [TO FILL — support email or contact page]
- App icon: `assets/icon.png` — verified 1024×1024

## App Store

**Subtitle (29 of 30 characters):**

> Cloud backup, in your control

**Keywords (70 of 100 characters, comma-separated, no spaces):**

> cloud,backup,sync,privacy,photos,whatsapp,icloud,google,android,storage

**Description:**

> CLOUD OFF is one private, guided place to review automatic cloud backups
> and syncing on your phone.
>
> Your phone backs things up quietly — photos, chats, files. CLOUD OFF shows
> you which apps do it, and walks you through turning the automatic parts off.
>
> On Android, it really turns the master auto-sync switch off through the
> system itself, then reads the setting back and shows OFF · VERIFIED. For
> individual apps it opens the right place and gives you exact steps, and it
> never pretends a setting is off when it can't check it — that's OFF · YOU
> CONFIRMED.
>
> On iPhone, Apple doesn't let apps change iCloud settings, so CLOUD OFF
> guides you through each one by hand, step by step.
>
> Honest limits, built in:
> • Nothing in the cloud is deleted — your existing backups, photos and
> messages stay where they are.
> • No account, no analytics, no ads. Your checklist never leaves your phone.
> • Turning off auto-sync doesn't sign you out of anything.
>
> Before you start, CLOUD OFF shows a safety warning — turning off backups
> means new photos and files won't be backed up until you turn it back on.

**Screenshots (6.7" iPhone, 1290×2796, in order):**

1. `assets/store/ios-01-home.png` — Home
2. `assets/store/ios-02-safety.png` — Safety warning
3. `assets/store/ios-03-controls.png` — Controls

Note: these show test progress from the audit. Capture fresh screenshots
from a clean install before submission if you want a zero-progress listing
(see `docs/STORE_ASSETS.md`).

**App Privacy (nutrition label):** Data Not Collected. The app collects no
data, uses no analytics or tracking SDKs, and makes no network requests of
its own. See `docs/PRIVACY_POLICY.md`.

**Review notes for Apple:**

> CLOUD OFF is a guided checklist for the user's own cloud settings. On iOS
> it changes nothing itself — Apple does not allow third-party apps to change
> or deep-link to arbitrary iCloud Settings pages, so every iPhone step is
> manual guidance. The app uses no private APIs and no accessibility
> automation. Opening the flow from the `cloud-off://flow` deep link shows
> the safety warning first; the flow cannot start until the user accepts it.
> No demo account is needed — there is no sign-in.

## Google Play

**Short description (73 of 80 characters):**

> See which apps back up to the cloud — and switch auto-sync off, for real.

**Full description:** same text as the App Store description above.

**Screenshots (1080×2400, in order):**

1. `assets/store/android-01-home.png` — Home
2. `assets/store/android-02-system-control.png` — Verified sync control
3. `assets/store/android-03-app-guidance.png` — App guidance

**Feature graphic:** `assets/store/play-feature-graphic.png` — verified
1024×500.

**Data safety form:** No data collected, no data shared, no data uploaded
to any server. The app stores checklist progress only on the device.

**Permissions declared and why (matches the release manifest):**

- `READ_SYNC_SETTINGS` / `WRITE_SYNC_SETTINGS` — read, change and verify
  Android's master auto-sync setting.
- `INTERNET` — declared by the Expo/React Native runtime, not used by CLOUD
  OFF's own code.
- Package-visibility queries for known checklist apps — detect whether they
  are installed so the guide can offer to open them.

**Content rating questionnaire:** no violence, no sexual content, no
user-generated content, no ads, no in-app purchases, no account. Expect
Everyone.
