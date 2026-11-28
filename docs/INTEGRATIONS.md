# Integration matrix

## Automatic OS changes

| Control | Implementation | Verification |
| --- | --- | --- |
| Android master account auto-sync | `ContentResolver.getMasterSyncAutomatically()` and `setMasterSyncAutomatically(false)` in the local Kotlin module | Reads the value back after every write. Permission or verification failure becomes MANUAL ACTION REQUIRED. |

Android declares `READ_SYNC_SETTINGS` and `WRITE_SYNC_SETTINGS`. These are normal permissions in the current Android reference. The app never claims that master auto-sync disables Google Photos, OneDrive camera backup or every app-specific job.

## Guided controls

| Area | iPhone | Android / Samsung |
| --- | --- | --- |
| Photos | iCloud Photos; Google Photos, OneDrive and Dropbox when detected | Google Photos, OneDrive and Dropbox when installed; Samsung Cloud photo sync on Samsung |
| Device backup | iCloud Backup | Google device backup; Samsung Cloud backup on Samsung |
| Files | iCloud Drive; Google Drive and OneDrive review | Google Drive and OneDrive review |
| Contacts & calendars | iCloud and Google account sync | Google account sync; Samsung account sync on Samsung |
| Messages | iCloud Messages; WhatsApp when detected | WhatsApp when installed; Samsung Messages sync where available |
| Browsers & apps | Safari iCloud sync; Chrome sync when detected; other app checklist | Chrome sync when installed; other app checklist |

### Important product truths

- Google Drive and OneDrive do not automatically upload every file on a phone. Their entries are review controls, not imaginary global upload switches.
- Samsung Gallery’s old Gallery-to-OneDrive sync service ended on 30 September 2026 according to the product brief. OneDrive camera backup remains separate and has its own entry.
- iOS system Settings entries show instructions only. CLOUD OFF does not use private `App-Prefs:` URLs.
- Android Settings actions use public intents. If a manufacturer does not provide the requested screen, the app falls back to the main Settings app.
- No control deletes cloud-stored information.

## Primary references

- Android ContentResolver master sync: <https://developer.android.com/reference/android/content/ContentResolver#setMasterSyncAutomatically(boolean)>
- Android sync permissions: <https://developer.android.com/reference/android/Manifest.permission#READ_SYNC_SETTINGS> and <https://developer.android.com/reference/android/Manifest.permission#WRITE_SYNC_SETTINGS>
- Android Settings sync action: <https://developer.android.com/reference/android/provider/Settings#ACTION_SYNC_SETTINGS>
- Apple app Settings API: <https://developer.apple.com/documentation/uikit/uiapplication/opensettingsurlstring>
- Google Photos backup help: <https://support.google.com/photos/answer/6193313>
- Chrome sign-in/sign-out help: <https://support.google.com/chrome/answer/185277>
- Expo local modules: <https://docs.expo.dev/modules/get-started/>
- Expo IntentLauncher: <https://docs.expo.dev/versions/v58.0.0/sdk/intent-launcher/>

Menu labels change by OS and app version. The catalog uses tolerant paths and tells the user when labels vary.
