import { NativeModule, requireNativeModule } from 'expo';
import { Platform } from 'react-native';
import type { MasterSyncSnapshot } from './CloudOffSync.types';

declare class CloudOffSyncModule extends NativeModule<{}> {
  getMasterSyncState(): Promise<MasterSyncSnapshot>;
  setMasterSyncAutomatically(enabled: boolean): Promise<MasterSyncSnapshot>;
  isPackageInstalled(packageName: string): Promise<boolean>;
}

function loadNativeModule(): CloudOffSyncModule | null {
  if (Platform.OS !== 'android') {
    return null;
  }

  try {
    return requireNativeModule<CloudOffSyncModule>('CloudOffSync');
  } catch {
    return null;
  }
}

export default loadNativeModule();
