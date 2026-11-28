import appTargets from '../../config/app-targets.json';
import {
  createServiceId,
  type CategoryDefinition,
  type CategoryId,
  type DeviceProfile,
  type ServiceDefinition,
  type ServiceDestination,
} from './types';

export const CATEGORIES: Readonly<Record<CategoryId, CategoryDefinition>> = {
  photos: {
    title: 'Photos & videos',
    description: 'Camera rolls, photo libraries and automatic uploads.',
    icon: 'image',
  },
  backup: {
    title: 'Device backup',
    description: 'Phone and system backups kept by Apple, Google or Samsung.',
    icon: 'hard-drive',
  },
  files: {
    title: 'Files & documents',
    description: 'Cloud drives and automatic file uploads.',
    icon: 'folder',
  },
  contacts: {
    title: 'Contacts & calendar',
    description: 'Account sync for contacts, calendars and related data.',
    icon: 'users',
  },
  messages: {
    title: 'Messages',
    description: 'Chat history and message backups.',
    icon: 'message-square',
  },
  apps: {
    title: 'Browsers & other apps',
    description: 'Browser sync and other app-specific cloud backups.',
    icon: 'grid',
  },
};

const ios = (schemes: readonly string[]) => schemes.map((scheme) => `${scheme}://`);
const androidSettings = (action: string): ServiceDestination => ({
  kind: 'androidSettings',
  action,
});
const androidApp = (packageName: string): ServiceDestination => ({
  kind: 'androidApp',
  packageName,
});
const iosApp = (url: string): ServiceDestination => ({ kind: 'iosApp', url });

function manualControl(
  destination: ServiceDestination,
  confirmationLabel = "I'VE TURNED THIS OFF",
): ServiceDefinition['control'] {
  return { kind: 'manual', destination, confirmationLabel };
}

