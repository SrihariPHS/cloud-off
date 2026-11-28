# Architecture

## Problem

CLOUD OFF coordinates settings that are owned by different operating systems and apps. Most cannot be changed safely by a third-party app, and none can be inferred from a switch’s colour. The architecture must keep automatic OS changes, manual steps and user confirmations distinct while still presenting one simple flow.

## Chosen shape

A single on-device catalog drives every screen. Each catalog entry declares its platform, availability rule, category, control type, steps and optional destination. A provider owns progress and the only automatic integration. Screens read the provider; they do not invent service lists or statuses.

```text
service catalog ──> device filter ──> provider ──> screens
                         │              │
                         │              ├── AsyncStorage (local progress)
                         │              └── Android native module (master sync)
                         └── package / URL-scheme detection
```

### Core types

- `ServiceId` is an object, not a bare string, so route keys and storage keys cannot be mixed accidentally.
- `ServiceControl` is a discriminated union: `androidMasterSync` or `manual`.
- `ServiceStatus` is a discriminated union: `notChecked`, `manualRequired`, `off`, or `on`.
- `off` and `on` carry verification provenance. OS results and user confirmations render differently.
- `ProgressState` is derived from a Zod schema and parsed at the storage boundary.
- Native module payloads are parsed with Zod before entering the domain.

### One owner for state

`CloudOffProvider` owns:

- device detection and relevant services;
- checklist progress;
- Android master-sync read/write and read-back verification;
- foreground refresh of the real Android setting;
- persistence and reset.

A screen can request an action but cannot write a fake OS state. Manual confirmation is always recorded as `verification: 'user'`.

### Guided flow

The flow freezes its service list when it starts. Confirming a service removes it from the next run without causing index shifts during the current run. Android master sync is attempted first; the remaining services are presented one at a time.

### Native boundary

The local Expo module exposes only:

- `getMasterSyncState()`
- `setMasterSyncAutomatically(boolean)`
- `isPackageInstalled(packageName)`

The Kotlin controller checks permissions, performs the ContentResolver operation and reads the value back. A missing permission or failed verification becomes `manualRequired`; it never becomes OFF.

## Alternatives considered

1. **Backend coordinator or remote settings service.** Rejected because it would require accounts, upload device information and still could not change OS settings.
2. **Accessibility automation of Settings screens.** Rejected because it is brittle, privacy-invasive and unsafe across OS/app versions.
3. **Per-screen hard-coded service lists.** Rejected because device relevance, steps and counts would drift apart. The catalog is the single source of truth.
4. **Treating a user tap as OS verification.** Rejected because it would make the central privacy claim untrustworthy.

## Tradeoffs

- Manual confirmations are accepted, but clearly labelled as user-confirmed rather than OS-verified.
- Optional apps are hidden when package or URL-scheme detection says they are unavailable.
- The MVP uses a light, restrained interface instead of a theme engine.
- The catalog contains version-tolerant menu paths because manufacturers and apps rename Settings screens.
