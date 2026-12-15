import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, AppState, StyleSheet, View } from 'react-native';

import { colors } from '../constants/colors';
import { createDefaultData } from '../data/defaults';
import { requestPermission, syncNotifications } from '../services/notifications';
import { clearData, loadData, saveData } from '../services/storage';
import type { AppData } from '../types/AppData';
import { toDateKey } from '../utils/date';
import { activeSchedule } from '../utils/reminders';

interface AppDataValue {
  data: AppData;
  /** Momento atual, atualizado a cada minuto e ao voltar para o app */
  now: Date;
  today: string;
  error: string | null;
  update: <K extends keyof AppData>(key: K, change: (current: AppData[K]) => AppData[K]) => void;
  /** Pede permissão e liga as notificações. Devolve false se foi negada. */
  enableNotifications: () => Promise<boolean>;
  resetAll: () => Promise<void>;
}

const Context = createContext<AppDataValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const latest = useRef<AppData | null>(null);

  const replace = useCallback((next: AppData) => {
    latest.current = next;
    setData(next);
  }, []);

  useEffect(() => {
    void loadData(createDefaultData(toDateKey(new Date()))).then((result) => {
      replace(result.data);
      if (result.failed) setError('Parte dos dados salvos não pôde ser lida.');
    });
  }, [replace]);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const timer = setInterval(tick, 60_000);
    const subscription = AppState.addEventListener('change', (state) => state === 'active' && tick());
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);

  const update = useCallback<AppDataValue['update']>(
    (key, change) => {
      const current = latest.current;
      if (!current) return;
      const value = change(current[key]);
      replace({ ...current, [key]: value });
      saveData(key, value).catch(() => setError('Não foi possível salvar. Tente novamente.'));
    },
    [replace],
  );

  const enableNotifications = useCallback(async () => {
    try {
      if (!(await requestPermission())) return false;
    } catch {
      setError('Não foi possível ativar as notificações neste aparelho.');
      return false;
    }
    update('preferences', (p) => ({ ...p, notificationsEnabled: true }));
    return true;
  }, [update]);

  const resetAll = useCallback(async () => {
    try {
      await clearData();
      const result = await loadData(createDefaultData(toDateKey(new Date())));
      replace(result.data);
      setError(null);
    } catch {
      setError('Não foi possível apagar os dados.');
    }
  }, [replace]);

  // Reagenda somente quando algo que afeta os lembretes muda.
  const scheduleKey = data
    ? JSON.stringify([
        data.preferences.notificationsEnabled ? activeSchedule(data) : [],
        data.preferences.notificationSound,
      ])
    : null;

  useEffect(() => {
    if (scheduleKey === null) return;
    const [items, sound] = JSON.parse(scheduleKey) as [ReturnType<typeof activeSchedule>, boolean];
    syncNotifications(items, sound).catch(() => setError('Falha ao agendar os lembretes.'));
  }, [scheduleKey]);

  const value = useMemo(
    () =>
      data && { data, now, today: toDateKey(now), error, update, enableNotifications, resetAll },
    [data, now, error, update, enableNotifications, resetAll],
  );

  if (!value) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.rose} accessibilityLabel="Carregando" />
      </View>
    );
  }
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAppData(): AppDataValue {
  const value = useContext(Context);
  if (!value) throw new Error('useAppData precisa estar dentro de AppDataProvider');
  return value;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream },
});
