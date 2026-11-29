# CLOUD OFF — Privacy Policy

Effective date: 29 November 2026 · Version 1.0.0

CLOUD OFF is a local checklist and settings guide. It is not a cloud service,
and it has no server.

## Data CLOUD OFF collects

None. CLOUD OFF collects no personal data, no usage data and no diagnostics.

- **No account.** No registration, sign-in or profile.
- **No analytics.** No tracking, telemetry, advertising or third-party SDKs that
  collect data.
- **No personal-data access.** CLOUD OFF does not access your photos, contacts,
  files or messages, and requests no permission to do so.
- **No network requests from CLOUD OFF's own code.** The app makes no network
  requests and sends nothing anywhere.

## Data stored on your device

Your checklist progress (which settings you have reviewed or confirmed) is
stored only in the app's on-device storage. It never leaves your phone. On
iPhone it is excluded from iCloud backup. You can clear it at any time from
the in-app Privacy screen (RESET LOCAL CHECKLIST). Resetting the checklist
does not change any phone or cloud setting.

## Android permissions

CLOUD OFF's only custom permissions are:

- `READ_SYNC_SETTINGS` and `WRITE_SYNC_SETTINGS` — used to read, change and
  verify Android's master auto-sync setting, and to read the value back before
  reporting it.
- Package-visibility queries for known checklist apps (for example Google
  Photos, WhatsApp, OneDrive, Dropbox, Chrome, Samsung apps) — used only to
  detect whether those apps are installed so the guide can offer to open them.

The Expo/React Native runtime also declares the `INTERNET` permission. CLOUD
OFF's own code makes no network requests, and remote (over-the-air) updates
are disabled. Android app-data backup is disabled (`allowBackup=false`).

## What OFF means

- **OFF · VERIFIED** means the operating system returned the actual setting.
- **OFF · YOU CONFIRMED** means you checked the setting yourself. CLOUD OFF
  cannot independently verify another app's private settings.

## What CLOUD OFF never does

It never deletes cloud data, removes cloud backups, signs you out of
accounts, or uses accessibility automation to tap through another app.

## Children's privacy

CLOUD OFF collects no data from anyone, including children under 13, because
it collects no data at all.

## Changes to this policy

If this policy changes, the new version will be published here and the
in-app Privacy screen will be updated to match. The app itself will not
notify you, because it makes no network requests and cannot check for updates.

## Contact

Questions about this policy: [TO FILL — support email or contact URL]

---

*This policy mirrors the in-app Privacy screen (`src/app/privacy.tsx`) and
the Privacy section of the README. If they ever disagree, the in-app screen
is the source of truth for what the installed app does.*
