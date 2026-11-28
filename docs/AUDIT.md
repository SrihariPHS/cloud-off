# CLOUD OFF audit

Audit date: 28–29 November 2026

## Method

The requested parallel subagent audit could not start because the subagent service hit its monthly usage limit. The five planned passes were therefore run directly:

1. iOS UI and flow testing on an iPhone 17 Simulator.
2. Android UI and device-integration testing on an API 35 emulator.
3. Native sync and state-correctness review.
4. Privacy and security review.
5. Catalog, content and accessibility review.

Device control used `xcrun simctl`, `idb`, `adb`, UI hierarchy dumps, screenshots, logs and real OS setting read-back. Findings below are evidence-backed; no claim is based only on compilation.

## Findings fixed during the audit

### P0 — Deep link bypassed the backup safety warning

**Reproduction before fix:** open `cloud-off://flow` directly. The flow mounted and its Android effect called `setMasterSyncAutomatically(false)` without showing the warning.

**Fix:** the safety gate now lives inside the flow route. `FlowRunner` cannot mount until the user accepts the warning. See `src/app/flow.tsx:16-44`.

**Verification after fix:**

- Android master sync was `u0=true` before opening the deep link.
- Opening `cloud-off://flow` left it `u0=true` and displayed the warning.
- Accepting the warning changed it to `u0=false`.
- Evidence: `docs/screenshots/android-flow-deep-link-gate.png`.

### P1 — OPEN APP showed Android’s generic resolver

**Reproduction before fix:** Google Photos → OPEN APP displayed “Complete action using using” with Settings, Calendar, Camera and Chrome instead of opening Google Photos.

**Fix:** use `IntentLauncher.openApplication(packageName)` instead of constructing a MAIN/LAUNCHER intent. See `src/lib/service-navigation.ts:38`.

**Verification after fix:** the resumed activity became `com.google.android.apps.photos/.home.HomeActivity`. Returning to CLOUD OFF left the setting at MANUAL ACTION REQUIRED; it did not invent an OFF state. Evidence: `docs/screenshots/android-open-app-resolver.png` records the old failure.

### P1 — “Reviewed/checked” was recorded as OFF

**Reproduction before fix:** buttons such as “I’ve reviewed Google Drive” and “I’ve checked other apps” wrote `verification: 'user'` with status OFF. A review is not proof that uploads are off.

**Fix:** confirmation labels now assert the actual condition: “NO AUTOMATIC UPLOADS ARE ON” or “I’VE TURNED OFF … BACKUPS”. A catalog test rejects REVIEWED/CHECKED labels. See `src/domain/catalog.ts:131,178,193,335,434,483,501,615` and `src/domain/catalog.test.ts`.

### P1 — Final summary could omit a setting that changed mid-flow

**Reproduction:** start the flow while a setting is OFF, change it in Settings while the flow is open, then finish. The frozen flow list could omit the newly ON setting from the summary.

**Fix:** the final summary now reads the full current service set, not the frozen pending list. See `src/app/flow.tsx:177`.

### P2 — Privacy copy understated Android permissions

**Reproduction:** privacy copy said the app requests only the two sync permissions, but the release manifest also contains INTERNET from the Expo/React Native runtime.

**Fix:** copy now distinguishes custom permissions from runtime permissions and states that CLOUD OFF’s own code makes no network requests and remote updates are disabled. See `src/app/privacy.tsx:75-82`.

### P2 — Chrome instructions assumed a Sync switch that newer versions may not show

**Fix:** instructions now cover both “Sync and Google services” and account-based versions, including sign-out when no Sync switch exists. See `src/domain/catalog.ts:326,606`.

## iOS and motion polish pass

| Before | After | Why |
| --- | --- | --- |
| All screen transitions disabled | Native iOS push transitions and a native modal for the guided flow | Matches platform hierarchy and preserves the interactive back gesture |
| Opacity-only button feedback | 120 ms UI-thread scale feedback with a custom Bézier curve | Responds on press-in without animating layout |
| Static progress bar | 220 ms UI-thread progress animation | Makes step and checklist progress readable without blocking interaction |
| Instant status replacement | Short opacity fade and layout transition | Communicates a state change without drawing attention |
| Safety sheet appeared instantly | Sliding iOS sheet with grabber; fade under reduced motion | Feels like a native interruption and respects accessibility settings |
| No completion feedback | iOS success/selection haptics paired with visual state | Adds restrained physical feedback at meaningful commits |

A release-build test caught and fixed an unsupported Reanimated CSS `cubic-bezier(...)` string that crashed iOS on first render. Press feedback now uses `withTiming` on the UI thread. Both release builds were rebuilt and relaunched without Reanimated errors. Reduced Motion was enabled on the iOS Simulator and the app rendered and navigated correctly.

