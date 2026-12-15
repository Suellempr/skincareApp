import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppData } from '../types/AppData';

const PREFIX = '@skincare/';
type Key = keyof AppData;

const isObject = (v: unknown): v is object => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Lê tudo. O que estiver ausente ou corrompido usa o valor padrão. */
export async function loadData(defaults: AppData): Promise<{ data: AppData; failed: boolean }> {
  let failed = false;

  async function read<K extends Key>(key: K): Promise<AppData[K]> {
    try {
      const raw = await AsyncStorage.getItem(PREFIX + key);
      if (raw === null) {
        // Grava o padrão para que a data de criação não mude na próxima abertura.
        await AsyncStorage.setItem(PREFIX + key, JSON.stringify(defaults[key]));
        return defaults[key];
      }
      try {
        const value: unknown = JSON.parse(raw);
        const sameShape = Array.isArray(defaults[key]) ? Array.isArray(value) : isObject(value);
        if (sameShape) return value as AppData[K];
      } catch {
        // JSON inválido: tratado abaixo
      }
      // Guarda uma cópia antes que um próximo salvamento sobrescreva.
      await AsyncStorage.setItem(`${PREFIX}${key}:corrupt`, raw);
      failed = true;
    } catch {
      failed = true;
    }
    return defaults[key];
  }

  const data: AppData = {
    routines: await read('routines'),
    tasks: await read('tasks'),
    completions: await read('completions'),
    diary: await read('diary'),
    favorites: await read('favorites'),
    reminders: await read('reminders'),
    preferences: { ...defaults.preferences, ...(await read('preferences')) },
  };
  return { data, failed };
}

export async function saveData<K extends Key>(key: K, value: AppData[K]): Promise<void> {
  await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
}

export async function clearData(): Promise<void> {
  const keys = await AsyncStorage.getAllKeys();
  await Promise.all(keys.filter((k) => k.startsWith(PREFIX)).map((k) => AsyncStorage.removeItem(k)));
}
