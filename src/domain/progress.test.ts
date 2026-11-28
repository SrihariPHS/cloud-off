import { SERVICES } from './catalog';
import {
  clearServiceStatus,
  createDefaultProgress,
  progressSchema,
  setServiceStatus,
} from './progress';
import type { ServiceDefinition } from './types';

function service(id: string): ServiceDefinition {
  const found = SERVICES.find((candidate) => candidate.id.value === id);
  if (!found) {
    throw new Error(`Missing service: ${id}`);
  }
  return found;
}

describe('local progress', () => {
  test('updates status without mutating the previous state', () => {
    const initial = createDefaultProgress();
    const updated = setServiceStatus(initial, service('icloud-photos'), {
      kind: 'off',
      verification: 'user',
    });

    expect(initial.statuses).toEqual({});
    expect(updated.statuses['icloud-photos']).toEqual({
      kind: 'off',
      verification: 'user',
    });
  });

  test('clears a confirmation by service id', () => {
    const target = service('icloud-photos');
    const progress = setServiceStatus(createDefaultProgress(), target, {
      kind: 'off',
      verification: 'user',
    });

    expect(clearServiceStatus(progress, target.id).statuses).toEqual({});
  });

  test('rejects malformed stored data at the boundary', () => {
    expect(() =>
      progressSchema.parse({
        version: 1,
        statuses: { 'icloud-photos': { kind: 'off', verification: 'maybe' } },
      }),
    ).toThrow();
  });

  test('accepts the current storage schema', () => {
    const value = {
      version: 1,
      statuses: {
        'android-master-sync': { kind: 'off', verification: 'os' },
        'icloud-photos': { kind: 'manualRequired' },
      },
    };

    expect(progressSchema.parse(value)).toEqual(value);
  });
});
