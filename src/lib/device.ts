import * as Device from 'expo-device';
import * as Linking from 'expo-linking';
import { Platform } from 'react-native';
import { SERVICES } from '../domain/catalog';
import type {
  DeviceProfile,
  PlatformName,
  ServiceDefinition,
  ServiceId,
} from '../domain/types';
import { isAndroidPackageInstalled } from './android-sync';

async function isIosAppInstalled(schemes: readonly string[]): Promise<boolean> {
  const results = await Promise.all(
    schemes.map(async (scheme) => {
      try {
        return await Linking.canOpenURL(`${scheme}://`);
      } catch {
        return false;
      }
    }),
  );

  return results.some(Boolean);
}

async function isServiceInstalled(
  service: ServiceDefinition,
  platform: PlatformName,
): Promise<boolean> {
  switch (service.availability.kind) {
    case 'installedAndroid':
      return platform === 'android'
        ? isAndroidPackageInstalled(service.availability.packageName)
        : false;
    case 'installedIos':
      return platform === 'ios'
        ? isIosAppInstalled(service.availability.schemes)
        : false;
    case 'system':
    case 'manufacturer':
      return true;
  }
}

export async function detectDeviceProfile(): Promise<DeviceProfile | null> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return null;
  }

  const platform = Platform.OS;
  const installedServiceIds = new Set<ServiceId>();
  const optionalServices = SERVICES.filter(
    (service) =>
      service.platform === platform &&
      (service.availability.kind === 'installedAndroid' ||
        service.availability.kind === 'installedIos'),
  );

  await Promise.all(
    optionalServices.map(async (service) => {
      if (await isServiceInstalled(service, platform)) {
        installedServiceIds.add(service.id);
      }
    }),
  );

  return {
    platform,
    manufacturer: Device.manufacturer?.trim().toLowerCase() ?? '',
    installedServiceIds,
  };
}

export function deviceLabel(device: DeviceProfile): string {
  if (device.platform === 'ios') {
    return 'iPhone · Apple';
  }

  const manufacturer = device.manufacturer
    ? device.manufacturer.charAt(0).toUpperCase() + device.manufacturer.slice(1)
    : 'Android';

  return `Android · ${manufacturer}`;
}
