import { SERVICES } from './catalog';
import { createDefaultProgress, setServiceStatus } from './progress';
import {
  getServiceStatus,
  presentStatus,
  summarizeServices,
} from './status';
import type { ServiceDefinition } from './types';

function service(id: string): ServiceDefinition {
  const found = SERVICES.find((candidate) => candidate.id.value === id);
  if (!found) {
    throw new Error(`Missing service: ${id}`);
  }
  return found;
}

describe('status presentation', () => {
  test('distinguishes OS verification from user confirmation', () => {
    expect(
      presentStatus({ kind: 'off', verification: 'os' }).label,
    ).toBe('OFF · VERIFIED');
    expect(
      presentStatus({ kind: 'off', verification: 'user' }).label,
    ).toBe('OFF · YOU CONFIRMED');
  });

  test('never labels an unchecked service as off', () => {
    const progress = createDefaultProgress();
    const status = getServiceStatus(progress, service('icloud-photos'));

    expect(status.kind).toBe('notChecked');
    expect(presentStatus(status).label).toBe('NOT CHECKED');
  });

  test('summarizes all four status kinds', () => {
    const services = [
      service('icloud-photos'),
      service('icloud-backup'),
      service('icloud-drive'),
      service('icloud-contacts'),
    ];
    let progress = createDefaultProgress();
    progress = setServiceStatus(progress, services[0], {
      kind: 'off',
      verification: 'user',
    });
    progress = setServiceStatus(progress, services[1], {
      kind: 'manualRequired',
    });
    progress = setServiceStatus(progress, services[2], {
      kind: 'on',
      verification: 'os',
    });

    expect(summarizeServices(services, progress)).toEqual({
      total: 4,
      off: 1,
      on: 1,
      manualRequired: 1,
      notChecked: 1,
    });
  });
});
