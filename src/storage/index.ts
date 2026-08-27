import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { MMKV } from 'react-native-mmkv';

const mmkv = Platform.OS === 'web'
  ? null
  : new MMKV({ id: 'app-storage', encryptionKey: 'frontendx-app-storage-key' });

export const storage = {
  getItem: async (key: string): Promise<string | null> => (
    Platform.OS === 'web' ? AsyncStorage.getItem(key) : (mmkv?.getString(key) ?? null)
  ),
  setItem: async (key: string, value: string): Promise<void> => {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(key, value);
      return;
    }
    mmkv?.set(key, value);
  },
  deleteItem: async (key: string): Promise<void> => {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(key);
      return;
    }
    mmkv?.delete(key);
  },
};
