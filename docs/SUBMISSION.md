# CLOUD OFF — Submission runbook

How to take version 1.0.0 from the audited repo to both stores. Run the
commands from `/Users/srihari/Projects/cloud-off` on the Mac mini.

## What is already done

- Audit finished 28–29 Nov 2026: all P0–P2 findings fixed and verified
  (`docs/AUDIT.md`). TypeScript, 14 unit tests, 4 native tests, lint, catalog
  integrity and Expo Doctor 20/20 all passed; iOS and Android release builds
  succeeded.
- Store images verified 29 Nov 2026: app icon 1024×1024, iPhone screenshots
  1290×2796, Android screenshots 1080×2400, Play feature graphic 1024×500.
- Demo video rendered: `assets/video/cloud-off-demo.mp4` (2.7 MB, 24 seconds).
- `eas.json` added (development / preview / production profiles).
- Privacy policy written: `docs/PRIVACY_POLICY.md`.
- Listing copy written: `docs/STORE_LISTING.md`.

## Step 0 — Re-verify before building

The checks were last run during the audit. Re-run them; do not submit on a
stale green run.

```bash
npm run verify
npx expo-doctor
cd android && ./gradlew :cloud-off-sync:testDebugUnitTest
```

If anything fails, fix it and re-run. Do not skip this step.

## Step 1 — Accounts (needs you, cannot be automated)

- **Apple Developer Program** — enrol at developer.apple.com with an Apple
  ID. US$99/year. Needed for App Store Connect and for EAS to sign the iOS
  build. Two-factor authentication on the Apple ID is required.
- **Google Play Console** — create a developer account at
  play.google.com/console. US$25 one-time. Needed to publish the Android app.
- **Support contact** — fill the `[TO FILL]` placeholders in
  `docs/PRIVACY_POLICY.md` and `docs/STORE_LISTING.md` with a real support
  email or contact URL, and host the privacy policy at a public URL (for
  example GitHub Pages from this repo). Both stores require a privacy policy
  URL and Apple requires a support URL.

## Step 2 — EAS login and production builds

```bash
npx eas-cli@latest login
npx eas-cli@latest build --profile production --platform all
```

- The first iOS build will ask for Apple ID credentials and may ask to
  generate or upload a distribution certificate and provisioning profile.
  Let EAS manage credentials unless you already have your own.
- `autoIncrement` is on for production, so each build bumps the build
  number automatically.
- Wait for both builds to finish on EAS before submitting. Download and
  keep the build artefacts.

## Step 3 — App Store Connect

1. Create the app: name CLOUD OFF, bundle ID `app.cloudoff.mobile`, SKU of
   your choice, primary language English.
2. Paste the subtitle, keywords and description from `docs/STORE_LISTING.md`.
3. Upload the three iPhone screenshots in order. Consider fresh screenshots
   from a clean install first (the current ones show audit test progress).
4. Set the privacy policy URL and support URL, and complete App Privacy as
   **Data Not Collected**.
5. Answer the age-rating questionnaire (expect 4+), the export-compliance
   question (the app uses no non-exempt encryption;
   `ITSAppUsesNonExemptEncryption` is already `false` in `app.json`), and
   the advertising-identifier question (the app has no ads and no tracking).
6. Paste the review notes from `docs/STORE_LISTING.md`.
7. Submit the EAS build for review:

```bash
npx eas-cli@latest submit --platform ios --latest
```

## Step 4 — Google Play Console

1. Create the app: name CLOUD OFF, default language English, app or game:
   App, free.
2. Complete the store listing with the Play copy from
   `docs/STORE_LISTING.md`, the three screenshots and the feature graphic.
3. Complete the **Data safety** form: no data collected, no data shared.
   Complete the content-rating questionnaire (expect Everyone) and the
   target-audience declaration (the app is not directed at children; it
   collects no data from anyone).
4. Upload the AAB from the EAS build to an **internal track** first, then
   promote to production after testing:

```bash
npx eas-cli@latest submit --platform android --latest
```

   If `eas submit` cannot attach the Play service account, upload the AAB
   manually in Play Console instead.

## Step 5 — Pre-submission QA checklist (from the audit's residual risks)

- [ ] Physical Samsung Galaxy test: Samsung catalog filtering is only
  unit-tested; check One UI paths and Samsung Cloud behaviour on a real
  Galaxy.
- [ ] Physical iPhone test with Google Photos, WhatsApp, OneDrive, Dropbox
  and Chrome installed: URL-scheme detection was only exercised as
  "not installed" in the simulator.
- [ ] Fresh store screenshots from a clean install (zero checklist progress).
- [ ] Confirm the demo video plays and the explanatory graphics in
  `docs/images/` match the current screens.
- [ ] Decide on the three moderate npm advisories (`expo → @expo/fingerprint
  → minimatch`). The audit deliberately left them: the safe fix would
  downgrade Expo to SDK 52. This is build/tooling exposure, not a runtime
  data-exfiltration path in CLOUD OFF.
- [ ] Read the release notes once more: the INTERNET permission stays in the
  Android manifest because the runtime declares it; CLOUD OFF's own code
  makes no network requests.

## What still needs a person

- Apple Developer enrolment and payment, Google Play account and payment.
- Apple ID sign-in and 2FA during the first EAS build.
- A hosted privacy-policy URL and a support contact.
- Physical-device QA (Samsung + iPhone with the optional apps installed).
- Answering store-review questions if Apple or Google ask any.

Everything else — code, audit, assets, video, build config, policy, listing
copy and this runbook — is in the repo.
