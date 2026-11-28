import * as IntentLauncher from 'expo-intent-launcher';
import * as Linking from 'expo-linking';
import type { ServiceDestination } from '../domain/types';

export function destinationButtonLabel(
  destination: ServiceDestination,
): string | null {
  switch (destination.kind) {
    case 'androidSettings':
      return 'OPEN SETTINGS';
    case 'androidApp':
    case 'iosApp':
      return 'OPEN APP';
    case 'none':
      return null;
  }
}

export async function openServiceDestination(
  destination: ServiceDestination,
): Promise<void> {
  switch (destination.kind) {
    case 'none':
      return;
    case 'androidSettings':
      try {
        await IntentLauncher.startActivityAsync(destination.action);
        return;
      } catch {
        try {
          await IntentLauncher.startActivityAsync(IntentLauncher.ActivityAction.SETTINGS);
          return;
        } catch {
          throw new Error('Settings could not be opened on this device.');
        }
      }
    case 'androidApp':
      IntentLauncher.openApplication(destination.packageName);
      return;
    case 'iosApp':
      try {
        await Linking.openURL(destination.url);
        return;
      } catch {
        throw new Error('This app could not be opened. Use the steps shown instead.');
      }
  }
}
