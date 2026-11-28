import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import { getServicesForDevice } from '../domain/catalog';
import {
  clearServiceStatus,
  createDefaultProgress,
  setServiceStatus,
  type ProgressState,
  type ServiceStatus,
} from '../domain/progress';
import {
  getServiceStatus,
  summarizeServices,
  type ProgressSummary,
} from '../domain/status';
import type { DeviceProfile, ServiceDefinition } from '../domain/types';
import {
  getAndroidMasterSync,
  setAndroidMasterSync,
  type MasterSyncResult,
} from '../lib/android-sync';
import { detectDeviceProfile } from '../lib/device';
import {
  clearProgress,
  loadProgress,
  saveProgress,
} from '../lib/storage';
import { openServiceDestination } from '../lib/service-navigation';

interface CloudOffContextValue {
  readonly ready: boolean;
  readonly device: DeviceProfile | null;
  readonly services: readonly ServiceDefinition[];
  readonly progress: ProgressState;
  readonly summary: ProgressSummary;
  readonly storageError: boolean;
  getStatus(service: ServiceDefinition): ServiceStatus;
  markManualAttempted(service: ServiceDefinition): void;
  confirmOff(service: ServiceDefinition): void;
  resetStatus(service: ServiceDefinition): void;
  resetAll(): Promise<void>;
  refreshMasterSync(): Promise<ServiceStatus>;
  setMasterSync(enabled: boolean): Promise<ServiceStatus>;
  openDestination(service: ServiceDefinition): Promise<void>;
}

const CloudOffContext = createContext<CloudOffContextValue | null>(null);

const NOT_CHECKED: ServiceStatus = { kind: 'notChecked' };

function statusFromMasterSync(result: MasterSyncResult): ServiceStatus {
  if (result.kind === 'unsupported') {
    return {
      kind: 'manualRequired',
      reason:
        'The Android integration is unavailable in this build. Open Android sync settings and confirm the change yourself.',
    };
  }

  const { snapshot } = result;
  if (snapshot.errorCode !== null || !snapshot.canRead || snapshot.enabled === null) {
    return {
      kind: 'manualRequired',
      reason:
        'Android did not allow CLOUD OFF to verify auto-sync. Open Android sync settings and confirm the change yourself.',
    };
  }

  return snapshot.enabled
    ? { kind: 'on', verification: 'os' }
    : { kind: 'off', verification: 'os' };
}

export function CloudOffProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [device, setDevice] = useState<DeviceProfile | null>(null);
  const [services, setServices] = useState<readonly ServiceDefinition[]>([]);
  const [progress, setProgress] = useState<ProgressState>(createDefaultProgress);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function initialise() {
      const [storedProgress, detectedDevice] = await Promise.all([
        loadProgress(),
        detectDeviceProfile(),
      ]);

      if (cancelled) {
        return;
      }

      const detectedServices = detectedDevice ? getServicesForDevice(detectedDevice) : [];
      setProgress(storedProgress);
      setDevice(detectedDevice);
      setServices(detectedServices);

      const masterService = detectedServices.find(
        (service) => service.control.kind === 'androidMasterSync',
      );

      if (masterService) {
        const result = await getAndroidMasterSync();
        const status = statusFromMasterSync(result);
        setProgress((current) => setServiceStatus(current, masterService, status));
      }

      if (!cancelled) {
        setReady(true);
      }
    }

    void initialise();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }

    void saveProgress(progress).catch(() => {
      setStorageError(true);
    });
  }, [progress, ready]);

  const refreshMasterSync = useCallback(async (): Promise<ServiceStatus> => {
    const masterService = services.find(
      (service) => service.control.kind === 'androidMasterSync',
    );

    if (!masterService) {
      return NOT_CHECKED;
    }

    const result = await getAndroidMasterSync();
    const status = statusFromMasterSync(result);
    setProgress((current) => setServiceStatus(current, masterService, status));
    return status;
  }, [services]);

  useEffect(() => {
    if (!ready) {
      return;
    }

    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void refreshMasterSync();
      }
    });

    return () => subscription.remove();
  }, [ready, refreshMasterSync]);

  const setMasterSync = useCallback(
    async (enabled: boolean): Promise<ServiceStatus> => {
      const masterService = services.find(
        (service) => service.control.kind === 'androidMasterSync',
      );

      if (!masterService) {
        return NOT_CHECKED;
      }

      const result = await setAndroidMasterSync(enabled);
      const status = statusFromMasterSync(result);
      setProgress((current) => setServiceStatus(current, masterService, status));
      return status;
    },
    [services],
  );

  const getStatus = useCallback(
    (service: ServiceDefinition) => getServiceStatus(progress, service),
    [progress],
  );

  const markManualAttempted = useCallback((service: ServiceDefinition) => {
    setProgress((current) =>
      setServiceStatus(current, service, { kind: 'manualRequired' }),
    );
  }, []);

  const confirmOff = useCallback((service: ServiceDefinition) => {
    setProgress((current) =>
      setServiceStatus(current, service, { kind: 'off', verification: 'user' }),
    );
  }, []);

  const resetStatus = useCallback((service: ServiceDefinition) => {
    setProgress((current) => clearServiceStatus(current, service.id));
  }, []);

  const resetAll = useCallback(async () => {
    setProgress(createDefaultProgress());
    setStorageError(false);
    await clearProgress();

    const masterService = services.find(
      (service) => service.control.kind === 'androidMasterSync',
    );

    if (masterService) {
      const result = await getAndroidMasterSync();
      const status = statusFromMasterSync(result);
      setProgress((current) => setServiceStatus(current, masterService, status));
    }
  }, [services]);

  const openDestination = useCallback(
    async (service: ServiceDefinition) => {
      markManualAttempted(service);

      if (service.control.kind === 'androidMasterSync') {
        await openServiceDestination({
          kind: 'androidSettings',
          action: 'android.settings.SYNC_SETTINGS',
        });
        return;
      }

      await openServiceDestination(service.control.destination);
    },
    [markManualAttempted],
  );

  const summary = useMemo(
    () => summarizeServices(services, progress),
    [services, progress],
  );

  const value = useMemo<CloudOffContextValue>(
    () => ({
      ready,
      device,
      services,
      progress,
      summary,
      storageError,
      getStatus,
      markManualAttempted,
      confirmOff,
      resetStatus,
      resetAll,
      refreshMasterSync,
      setMasterSync,
      openDestination,
    }),
    [
      ready,
      device,
      services,
      progress,
      summary,
      storageError,
      getStatus,
      markManualAttempted,
      confirmOff,
      resetStatus,
      resetAll,
      refreshMasterSync,
      setMasterSync,
      openDestination,
    ],
  );

  return (
    <CloudOffContext.Provider value={value}>
      {children}
    </CloudOffContext.Provider>
  );
}

export function useCloudOff(): CloudOffContextValue {
  const value = useContext(CloudOffContext);
  if (value === null) {
    throw new Error('useCloudOff must be used inside CloudOffProvider.');
  }

  return value;
}
