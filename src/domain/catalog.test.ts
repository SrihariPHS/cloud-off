import {
  getServicesForDevice,
  SERVICES,
} from './catalog';
import { createDefaultProgress } from './progress';
import { getPendingFlowServices } from './status';
import type { DeviceProfile, ServiceId } from './types';

function device(
  platform: 'ios' | 'android',
  manufacturer: string,
  installedIds: ReadonlySet<ServiceId>,
): DeviceProfile {
  return { platform, manufacturer, installedServiceIds: installedIds };
}

describe('service catalog', () => {
  test('shows iPhone system controls and hides Android and Samsung controls', () => {
    const services = getServicesForDevice(device('ios', 'apple', new Set()));

    expect(services.some((service) => service.id.value === 'icloud-photos')).toBe(true);
    expect(services.some((service) => service.id.value === 'icloud-backup')).toBe(true);
    expect(services.some((service) => service.platform === 'android')).toBe(false);
    expect(services.some((service) => service.id.value === 'samsung-cloud-backup')).toBe(false);
    expect(services.some((service) => service.id.value === 'google-photos-ios')).toBe(false);
  });

  test('includes an iPhone app only when its URL scheme is available', () => {
    const googlePhotos = SERVICES.find(
      (service) => service.id.value === 'google-photos-ios',
    );
    if (!googlePhotos) {
      throw new Error('Missing Google Photos catalog entry.');
    }

    const services = getServicesForDevice(
      device('ios', 'apple', new Set([googlePhotos.id])),
    );

    expect(services.some((service) => service.id.value === 'google-photos-ios')).toBe(true);
    expect(services.some((service) => service.id.value === 'whatsapp-ios')).toBe(false);
  });

  test('adds Samsung-specific controls only on Samsung devices', () => {
    const samsung = getServicesForDevice(device('android', 'samsung', new Set()));
    const pixel = getServicesForDevice(device('android', 'google', new Set()));

    expect(samsung.some((service) => service.id.value === 'samsung-cloud-backup')).toBe(true);
    expect(samsung.some((service) => service.id.value === 'samsung-cloud-photos')).toBe(true);
    expect(pixel.some((service) => service.id.value === 'samsung-cloud-backup')).toBe(false);
  });

  test('has exactly one genuine OS write integration', () => {
    const automatic = SERVICES.filter(
      (service) => service.control.kind === 'androidMasterSync',
    );

    expect(automatic).toHaveLength(1);
    expect(automatic[0]?.id.value).toBe('android-master-sync');
    expect(automatic[0]?.platform).toBe('android');
  });

  test('places Android master sync first in the guided flow', () => {
    const progress = createDefaultProgress();
    const pending = getPendingFlowServices(SERVICES, progress);

    expect(pending[0]?.id.value).toBe('android-master-sync');
  });

  test('every service has actionable steps', () => {
    for (const service of SERVICES) {
      expect(service.steps.length).toBeGreaterThan(0);
      expect(service.summary.length).toBeGreaterThan(0);
    }
  });

  test('manual confirmation labels assert off rather than merely reviewed', () => {
    for (const service of SERVICES) {
      if (service.control.kind !== 'manual') {
        continue;
      }

      expect(service.control.confirmationLabel).not.toMatch(/REVIEWED|CHECKED/);
      expect(service.control.confirmationLabel).toMatch(/OFF|NO AUTOMATIC UPLOADS/);
    }
  });
});
