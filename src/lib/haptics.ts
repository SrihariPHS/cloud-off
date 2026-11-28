import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export function successHaptic() {
  if (Platform.OS !== 'ios') {
    return;
  }

  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
    () => undefined,
  );
}

export function selectionHaptic() {
  if (Platform.OS !== 'ios') {
    return;
  }

  void Haptics.selectionAsync().catch(() => undefined);
}
