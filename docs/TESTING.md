# Testing and verification

## Automated checks

```bash
npm run verify
npx expo-doctor
cd android
./gradlew :cloud-off-sync:testDebugUnitTest
```

Covered behavior:

- TypeScript strict compilation;
- service relevance by platform, manufacturer and installed app;
- exactly one real Android write integration;
- guided-flow ordering and immutable local progress;
- storage schema rejection of malformed statuses;
- four-status summaries and verification labels;
- Android master-sync read, write/read-back, missing permission and unknown package behavior;
- lint, catalog integrity and Expo dependency/config checks.

## Native builds

- iOS development build: Xcode / iPhone Simulator.
- Android development build: Gradle / Android Emulator.
- Generated `ios/` and `android/` directories are intentionally ignored. Native behavior comes from `app.json`, `plugins/with-cloud-off.js` and `modules/cloud-off-sync/`.

## Device audit

The audit uses real simulator/emulator screenshots, UI hierarchy dumps, logs and Android setting read-back. See `docs/AUDIT.md` for findings and evidence after the audit pass.

## Manual test matrix

1. Launch on a clean install and confirm no personal-data permission prompt appears.
2. Open TURN OFF CLOUD and verify the backup-loss warning appears before any change.
3. On Android, verify master auto-sync changes and the app reports the read-back value.
4. Open a manual app control and verify returning does not mark it OFF automatically.
5. Confirm a manual setting and verify the label says OFF · YOU CONFIRMED.
6. Kill and relaunch the app; verify progress persists locally.
7. Reset the checklist; verify no phone or cloud setting is changed.
8. Review every relevant service on iPhone, Pixel-class Android and Samsung hardware/emulation where available.
