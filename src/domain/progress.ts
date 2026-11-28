import { z } from 'zod';
import type { ServiceDefinition, ServiceId } from './types';

export const serviceStatusSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('notChecked') }),
  z.object({
    kind: z.literal('manualRequired'),
    reason: z.string().optional(),
  }),
  z.object({
    kind: z.literal('off'),
    verification: z.enum(['os', 'user']),
  }),
  z.object({
    kind: z.literal('on'),
    verification: z.literal('os'),
  }),
]);

export type ServiceStatus = z.infer<typeof serviceStatusSchema>;

export const progressSchema = z.object({
  version: z.literal(1),
  statuses: z.record(z.string(), serviceStatusSchema),
});

export type ProgressState = z.infer<typeof progressSchema>;

export function createDefaultProgress(): ProgressState {
  return { version: 1, statuses: {} };
}

export function setServiceStatus(
  progress: ProgressState,
  service: ServiceDefinition,
  status: ServiceStatus,
): ProgressState {
  return {
    ...progress,
    statuses: {
      ...progress.statuses,
      [service.id.value]: status,
    },
  };
}

export function clearServiceStatus(
  progress: ProgressState,
  serviceId: ServiceId,
): ProgressState {
  const statuses = { ...progress.statuses };
  delete statuses[serviceId.value];
  return { ...progress, statuses };
}
