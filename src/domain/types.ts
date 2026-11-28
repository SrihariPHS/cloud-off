export type PlatformName = 'ios' | 'android';

export interface ServiceId {
  readonly value: string;
}

export function createServiceId(value: string): ServiceId {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new Error(`Invalid service id: ${value}`);
  }

  return { value };
}

export type CategoryId = 'photos' | 'backup' | 'files' | 'contacts' | 'messages' | 'apps';

export interface CategoryDefinition {
  readonly title: string;
  readonly description: string;
  readonly icon: 'image' | 'hard-drive' | 'folder' | 'users' | 'message-square' | 'grid';
}

export type ServiceAvailability =
  | { readonly kind: 'system' }
  | { readonly kind: 'manufacturer'; readonly manufacturer: 'samsung' }
  | { readonly kind: 'installedAndroid'; readonly packageName: string }
  | { readonly kind: 'installedIos'; readonly schemes: readonly string[] };

export type ServiceDestination =
  | { readonly kind: 'none' }
  | { readonly kind: 'androidSettings'; readonly action: string }
  | { readonly kind: 'androidApp'; readonly packageName: string }
  | { readonly kind: 'iosApp'; readonly url: string };

export type ServiceControl =
  | { readonly kind: 'androidMasterSync' }
  | {
      readonly kind: 'manual';
      readonly destination: ServiceDestination;
      readonly confirmationLabel: string;
    };

export interface ServiceDefinition {
  readonly id: ServiceId;
  readonly title: string;
  readonly summary: string;
  readonly category: CategoryId;
  readonly platform: PlatformName;
  readonly availability: ServiceAvailability;
  readonly control: ServiceControl;
  readonly steps: readonly string[];
  readonly note?: string;
}

export interface DeviceProfile {
  readonly platform: PlatformName;
  readonly manufacturer: string;
  readonly installedServiceIds: ReadonlySet<ServiceId>;
}