Evidence: `docs/screenshots/ios-polished-home.png`, `ios-polished-safety.png`, `ios-polished-flow.png`, `ios-polished-flow-next.png`, `ios-press-feedback.png`, `ios-reduced-motion.png`, and `android-polished-home.png`.

## Verified passes

### Real Android integration

- `ContentResolver.setMasterSyncAutomatically(false)` changed the emulator’s OS state.
- Independent read-back with `adb shell dumpsys content` reported `Auto sync: u0=false`.
- Re-enabling through the app reported `Auto sync: u0=true`.
- The app displayed OFF · VERIFIED / ON · VERIFIED to match those values.
- Native tests cover verified read, write/read-back, missing write permission and unknown package behavior.
- Evidence: `docs/screenshots/android-master-sync-off.png` and `docs/screenshots/android-flow-master.png`.

### Honest manual states

- Opening Google Photos changed the control to MANUAL ACTION REQUIRED, not OFF.
- Confirming manually changed it to OFF · YOU CONFIRMED with explicit “cannot independently verify” copy.
- iPhone iCloud Photos behaved the same way.
- Evidence: `docs/screenshots/android-confirmed-off.png` and `docs/screenshots/ios-confirmed-off.png`.

### Safety and persistence

- Safety warning appears before the flow on both platforms.
- Existing cloud copies are explicitly described as not deleted.
- iPhone and Android progress survived force-stop and relaunch.
- Reset cleared manual confirmations without changing the real Android auto-sync setting.
- Evidence: `docs/screenshots/ios-safety-dialog.png`, `ios-home-persisted.png`, `android-home-persisted.png`, `android-after-reset.png`.

### Privacy and security

- No source network calls, analytics SDK, ads, account system or private iOS Settings URL schemes were found.
- No photo/contact/file/message permissions or usage descriptions are requested.
- Android release manifest contains INTERNET, READ_SYNC_SETTINGS and WRITE_SYNC_SETTINGS plus a signature-level internal receiver permission. Storage, overlay-window and vibration permissions are removed.
- Android `allowBackup=false`; Expo remote updates are disabled.
- iOS ATS arbitrary loads are disabled; local networking is allowed for development. URL-query schemes are limited to known optional apps.
- Checklist storage contains only status data and is excluded from iOS backup by AsyncStorage.

### UI and accessibility

- Home, category, detail, flow, warning, confirmation and privacy screens were exercised on both platforms.
- No blank screen, crash, clipped primary action or broken back/exit path remained in the tested flows.
- Controls expose accessibility roles/labels; status meaning is carried by text and icons, not colour alone.
- A 360×640-class Android layout was captured without horizontal clipping.
- Evidence: `docs/screenshots/android-small-home.png`, `android-small-service.png`, `ios-category.png`, `ios-service.png`, `ios-flow.png`.

### Automated checks

- TypeScript strict check: passed.
- Unit tests: 14 passed.
- Android native tests: 4 passed.
- ESLint: passed.
- Catalog integrity: 35 unique services, one real Android write integration.
- Expo Doctor: 20/20 checks passed.
- iOS development and release builds: succeeded.
- Android development build, release JS bundle, release manifest processing and signed release APK assembly: succeeded.
- Android release APK launched in airplane mode without Metro, rendered the full home screen, and changed real Android auto-sync from OFF to ON. Evidence: `docs/screenshots/android-release-offline.png`.
- iOS release build relaunched after Metro was stopped and rendered the full embedded-bundle home screen. Evidence: `docs/screenshots/ios-release-offline.png`.

## Residual risks and limits

1. **Samsung hardware was not available.** Samsung catalog filtering is unit-tested, but One UI paths and Samsung Cloud behaviour still need a physical Galaxy test.
2. **Optional iPhone apps were not installed in the simulator.** URL-scheme detection was exercised as “not installed”; positive detection and opening should be checked on a device with Google Photos, WhatsApp, OneDrive, Dropbox and Chrome installed.
3. **Third-party menus change.** Instructions are version-tolerant, but Google, Microsoft, Meta, Dropbox and Samsung can rename settings without notice.
4. **Production dependency audit:** three moderate advisories remain through `expo → @expo/fingerprint → minimatch`. The safe npm fix would downgrade Expo to SDK 52, so it was not applied. This is build/tooling exposure, not a runtime data-exfiltration path in CLOUD OFF.
5. **INTERNET remains in the Android release manifest** because the Expo/React Native runtime declares it. CLOUD OFF’s own source makes no network requests and remote updates are disabled.
6. **Development LogBox warning:** the warning was traced to Expo Router reporting a second mount during Android Activity relaunch while the audit changed display configuration and repeatedly delivered deep links. It is a debug-only relaunch warning, not a release crash; normal user navigation did not trigger it.
7. **Release binaries were not installed on physical devices.** Debug builds were exercised on simulators/emulator; signed store builds still require device QA and store review.
