import type { ProgressState, ServiceStatus } from './progress';
import type { CategoryId, ServiceDefinition } from './types';

export interface StatusPresentation {
  readonly label: string;
  readonly detail: string;
  readonly tone: 'neutral' | 'success' | 'warning';
}

export interface ProgressSummary {
  total: number;
  off: number;
  on: number;
  notChecked: number;
  manualRequired: number;
}

export function getServiceStatus(
  progress: ProgressState,
  service: ServiceDefinition,
): ServiceStatus {
  return progress.statuses[service.id.value] ?? { kind: 'notChecked' };
}

export function presentStatus(status: ServiceStatus): StatusPresentation {
  switch (status.kind) {
    case 'notChecked':
      return {
        label: 'NOT CHECKED',
        detail: 'This setting has not been checked yet.',
        tone: 'neutral',
      };
    case 'manualRequired':
      return {
        label: 'MANUAL ACTION REQUIRED',
        detail:
          status.reason ??
          'CLOUD OFF cannot change or independently verify this setting. Follow the steps and confirm only after you check it.',
        tone: 'warning',
      };
    case 'off':
      return status.verification === 'os'
        ? {
            label: 'OFF · VERIFIED',
            detail: 'Verified by the operating system.',
            tone: 'success',
          }
        : {
            label: 'OFF · YOU CONFIRMED',
            detail:
              'You confirmed this setting is off. CLOUD OFF cannot independently verify it.',
            tone: 'success',
          };
    case 'on':
      return {
        label: 'ON · VERIFIED',
        detail: 'Verified as enabled by the operating system.',
        tone: 'warning',
      };
  }
}

export function summarizeServices(
  services: readonly ServiceDefinition[],
  progress: ProgressState,
): ProgressSummary {
  const summary: ProgressSummary = {
    total: services.length,
    off: 0,
    on: 0,
    notChecked: 0,
    manualRequired: 0,
  };

  for (const service of services) {
    const status = getServiceStatus(progress, service);
    switch (status.kind) {
      case 'off':
        summary.off += 1;
        break;
      case 'on':
        summary.on += 1;
        break;
      case 'notChecked':
        summary.notChecked += 1;
        break;
      case 'manualRequired':
        summary.manualRequired += 1;
        break;
    }
  }

  return summary;
}

export function summarizeCategory(
  category: CategoryId,
  services: readonly ServiceDefinition[],
  progress: ProgressState,
): ProgressSummary {
  return summarizeServices(
    services.filter((service) => service.category === category),
    progress,
  );
}

export function getPendingFlowServices(
  services: readonly ServiceDefinition[],
  progress: ProgressState,
): readonly ServiceDefinition[] {
  return services
    .filter((service) => getServiceStatus(progress, service).kind !== 'off')
    .sort(
      (left, right) =>
        Number(right.control.kind === 'androidMasterSync') -
        Number(left.control.kind === 'androidMasterSync'),
    );
}

export function categoryProgressLabel(summary: ProgressSummary): string {
  if (summary.total === 0) {
    return 'Not used on this device';
  }

  if (summary.off === summary.total) {
    return 'All off';
  }

  if (summary.off > 0) {
    return `${summary.off} of ${summary.total} off`;
  }

  if (summary.on > 0) {
    return `${summary.on} on · ${summary.notChecked + summary.manualRequired} to check`;
  }

  return 'Review';
}