export const SERVICES: readonly ServiceDefinition[] = [
  {
    id: createServiceId('icloud-photos'),
    title: 'iCloud Photos',
    summary: 'Stops new photos and videos from uploading to iCloud.',
    category: 'photos',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Photos, then turn off iCloud Photos.',
      'If asked how to keep your copies, choose the option that keeps them on this iPhone.',
    ],
    note: 'Photos already in iCloud are not deleted. Removing downloaded photos from this iPhone is a separate action.',
  },
  {
    id: createServiceId('google-photos-ios'),
    title: 'Google Photos backup',
    summary: 'Turns off backup from this iPhone to Google Photos.',
    category: 'photos',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.googlePhotos },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.googlePhotos)[0]), "I'VE TURNED BACKUP OFF"),
    steps: [
      'Open Google Photos.',
      'Tap your profile picture, then Photos settings.',
      'Open Backup and turn off the backup switch.',
    ],
    note: 'Menu labels vary by Google Photos version. Existing cloud copies are not deleted.',
  },
  {
    id: createServiceId('onedrive-camera-ios'),
    title: 'OneDrive camera backup',
    summary: 'Stops new camera uploads from this iPhone to OneDrive.',
    category: 'photos',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.onedrive },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.onedrive)[0]), "I'VE TURNED CAMERA BACKUP OFF"),
    steps: [
      'Open OneDrive.',
      'Tap Me, then the settings gear.',
      'Open Camera upload and turn it off.',
    ],
    note: 'This is separate from the discontinued Samsung Gallery-to-OneDrive sync feature.',
  },
  {
    id: createServiceId('dropbox-camera-ios'),
    title: 'Dropbox camera uploads',
    summary: 'Stops automatic camera uploads to Dropbox.',
    category: 'photos',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.dropbox },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.dropbox)[0]), "I'VE TURNED CAMERA UPLOADS OFF"),
    steps: [
      'Open Dropbox.',
      'Tap Settings, then Camera uploads.',
      'Turn off camera uploads.',
    ],
    note: 'Existing files in Dropbox are not deleted.',
  },
  {
    id: createServiceId('other-photo-backups-ios'),
    title: 'Other photo backup apps',
    summary: 'Check any other app that uploads your camera roll.',
    category: 'photos',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }, "I'VE TURNED OFF OTHER PHOTO BACKUPS"),
    steps: [
      'Open each photo, gallery or backup app you use.',
      'Look for Backup, Camera upload, Cloud sync or Auto-save.',
      'Turn off every automatic upload switch you find.',
    ],
  },
  {
    id: createServiceId('icloud-backup'),
    title: 'iCloud Backup',
    summary: 'Stops automatic device backups to iCloud.',
    category: 'backup',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap iCloud Backup.',
      'Turn off Back Up This iPhone.',
    ],
    note: 'Existing iCloud backups are not deleted. Without another backup, a lost or damaged phone may mean lost data.',
  },
  {
    id: createServiceId('icloud-drive'),
    title: 'iCloud Drive',
    summary: 'Stops this iPhone from syncing files with iCloud Drive.',
    category: 'files',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Drive.',
      'Turn off Sync this iPhone or iCloud Drive.',
      'If Apps using iCloud is shown, review the apps listed there.',
    ],
    note: 'Files already in iCloud Drive stay in the cloud. Keep local copies before removing downloads.',
  },
  {
    id: createServiceId('google-drive-ios'),
    title: 'Google Drive',
    summary: 'Review automatic uploads and connected-device access.',
    category: 'files',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.googleDrive },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.googleDrive)[0]), "NO AUTOMATIC UPLOADS ARE ON"),
    steps: [
      'Open Google Drive.',
      'Review the menu and settings for any automatic upload or backup option.',
      'Review connected devices and sign out any device you no longer use.',
    ],
    note: 'Drive does not automatically upload every file on your phone. Uploads happen inside Drive and through connected apps.',
  },
  {
    id: createServiceId('onedrive-files-ios'),
    title: 'OneDrive files',
    summary: 'Review OneDrive uploads and offline files.',
    category: 'files',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.onedrive },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.onedrive)[0]), "NO AUTOMATIC UPLOADS ARE ON"),
    steps: [
      'Open OneDrive.',
      'Review Files for anything uploaded automatically.',
      'Review offline files and remove downloads you no longer need.',
    ],
    note: 'OneDrive does not automatically upload every iPhone file. Camera backup has its own control.',
  },
  {
    id: createServiceId('icloud-contacts'),
    title: 'iCloud Contacts',
    summary: 'Stops contacts from syncing through iCloud.',
    category: 'contacts',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Show All or Apps using iCloud, if shown.',
      'Turn off Contacts.',
    ],
    note: 'Keep a local copy of your contacts before changing sync. Existing iCloud copies are not deleted.',
  },
  {
    id: createServiceId('google-contacts-ios'),
    title: 'Google Contacts sync',
    summary: 'Stops the Gmail account from syncing contacts on this iPhone.',
    category: 'contacts',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Open Apps, then Contacts. On older iOS versions, open Contacts directly.',
      'Tap Accounts, then your Gmail or Google account.',
      'Turn off Contacts.',
    ],
    note: 'Skip this step if you do not have a Google account configured on this iPhone.',
  },
  {
    id: createServiceId('icloud-calendars'),
    title: 'iCloud Calendars',
    summary: 'Stops calendars from syncing through iCloud.',
    category: 'contacts',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Show All or Apps using iCloud, if shown.',
      'Turn off Calendars.',
    ],
    note: 'Existing cloud calendars are not deleted.',
  },
  {
    id: createServiceId('google-calendar-ios'),
    title: 'Google Calendar sync',
    summary: 'Stops the Gmail account from syncing calendars on this iPhone.',
    category: 'contacts',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Open Apps, then Calendar. On older iOS versions, open Calendar directly.',
      'Tap Accounts, then your Gmail or Google account.',
      'Turn off Calendars.',
    ],
    note: 'Skip this step if you do not have a Google account configured on this iPhone.',
  },
  {
    id: createServiceId('icloud-messages'),
    title: 'iCloud Messages',
    summary: 'Stops messages from syncing through iCloud.',
    category: 'messages',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Show All or Apps using iCloud, if shown.',
      'Turn off Messages. On older iOS versions, use Settings > Messages > iCloud.',
    ],
    note: 'Messages already in iCloud are not deleted.',
  },
  {
    id: createServiceId('whatsapp-ios'),
    title: 'WhatsApp chat backup',
    summary: 'Stops automatic WhatsApp backups to iCloud.',
    category: 'messages',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.whatsapp },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.whatsapp)[0]), "I'VE TURNED AUTO BACKUP OFF"),
    steps: [
      'Open WhatsApp.',
      'Tap Settings, then Chats.',
      'Tap Chat Backup, then Auto Backup.',
      'Choose Off.',
    ],
    note: 'Existing iCloud backups are not deleted.',
  },
  {
    id: createServiceId('safari-icloud'),
    title: 'Safari iCloud syncing',
    summary: 'Stops Safari tabs and browsing data from syncing through iCloud.',
    category: 'apps',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }),
    steps: [
      'Open Settings.',
      'Tap your name at the top, then tap iCloud.',
      'Tap Show All or Apps using iCloud, if shown.',
      'Turn off Safari. On older iOS versions, use Settings > Apps > Safari > iCloud.',
    ],
    note: 'Cloud copies of tabs and browsing data are not deleted.',
  },
  {
    id: createServiceId('chrome-sync-ios'),
    title: 'Chrome sync',
    summary: 'Stops Chrome from syncing browsing data to your Google account.',
    category: 'apps',
    platform: 'ios',
    availability: { kind: 'installedIos', schemes: appTargets.iosSchemes.chrome },
    control: manualControl(iosApp(ios(appTargets.iosSchemes.chrome)[0]), "I'VE TURNED SYNC OFF"),
    steps: [
      'Open Chrome.',
      'Tap Settings, then Sync and Google services or your account section.',
      'Turn off Sync if shown. If only Sign out is available, sign out to stop syncing.',
    ],
    note: 'Chrome versions differ. Signing out may be required on newer versions.',
  },
  {
    id: createServiceId('other-app-backups-ios'),
    title: 'Other app backups',
    summary: 'Check other apps for automatic backup or sync options.',
    category: 'apps',
    platform: 'ios',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }, "I'VE TURNED OFF OTHER APP BACKUPS"),
    steps: [
      'Open each app that stores personal information.',
      'Look for Backup, Sync, Auto-save or Cloud.',
      'Turn off every automatic upload or backup option you find.',
    ],
  },
  {
    id: createServiceId('android-master-sync'),
    title: 'Android auto-sync',
    summary: 'Turns off Android’s system-wide account auto-sync setting.',
    category: 'backup',
    platform: 'android',
    availability: { kind: 'system' },
    control: { kind: 'androidMasterSync' },
    steps: [
      'CLOUD OFF can read and change this setting through Android’s ContentResolver API.',
      'Turning it off pauses account sync across providers that respect the master setting.',
    ],
    note: 'Pausing sync can delay contacts, calendar and account changes. This does not necessarily disable individual app backups such as Google Photos or OneDrive camera backup. Review those separately.',
  },
  {
    id: createServiceId('google-photos-android'),
    title: 'Google Photos backup',
    summary: 'Turns off backup from this phone to Google Photos.',
    category: 'photos',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.googlePhotos,
    },
    control: manualControl(androidApp(appTargets.androidPackages.googlePhotos), "I'VE TURNED BACKUP OFF"),
    steps: [
      'Open Google Photos.',
      'Tap your profile picture, then Photos settings.',
      'Open Backup or Backup & sync.',
      'Turn off the backup switch.',
    ],
    note: 'Android auto-sync does not replace this app-specific setting. Existing cloud copies are not deleted.',
  },
  {
    id: createServiceId('samsung-cloud-photos'),
    title: 'Samsung Cloud photo sync',
    summary: 'Turns off Samsung Cloud sync for photos on this Galaxy device.',
    category: 'photos',
    platform: 'android',
    availability: { kind: 'manufacturer', manufacturer: 'samsung' },
    control: manualControl(androidSettings('android.settings.SETTINGS'), "I'VE TURNED SAMSUNG CLOUD PHOTOS OFF"),
    steps: [
      'Open Settings.',
      'Tap Samsung account, then Samsung Cloud.',
      'Tap Gallery or Photos and turn off sync.',
      'If the setting is inside Samsung Gallery instead, open Gallery > menu > Settings and look for Cloud sync.',
    ],
    note: 'Samsung Gallery’s old OneDrive sync service ended on 30 September 2026. OneDrive camera backup is a separate control.',
  },
  {
    id: createServiceId('onedrive-camera-android'),
    title: 'OneDrive camera backup',
    summary: 'Stops new camera uploads from this phone to OneDrive.',
    category: 'photos',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.onedrive,
    },
    control: manualControl(androidApp(appTargets.androidPackages.onedrive), "I'VE TURNED CAMERA BACKUP OFF"),
    steps: [
      'Open OneDrive.',
      'Tap Me, then the settings gear.',
      'Open Camera upload and turn it off.',
    ],
    note: 'This is separate from the discontinued Samsung Gallery-to-OneDrive sync feature.',
  },
  {
    id: createServiceId('dropbox-camera-android'),
    title: 'Dropbox camera uploads',
    summary: 'Stops automatic camera uploads to Dropbox.',
    category: 'photos',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.dropbox,
    },
    control: manualControl(androidApp(appTargets.androidPackages.dropbox), "I'VE TURNED CAMERA UPLOADS OFF"),
    steps: [
      'Open Dropbox.',
      'Tap Settings, then Camera uploads.',
      'Turn off camera uploads.',
    ],
    note: 'Existing files in Dropbox are not deleted.',
  },
  {
    id: createServiceId('other-photo-backups-android'),
    title: 'Other photo backup apps',
    summary: 'Check any other app that uploads your camera roll.',
    category: 'photos',
    platform: 'android',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }, "I'VE TURNED OFF OTHER PHOTO BACKUPS"),
    steps: [
      'Open each photo, gallery or backup app you use.',
      'Look for Backup, Camera upload, Cloud sync or Auto-save.',
      'Turn off every automatic upload switch you find.',
    ],
  },
  {
    id: createServiceId('google-device-backup'),
    title: 'Google device backup',
    summary: 'Turns off Google’s device backup where the manufacturer provides it.',
    category: 'backup',
    platform: 'android',
    availability: { kind: 'system' },
    control: manualControl(androidSettings('android.settings.BACKUP_SETTINGS'), "I'VE TURNED DEVICE BACKUP OFF"),
    steps: [
      'Open the backup settings.',
      'On Pixel and many devices, open Settings > System > Backup.',
      'On other devices, open Settings > Google > Backup.',
      'Turn off Back up by Google One or the manufacturer’s device backup switch.',
    ],
    note: 'This is separate from Google Photos backup and Android account auto-sync. Existing backups are not deleted.',
  },
  {
    id: createServiceId('samsung-cloud-backup'),
    title: 'Samsung Cloud device backup',
    summary: 'Turns off Samsung Cloud backups for this Galaxy device.',
    category: 'backup',
    platform: 'android',
    availability: { kind: 'manufacturer', manufacturer: 'samsung' },
    control: manualControl(androidSettings('android.settings.SETTINGS'), "I'VE TURNED SAMSUNG BACKUP OFF"),
    steps: [
      'Open Settings.',
      'Tap Samsung account, then Samsung Cloud.',
      'Tap Back up this phone.',
      'Turn off the backup options you want to stop.',
    ],
    note: 'Existing Samsung Cloud backups are not deleted. Turning them off can make a lost or damaged phone harder to restore.',
  },
  {
    id: createServiceId('google-drive-android'),
    title: 'Google Drive',
    summary: 'Review automatic uploads and connected-device access.',
    category: 'files',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.googleDrive,
    },
    control: manualControl(androidApp(appTargets.androidPackages.googleDrive), "NO AUTOMATIC UPLOADS ARE ON"),
    steps: [
      'Open Google Drive.',
      'Review the menu and settings for automatic upload or backup options.',
      'Review connected devices and sign out any device you no longer use.',
    ],
    note: 'Drive does not automatically upload every file on your phone. Uploads happen inside Drive and through connected apps.',
  },
  {
    id: createServiceId('onedrive-files-android'),
    title: 'OneDrive files',
    summary: 'Review OneDrive uploads and offline files.',
    category: 'files',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.onedrive,
    },
    control: manualControl(androidApp(appTargets.androidPackages.onedrive), "NO AUTOMATIC UPLOADS ARE ON"),
    steps: [
      'Open OneDrive.',
      'Review Files for anything uploaded automatically.',
      'Review offline files and remove downloads you no longer need.',
    ],
    note: 'OneDrive does not automatically upload every Android file. Camera backup has its own control.',
  },
  {
    id: createServiceId('google-contacts-android'),
    title: 'Google Contacts sync',
    summary: 'Turns off Contacts sync for your Google account.',
    category: 'contacts',
    platform: 'android',
    availability: { kind: 'system' },
    control: manualControl(androidSettings('android.settings.SYNC_SETTINGS'), "I'VE TURNED CONTACTS SYNC OFF"),
    steps: [
      'Open account sync settings.',
      'Tap your Google account, or open Passwords & accounts > Google if needed.',
      'Turn off Contacts.',
    ],
    note: 'Master auto-sync may already pause this. Check the individual account switch to confirm.',
  },
  {
    id: createServiceId('google-calendar-android'),
    title: 'Google Calendar sync',
    summary: 'Turns off Calendar sync for your Google account.',
    category: 'contacts',
    platform: 'android',
    availability: { kind: 'system' },
    control: manualControl(androidSettings('android.settings.SYNC_SETTINGS'), "I'VE TURNED CALENDAR SYNC OFF"),
    steps: [
      'Open account sync settings.',
      'Tap your Google account, or open Passwords & accounts > Google if needed.',
      'Turn off Calendar.',
    ],
    note: 'Master auto-sync may already pause this. Check the individual account switch to confirm.',
  },
  {
    id: createServiceId('samsung-account-sync'),
    title: 'Samsung account sync',
    summary: 'Reviews Samsung account sync on this Galaxy device.',
    category: 'contacts',
    platform: 'android',
    availability: { kind: 'manufacturer', manufacturer: 'samsung' },
    control: manualControl(androidSettings('android.settings.SYNC_SETTINGS'), "I'VE TURNED SAMSUNG SYNC OFF"),
    steps: [
      'Open account sync settings.',
      'Tap your Samsung account.',
      'Turn off Contacts, Calendar and any other personal-data sync you want to stop.',
    ],
    note: 'Samsung Cloud backup has a separate control.',
  },
  {
    id: createServiceId('whatsapp-android'),
    title: 'WhatsApp chat backup',
    summary: 'Stops automatic WhatsApp backups to Google Drive.',
    category: 'messages',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.whatsapp,
    },
    control: manualControl(androidApp(appTargets.androidPackages.whatsapp), "I'VE TURNED GOOGLE DRIVE BACKUP OFF"),
    steps: [
      'Open WhatsApp.',
      'Tap More options, then Settings.',
      'Tap Chats, then Chat backup.',
      'Turn off Google Drive backups.',
    ],
    note: 'Local phone backups are not cloud backups. Existing Google Drive backups are not deleted.',
  },
  {
    id: createServiceId('samsung-messages-sync'),
    title: 'Samsung Messages sync',
    summary: 'Turns off Samsung Cloud message sync where available.',
    category: 'messages',
    platform: 'android',
    availability: { kind: 'manufacturer', manufacturer: 'samsung' },
    control: manualControl(androidSettings('android.settings.SETTINGS'), "I'VE TURNED MESSAGE SYNC OFF"),
    steps: [
      'Open Settings.',
      'Tap Samsung account, then Samsung Cloud.',
      'Tap Messages and turn off sync.',
      'If it is not listed, open Samsung Messages > menu > Settings and look for a sync option.',
    ],
    note: 'Menu names vary by One UI version.',
  },
  {
    id: createServiceId('chrome-sync-android'),
    title: 'Chrome sync',
    summary: 'Stops Chrome from syncing browsing data to your Google account.',
    category: 'apps',
    platform: 'android',
    availability: {
      kind: 'installedAndroid',
      packageName: appTargets.androidPackages.chrome,
    },
    control: manualControl(androidApp(appTargets.androidPackages.chrome), "I'VE TURNED SYNC OFF"),
    steps: [
      'Open Chrome.',
      'Tap the three-dot menu, then Settings.',
      'Open Sync and Google services or your account section.',
      'Turn off Sync if shown. If only Sign out is available, sign out to stop syncing.',
    ],
    note: 'Chrome versions differ. Signing out may be required on newer versions.',
  },
  {
    id: createServiceId('other-app-backups-android'),
    title: 'Other app backups',
    summary: 'Check other apps for automatic backup or sync options.',
    category: 'apps',
    platform: 'android',
    availability: { kind: 'system' },
    control: manualControl({ kind: 'none' }, "I'VE TURNED OFF OTHER APP BACKUPS"),
    steps: [
      'Open each app that stores personal information.',
      'Look for Backup, Sync, Auto-save or Cloud.',
      'Turn off every automatic upload or backup option you find.',
    ],
  },
];

export function isCategoryId(value: string): value is CategoryId {
  return Object.keys(CATEGORIES).some((categoryId) => categoryId === value);
}

export function isServiceRelevant(
  service: ServiceDefinition,
  device: DeviceProfile,
): boolean {
  if (service.platform !== device.platform) {
    return false;
  }

  switch (service.availability.kind) {
    case 'system':
      return true;
    case 'manufacturer':
      return device.manufacturer.toLowerCase().includes(service.availability.manufacturer);
    case 'installedAndroid':
      return device.installedServiceIds.has(service.id);
    case 'installedIos':
      return device.installedServiceIds.has(service.id);
  }
}

export function getServicesForDevice(device: DeviceProfile): readonly ServiceDefinition[] {
  return SERVICES.filter((service) => isServiceRelevant(service, device));
}

export function findService(
  services: readonly ServiceDefinition[],
  id: string,
): ServiceDefinition | null {
  return services.find((service) => service.id.value === id) ?? null;
}
