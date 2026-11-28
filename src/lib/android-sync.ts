import { Platform } from 'react-native';
import { z } from 'zod';
import CloudOffSyncModule, {
  type MasterSyncSnapshot,
} from '../../modules/cloud-off-sync';

const snapshotSchema = z.object({
  enabled: z.boolean().nullable(),
  canRead: z.boolean(),
  canWrite: z.boolean(),
  errorCode: z.string().nullable(),
});

export type MasterSyncResult =
  | { readonly kind: 'unsupported' }
  | { readonly kind: 'available'; readonly snapshot: MasterSyncSnapshot };

function parseSnapshot(value: unknown): MasterSyncSnapshot {
  return snapshotSchema.parse(value);
}

export async function getAndroidMasterSync(): Promise<MasterSyncResult> {
  if (Platform.OS !== 'android' || CloudOffSyncModule === null) {
    return { kind: 'unsupported' };
  }

  try {
    const snapshot = await CloudOffSyncModule.getMasterSyncState();
    return { kind: 'available', snapshot: parseSnapshot(snapshot) };
  } catch {
    return { kind: 'unsupported' };
  }
}

export async function setAndroidMasterSync(enabled: boolean): Promise<MasterSyncResult> {
  if (Platform.OS !== 'android' || CloudOffSyncModule === null) {
    return { kind: 'unsupported' };
  }

  try {
    const snapshot = await CloudOffSyncModule.setMasterSyncAutomatically(enabled);
    return { kind: 'available', snapshot: parseSnapshot(snapshot) };
  } catch {
    return { kind: 'unsupported' };
  }
}

export async function isAndroidPackageInstalled(packageName: string): Promise<boolean> {
  if (Platform.OS !== 'android' || CloudOffSyncModule === null) {
    return false;
  }

  try {
    return await CloudOffSyncModule.isPackageInstalled(packageName);
  } catch {
    return false;
  }
}
