/**
 * AsyncStorage for the app's own data. While sample data is showing, reads and
 * writes stay in memory, so looking around never touches saved settings.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isSampleMode } from './flag';
import { SAMPLE_PLACES } from './places';

export const PERSONAL_LOCATIONS_KEY = '@ferry_app_personal_locations';

const memory = new Map<string, string>();

export function clearSampleStorage(): void {
  memory.clear();
  memory.set(PERSONAL_LOCATIONS_KEY, JSON.stringify(SAMPLE_PLACES));
}

export const appStorage = {
  async getItem(key: string): Promise<string | null> {
    return isSampleMode() ? (memory.get(key) ?? null) : AsyncStorage.getItem(key);
  },
  async setItem(key: string, value: string): Promise<void> {
    if (isSampleMode()) memory.set(key, value);
    else await AsyncStorage.setItem(key, value);
  },
  async removeItem(key: string): Promise<void> {
    if (isSampleMode()) memory.delete(key);
    else await AsyncStorage.removeItem(key);
  },
};
