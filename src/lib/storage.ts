import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createDefaultProgress,
  progressSchema,
  type ProgressState,
} from '../domain/progress';

const STORAGE_KEY = 'cloud-off.progress.v1';

export async function loadProgress(): Promise<ProgressState> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return createDefaultProgress();
    }

    const parsed: unknown = JSON.parse(stored);
    return progressSchema.parse(parsed);
  } catch {
    return createDefaultProgress();
  }
}

export async function saveProgress(progress: ProgressState): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export async function clearProgress(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
